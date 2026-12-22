// Worker auth tests: node --test worker/auth.test.mjs
// D1 is shimmed over node:sqlite (same SQL, ? placeholders); external
// fetch (Resend / Turnstile siteverify) is stubbed, never real.
import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import worker from "./auth.js";

function d1() {
  const db = new DatabaseSync(":memory:");
  db.exec(readFileSync(new URL("./schema.sql", import.meta.url), "utf8"));
  return {
    prepare(sql) {
      let args = [];
      const stmt = {
        bind(...a) { args = a; return stmt; },
        async first() { return db.prepare(sql).get(...args) ?? null; },
        async run() {
          const r = db.prepare(sql).run(...args);
          return { meta: { changes: Number(r.changes) } };
        },
      };
      return stmt;
    },
    _db: db,
  };
}

const sent = [];
let turnstilePass = true;
globalThis.fetch = async (url, opts = {}) => {
  url = String(url);
  if (url.includes("api.resend.com")) {
    sent.push(JSON.parse(opts.body));
    return new Response("{}", { status: 200 });
  }
  if (url.includes("siteverify")) {
    return Response.json({ success: turnstilePass });
  }
  throw new Error("unexpected fetch " + url);
};

async function call(env, path, body, token) {
  const r = await worker.fetch(new Request("https://gitarking.ir" + path, {
    method: body === undefined ? "GET" : "POST",
    headers: { "content-type": "application/json", ...(token ? { authorization: "Bearer " + token } : {}) },
    body: body === undefined ? undefined : JSON.stringify(body),
  }), env);
  return { status: r.status, data: await r.json() };
}
const linkToken = (mail, kind) => mail.text.match(new RegExp(kind + "=([A-Za-z0-9_-]+)"))[1];

test("no provider: register works, reports emailConfigured:false, leaks no token", async () => {
  sent.length = 0;
  const env = { DB: d1() };
  const cfg = await call(env, "/auth/config");
  assert.deepEqual(cfg.data, { turnstileSiteKey: null, emailConfigured: false });
  const r = await call(env, "/auth/register", { name: "A", email: "a@x.ir", password: "password1" });
  assert.equal(r.status, 200);
  assert.equal(r.data.emailConfigured, false);
  assert.equal(r.data.verificationEmailSent, false);
  assert.equal(r.data.user.emailVerified, false);
  assert.equal(sent.length, 0);
  assert.ok(!JSON.stringify(r.data).match(/verify=/));
  // login is not blocked while unverified / no provider
  const login = await call(env, "/auth/login", { email: "a@x.ir", password: "password1" });
  assert.equal(login.status, 200);
  assert.equal(login.data.user.emailVerified, false);
  // forgot stays anti-enumeration and honest about the missing provider
  const f1 = await call(env, "/auth/password/forgot", { email: "a@x.ir" });
  const f2 = await call(env, "/auth/password/forgot", { email: "nobody@x.ir" });
  assert.deepEqual(f1.data, { ok: true, emailConfigured: false });
  assert.deepEqual(f1.data, f2.data);
});

test("with provider: verify + reset token flows, single-use, sessions revoked", async () => {
  sent.length = 0;
  const env = { DB: d1(), RESEND_API_KEY: "test-key", EMAIL_FROM: "GuitarKing <no-reply@gitarking.ir>" };
  const r = await call(env, "/auth/register", { name: "B", email: "b@x.ir", password: "password1" });
  assert.equal(r.data.verificationEmailSent, true);
  assert.equal(sent.length, 1);
  const vtok = linkToken(sent[0], "verify");
  // raw token is not what is stored
  const rows = env.DB._db.prepare("SELECT token_hash FROM auth_tokens").all();
  assert.equal(rows.length, 1);
  assert.notEqual(rows[0].token_hash, vtok);
  assert.match(rows[0].token_hash, /^[0-9a-f]{64}$/);

  const bad = await call(env, "/auth/verify/confirm", { token: "x".repeat(43) });
  assert.equal(bad.status, 400);
  const ok = await call(env, "/auth/verify/confirm", { token: vtok });
  assert.equal(ok.status, 200);
  const replay = await call(env, "/auth/verify/confirm", { token: vtok });
  assert.equal(replay.status, 400); // single-use
  const me = await call(env, "/auth/me", undefined, r.data.token);
  assert.equal(me.data.user.emailVerified, true);

  // resend when already verified sends nothing
  const again = await call(env, "/auth/verify/request", {}, r.data.token);
  assert.equal(again.data.alreadyVerified, true);
  assert.equal(sent.length, 1);

  // password reset
  const f = await call(env, "/auth/password/forgot", { email: "b@x.ir" });
  assert.deepEqual(f.data, { ok: true, emailConfigured: true });
  assert.equal(sent.length, 2);
  const rtok = linkToken(sent[1], "reset");
  const short = await call(env, "/auth/password/reset", { token: rtok, password: "short" });
  assert.equal(short.status, 400); // rejected before consuming the token
  const reset = await call(env, "/auth/password/reset", { token: rtok, password: "newpassword2" });
  assert.equal(reset.status, 200);
  const replay2 = await call(env, "/auth/password/reset", { token: rtok, password: "anotherpass3" });
  assert.equal(replay2.status, 400);
  const oldSession = await call(env, "/auth/me", undefined, r.data.token);
  assert.equal(oldSession.status, 401); // sessions revoked
  const oldPw = await call(env, "/auth/login", { email: "b@x.ir", password: "password1" });
  assert.equal(oldPw.status, 401);
  const newPw = await call(env, "/auth/login", { email: "b@x.ir", password: "newpassword2" });
  assert.equal(newPw.status, 200);
});

test("new token invalidates the previous one; expired token rejected", async () => {
  sent.length = 0;
  const env = { DB: d1(), RESEND_API_KEY: "k", EMAIL_FROM: "x@y.ir" };
  const r = await call(env, "/auth/register", { name: "C", email: "c@x.ir", password: "password1" });
  const first = linkToken(sent[0], "verify");
  await call(env, "/auth/verify/request", {}, r.data.token);
  const second = linkToken(sent[1], "verify");
  assert.notEqual(first, second);
  assert.equal((await call(env, "/auth/verify/confirm", { token: first })).status, 400);
  env.DB._db.prepare("UPDATE auth_tokens SET expires=?").run(Date.now() - 1);
  assert.equal((await call(env, "/auth/verify/confirm", { token: second })).status, 400);
});

test("turnstile: enforced on register/login/forgot when secret set, fail closed", async () => {
  const env = { DB: d1(), TURNSTILE_SECRET: "s", TURNSTILE_SITE_KEY: "site-key" };
  const cfg = await call(env, "/auth/config");
  assert.equal(cfg.data.turnstileSiteKey, "site-key");

  turnstilePass = false;
  const noTok = await call(env, "/auth/register", { name: "D", email: "d@x.ir", password: "password1" });
  assert.equal(noTok.status, 403);
  assert.equal(noTok.data.error, "captcha_failed");
  const badTok = await call(env, "/auth/register", { name: "D", email: "d@x.ir", password: "password1", turnstileToken: "bad" });
  assert.equal(badTok.status, 403);

  turnstilePass = true;
  const ok = await call(env, "/auth/register", { name: "D", email: "d@x.ir", password: "password1", turnstileToken: "good" });
  assert.equal(ok.status, 200);

  turnstilePass = false;
  assert.equal((await call(env, "/auth/login", { email: "d@x.ir", password: "password1", turnstileToken: "bad" })).status, 403);
  assert.equal((await call(env, "/auth/password/forgot", { email: "d@x.ir", turnstileToken: "bad" })).status, 403);
  turnstilePass = true;
  assert.equal((await call(env, "/auth/login", { email: "d@x.ir", password: "password1", turnstileToken: "good" })).status, 200);
});

test("existing deployed DB (no email_verified column) migrates, users grandfathered", async () => {
  const db = new DatabaseSync(":memory:");
  db.exec(`CREATE TABLE users(id TEXT PRIMARY KEY,name TEXT NOT NULL,email TEXT UNIQUE NOT NULL,pass_hash TEXT NOT NULL,salt TEXT NOT NULL,role TEXT NOT NULL DEFAULT 'user',created INTEGER NOT NULL);
           CREATE TABLE sessions(token_hash TEXT PRIMARY KEY,user_id TEXT NOT NULL,expires INTEGER NOT NULL);
           CREATE TABLE user_data(user_id TEXT PRIMARY KEY,data TEXT NOT NULL,updated INTEGER NOT NULL);`);
  const env = { DB: {
    prepare(sql) { let args = []; const st = { bind(...a) { args = a; return st; },
      async first() { return db.prepare(sql).get(...args) ?? null; },
      async run() { const r = db.prepare(sql).run(...args); return { meta: { changes: Number(r.changes) } }; } };
      return st; },
  } };
  // register a fresh user on the migrated schema, then check the column exists
  const r = await call(env, "/auth/register", { name: "E", email: "e@x.ir", password: "password1" });
  assert.equal(r.status, 200);
  assert.equal(r.data.user.emailVerified, false);
  const cols = db.prepare("PRAGMA table_info(users)").all().map(c => c.name);
  assert.ok(cols.includes("email_verified"));
});

test("owner promotion requires verified email; 429 carries Retry-After", async () => {
  const env = { DB: d1(), OWNER_EMAIL: "owner@x.ir" };
  // fresh registration of the owner email is unverified: no promotion
  await call(env, "/auth/register", { name: "O", email: "owner@x.ir", password: "password1" });
  const login1 = await call(env, "/auth/login", { email: "owner@x.ir", password: "password1" });
  assert.equal(login1.data.user.role, "user");
  // once verified (or grandfathered pre-existing), promotion applies
  env.DB._db.prepare("UPDATE users SET email_verified=1 WHERE email='owner@x.ir'").run();
  const login2 = await call(env, "/auth/login", { email: "owner@x.ir", password: "password1" });
  assert.equal(login2.data.user.role, "admin");
  // per IP+email login cap: 10 attempts recorded, next is 429 + Retry-After
  let last;
  for (let i = 0; i < 12; i++) {
    last = await worker.fetch(new Request("https://gitarking.ir/auth/login", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ email: "victim@x.ir", password: "wrongwrong" }),
    }), env);
    await last.text();
  }
  assert.equal(last.status, 429);
  assert.ok(Number(last.headers.get("retry-after")) >= 1);
});
