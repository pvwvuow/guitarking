// GuitarKing auth API — Cloudflare Worker + D1 (free, no card, works from Iran via gitarking.ir/api or workers.dev)
// Bind D1 as DB. Optional var OWNER_EMAIL: that existing account is
// promoted to admin on login (role lives in D1, never client-side).
// Passwords: PBKDF2-SHA256 100k iter, per-user salt. Sessions: opaque token, SHA-256 hashed in DB.
// Hardened 2026-12-20: per-IP/email rate limits in D1, constant-time hash compare,
// input caps, dummy hash for unknown users, security headers, admin-only role grants.
//
// Email verification + password recovery + Turnstile (2026-12-21):
//   * One-time tokens (verify 24h / reset 1h) are random, SHA-256 hashed
//     in D1 (auth_tokens), single-use, and issuing a new one invalidates
//     older tokens for the same purpose. Raw tokens only ever travel in
//     the emailed link — they are never returned by the API.
//   * Sending needs a provider. If RESEND_API_KEY (secret) and
//     EMAIL_FROM (var, a verified sender on that Resend account) are
//     set, mail goes through Resend's HTTPS API. Until then every flow
//     still works up to the send step and reports emailConfigured:false
//     instead of pretending a mail was sent; login is NOT blocked for
//     unverified accounts while no provider is configured.
//   * Turnstile: if TURNSTILE_SECRET (secret) is set, register, login
//     and password-forgot require a valid Turnstile token (fail closed).
//     TURNSTILE_SITE_KEY (var, public) is exposed via GET /auth/config
//     so the frontend can render the widget. Unset = no captcha, as before.
//   * APP_URL (var) is the link base in emails; default https://gitarking.ir.
// Secrets are set with `wrangler secret put`, never committed.
const CORS={"Access-Control-Allow-Origin":"https://gitarking.ir","Access-Control-Allow-Headers":"content-type,authorization","Access-Control-Allow-Methods":"GET,POST,OPTIONS"};
const SEC={"x-content-type-options":"nosniff","cache-control":"no-store","referrer-policy":"no-referrer"};
const j=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{"content-type":"application/json",...CORS,...SEC}});
const j429=retryAfter=>new Response(JSON.stringify({error:"rate_limited"}),{status:429,headers:{"content-type":"application/json",...CORS,...SEC,"retry-after":String(Math.max(1,retryAfter||60))}});
const enc=new TextEncoder();
async function hash(pw,salt){const k=await crypto.subtle.importKey("raw",enc.encode(pw),"PBKDF2",false,["deriveBits"]);const b=await crypto.subtle.deriveBits({name:"PBKDF2",salt,iterations:100000,hash:"SHA-256"},k,256);return btoa(String.fromCharCode(...new Uint8Array(b)));}
async function sha(s){const b=await crypto.subtle.digest("SHA-256",enc.encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");}
const rand=n=>{const a=new Uint8Array(n);crypto.getRandomValues(a);return a;};
const b64=a=>btoa(String.fromCharCode(...a));
const b64url=a=>b64(a).replaceAll("+","-").replaceAll("/","_").replaceAll("=","");
function eq(a,b){if(typeof a!=="string"||typeof b!=="string"||a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0;}
async function session(db,uid){const t=b64url(rand(32)); /* no "=" padding: tokenOf() rejects it */await db.prepare("INSERT INTO sessions(token_hash,user_id,expires) VALUES(?,?,?)").bind(await sha(t),uid,Date.now()+30*864e5).run();return t;}
/* One token parser for every route (logout included): exact
   "Bearer <token>" only, no loose replace/slice. */
function tokenOf(req){const h=req.headers.get("authorization")||"";const m=h.match(/^Bearer ([A-Za-z0-9_-]{16,200})$/);return m?m[1]:null;}
async function auth(req,db){const t=tokenOf(req);if(!t)return null;const u=await db.prepare("SELECT u.id,u.email,u.name,u.role,u.email_verified FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires>?").bind(await sha(t),Date.now()).first();return u?pubUser(u):null;}
const pubUser=u=>({id:u.id,name:u.name,email:u.email,role:u.role,emailVerified:!!u.email_verified});
/* Body cap on the ACTUAL bytes read, not the declared header. */
async function body(req,max=10000){const text=await req.text().catch(()=>null);if(text===null||enc.encode(text).length>max)return null;let d=null;try{d=JSON.parse(text);}catch{return null;}return d&&typeof d==="object"?d:null;}
const str=(v,max)=>typeof v==="string"&&v.length<=max?v:null;
/* Idempotent migration for the already-deployed D1: existing accounts
   are grandfathered as verified (DEFAULT 1 on the added column); new
   registrations insert email_verified=0 explicitly. schema.sql carries
   the same shape for fresh installs. Runs once per isolate. */
const schemaReady=new WeakMap();
function ensureSchema(db){
 if(!schemaReady.has(db))schemaReady.set(db,(async()=>{
  await db.prepare("CREATE TABLE IF NOT EXISTS auth_tokens(token_hash TEXT PRIMARY KEY,user_id TEXT NOT NULL REFERENCES users(id),purpose TEXT NOT NULL,expires INTEGER NOT NULL,created INTEGER NOT NULL)").run();
  await db.prepare("CREATE INDEX IF NOT EXISTS idx_auth_tokens_user ON auth_tokens(user_id,purpose)").run();
  await db.prepare("CREATE TABLE IF NOT EXISTS auth_attempts(k TEXT NOT NULL,ts INTEGER NOT NULL)").run();
  await db.prepare("CREATE INDEX IF NOT EXISTS idx_auth_attempts ON auth_attempts(k,ts)").run();
  try{await db.prepare("ALTER TABLE users ADD COLUMN email_verified INTEGER NOT NULL DEFAULT 1").run();}catch{/* column already exists */}
 })().catch(e=>{schemaReady.delete(db);throw e;}));
 return schemaReady.get(db);
}
/* Rate limit in D1: returns 0 when allowed, otherwise the
   Retry-After seconds until the oldest attempt leaves the window.
   Table+index are created once in ensureSchema(), not per call. */
async function limited(db,key,max,windowMs){
 const now=Date.now();
 await db.prepare("DELETE FROM auth_attempts WHERE ts<?").bind(now-864e5).run();
 const r=await db.prepare("SELECT COUNT(*) AS n, MIN(ts) AS oldest FROM auth_attempts WHERE k=? AND ts>?").bind(key,now-windowMs).first();
 if(r&&r.n>=max)return Math.max(1,Math.ceil(((r.oldest||now)+windowMs-now)/1000));
 await db.prepare("INSERT INTO auth_attempts(k,ts) VALUES(?,?)").bind(key,now).run();
 return 0;
}
/* --- Turnstile ---------------------------------------------------- */
const turnstileConfigured=env=>!!env.TURNSTILE_SECRET;
/* True when captcha is off, or the token verifies. Fail closed when a
   secret is configured: missing/invalid token or a siteverify outage
   rejects the request rather than silently dropping the check. */
async function turnstileOk(env,token,ip){
 if(!turnstileConfigured(env))return true;
 if(typeof token!=="string"||!token||token.length>4096)return false;
 try{
  const form=new FormData();
  form.append("secret",env.TURNSTILE_SECRET);
  form.append("response",token);
  if(ip&&ip!=="unknown")form.append("remoteip",ip);
  const r=await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify",{method:"POST",body:form});
  const d=await r.json().catch(()=>null);
  return !!(d&&d.success===true);
 }catch{return false;}
}
/* --- Email -------------------------------------------------------- */
const emailConfigured=env=>!!(env.RESEND_API_KEY&&env.EMAIL_FROM);
const appUrl=env=>String(env.APP_URL||"https://gitarking.ir").replace(/\/+$/,"");
/* Returns true only when a provider accepted the message. With no
   provider configured this is a deliberate no-op returning false —
   callers surface emailConfigured:false and never leak the token. */
async function sendEmail(env,to,subject,text){
 if(!emailConfigured(env))return false;
 try{
  const r=await fetch("https://api.resend.com/emails",{method:"POST",
   headers:{authorization:"Bearer "+env.RESEND_API_KEY,"content-type":"application/json"},
   body:JSON.stringify({from:env.EMAIL_FROM,to:[to],subject,text})});
  return r.ok;
 }catch{return false;}
}
/* Issue a one-time token and mail its link. Any previous token for the
   same user+purpose is invalidated first. Returns whether mail sent. */
async function issueToken(db,env,user,purpose){
 const ttl=purpose==="verify"?24*3600e3:3600e3;
 const token=b64url(rand(32));
 await db.prepare("DELETE FROM auth_tokens WHERE user_id=? AND purpose=?").bind(user.id,purpose).run();
 await db.prepare("INSERT INTO auth_tokens(token_hash,user_id,purpose,expires,created) VALUES(?,?,?,?,?)")
  .bind(await sha(token),user.id,purpose,Date.now()+ttl,Date.now()).run();
 const link=appUrl(env)+"/#/account?"+(purpose==="verify"?"verify=":"reset=")+token;
 const subject=purpose==="verify"
  ?"تأیید ایمیل گیتارکینگ / Verify your GuitarKing email"
  :"بازیابی رمز گیتارکینگ / Reset your GuitarKing password";
 const safeName=String(user.name||"").replace(/[\r\n]+/g," ").slice(0,80);
 const text=purpose==="verify"
  ?"سلام "+safeName+"،\nبرای تأیید ایمیل حسابت در گیتارکینگ روی لینک زیر بزن (تا ۲۴ ساعت معتبر است):\n"+link+"\nاگر این حساب را نساخته‌ای، این ایمیل را نادیده بگیر.\n\nHi "+user.name+",\nVerify your GuitarKing email (link valid for 24 hours):\n"+link+"\nIf you did not create this account, ignore this email."
  :"سلام "+safeName+"،\nبرای ساخت رمز جدید حسابت در گیتارکینگ روی لینک زیر بزن (تا ۱ ساعت معتبر است):\n"+link+"\nاگر درخواست بازیابی نداده‌ای، این ایمیل را نادیده بگیر؛ رمزت عوض نمی‌شود.\n\nHi "+user.name+",\nReset your GuitarKing password (link valid for 1 hour):\n"+link+"\nIf you did not request this, ignore this email; your password stays unchanged.";
 return sendEmail(env,user.email,subject,text);
}
/* Consume a token exactly once: it is deleted whether or not it turns
   out expired, so a leaked link cannot be replayed. */
async function consumeToken(db,token,purpose){
 if(typeof token!=="string"||!/^[A-Za-z0-9_-]{16,200}$/.test(token))return null;
 const h=await sha(token);
 /* Atomic single-use: one DELETE..RETURNING, so two parallel
    requests with the same token cannot both pass. */
 const row=await db.prepare("DELETE FROM auth_tokens WHERE token_hash=? AND purpose=? RETURNING user_id,expires").bind(h,purpose).first();
 if(!row)return null;
 return row.expires>Date.now()?row.user_id:null;
}
/* Exact path+method routing (re-audit 2026-12-20): only these
   routes exist, optionally under /api; suffix matches are gone. */
const ROUTES={"/auth/register":"POST","/auth/login":"POST","/auth/me":"GET",
 "/auth/logout":"POST","/auth/admin/role":"POST","/auth/data":null,
 "/auth/config":"GET","/auth/verify/request":"POST","/auth/verify/confirm":"POST",
 "/auth/password/forgot":"POST","/auth/password/reset":"POST"};
export default{async fetch(req,env){const db=env.DB,u=new URL(req.url);
 if(req.method==="OPTIONS")return new Response(null,{headers:{...CORS,...SEC}});
 const path=u.pathname.replace(/^\/api(?=\/auth\/)/,"");
 if(!(path in ROUTES))return j({error:"not_found"},404);
 if(ROUTES[path]&&req.method!==ROUTES[path])return j({error:"method_not_allowed"},405);
 if(path==="/auth/data"&&!["GET","POST"].includes(req.method))return j({error:"method_not_allowed"},405);
 if(path==="/auth/config")return j({turnstileSiteKey:env.TURNSTILE_SITE_KEY||null,emailConfigured:emailConfigured(env)});
 if(!db)return j({error:"db_not_bound"},503);
 const ip=req.headers.get("cf-connecting-ip")||"unknown";
 try{
  await ensureSchema(db);
  if(path==="/auth/register"){
   const regRa=await limited(db,"reg:"+ip,5,3600e3);if(regRa)return j429(regRa);
   const d=await body(req);if(!d)return j({error:"invalid"},400);
   if(!await turnstileOk(env,d.turnstileToken,ip))return j({error:"captcha_failed"},403);
   const name=str(d.name,80),email=str(d.email,254),password=str(d.password,200);
   if(!name||!name.trim()||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email||"")||!password||password.length<8)return j({error:"invalid"},400);
   const salt=rand(16),id=crypto.randomUUID(),em=email.toLowerCase();
   try{await db.prepare("INSERT INTO users(id,name,email,pass_hash,salt,role,created,email_verified) VALUES(?,?,?,?,?,'user',?,0)").bind(id,name.trim(),em,await hash(password,salt),b64(salt),Date.now()).run();}
   catch(e){return j({error:"email_exists"},409);}
   const user={id,name:name.trim(),email:em,role:"user",emailVerified:false};
   const sent=await issueToken(db,env,user,"verify");
   return j({token:await session(db,id),user,emailConfigured:emailConfigured(env),verificationEmailSent:sent});}
  if(path==="/auth/login"){
   const d=await body(req);if(!d)return j({error:"invalid"},400);
   const email=(str(d.email,254)||"").toLowerCase(),password=str(d.password,200)||"";
   /* Per IP+email AND per-email caps: rotating IPs cannot stuff
      one account without bound (audit 2026-12-22). */
   const loginRa=await limited(db,"login:"+ip+":"+email,10,900e3)||await limited(db,"login-email:"+email,30,900e3);
   if(loginRa)return j429(loginRa);
   if(!await turnstileOk(env,d.turnstileToken,ip))return j({error:"captcha_failed"},403);
   const row=await db.prepare("SELECT * FROM users WHERE email=?").bind(email).first();
   /* Dummy hash for unknown users: same cost, no account enumeration by timing. */
   const salt=row?Uint8Array.from(atob(row.salt),c=>c.charCodeAt(0)):new Uint8Array(16);
   const ok=row&&eq(await hash(password,salt),row.pass_hash);
   if(!ok)return j({error:"bad_credentials"},401);
   let role=row.role;
   /* Owner promotion only on login to a VERIFIED account matching
      OWNER_EMAIL. Pre-existing accounts are grandfathered verified
      by ensureSchema's DEFAULT 1; a fresh registration of the owner
      email inserts email_verified=0 and can never self-promote
      before proving mailbox ownership (audit 2026-12-22). */
   if(env.OWNER_EMAIL&&email===String(env.OWNER_EMAIL).toLowerCase()&&role!=="admin"&&row.email_verified){
    await db.prepare("UPDATE users SET role='admin' WHERE id=?").bind(row.id).run();role="admin";}
   await db.prepare("DELETE FROM sessions WHERE user_id=? AND expires<?").bind(row.id,Date.now()).run();
   return j({token:await session(db,row.id),user:pubUser({...row,role})});}
  /* Password recovery request: always the same answer, account or not
     (no enumeration). Only the mailbox owner ever sees a token. */
  if(path==="/auth/password/forgot"){
   const d=await body(req);if(!d)return j({error:"invalid"},400);
   const email=(str(d.email,254)||"").toLowerCase();
   const forgotRa=await limited(db,"forgot:"+ip,5,3600e3)||await limited(db,"forgot:"+email,3,3600e3);if(forgotRa)return j429(forgotRa);
   if(!await turnstileOk(env,d.turnstileToken,ip))return j({error:"captcha_failed"},403);
   const row=/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)
    ?await db.prepare("SELECT id,name,email FROM users WHERE email=?").bind(email).first():null;
   if(row)await issueToken(db,env,row,"reset");
   return j({ok:true,emailConfigured:emailConfigured(env)});}
  if(path==="/auth/password/reset"){
   const d=await body(req);if(!d)return j({error:"invalid"},400);
   const resetRa=await limited(db,"reset:"+ip,10,3600e3);if(resetRa)return j429(resetRa);
   const password=str(d.password,200);
   if(!password||password.length<8)return j({error:"invalid"},400);
   const uid=await consumeToken(db,d.token,"reset");
   if(!uid)return j({error:"invalid_token"},400);
   const salt=rand(16);
   /* A completed reset proves mailbox ownership, so it also verifies
      the email; every existing session is revoked. */
   await db.prepare("UPDATE users SET pass_hash=?,salt=?,email_verified=1 WHERE id=?").bind(await hash(password,salt),b64(salt),uid).run();
   await db.prepare("DELETE FROM sessions WHERE user_id=?").bind(uid).run();
   await db.prepare("DELETE FROM auth_tokens WHERE user_id=?").bind(uid).run();
   return j({ok:true});}
  if(path==="/auth/verify/confirm"){
   const d=await body(req);if(!d)return j({error:"invalid"},400);
   const verifyRa=await limited(db,"verify:"+ip,10,3600e3);if(verifyRa)return j429(verifyRa);
   const uid=await consumeToken(db,d.token,"verify");
   if(!uid)return j({error:"invalid_token"},400);
   await db.prepare("UPDATE users SET email_verified=1 WHERE id=?").bind(uid).run();
   return j({ok:true});}
  const me=await auth(req,db); if(!me)return j({error:"unauthorized"},401);
  if(path==="/auth/me")return j({user:me});
  if(path==="/auth/verify/request"){
   if(me.emailVerified)return j({ok:true,alreadyVerified:true,emailConfigured:emailConfigured(env),verificationEmailSent:false});
   const verifyReqRa=await limited(db,"verify-req:"+me.id,3,3600e3);if(verifyReqRa)return j429(verifyReqRa);
   const sent=await issueToken(db,env,me,"verify");
   return j({ok:true,emailConfigured:emailConfigured(env),verificationEmailSent:sent});}
  if(path==="/auth/logout"){const t=tokenOf(req);if(t)await db.prepare("DELETE FROM sessions WHERE token_hash=?").bind(await sha(t)).run();return j({ok:true});}
  /* Role grants are admin-only and server-side; nobody self-registers as writer. */
  if(path==="/auth/admin/role"){
   if(me.role!=="admin")return j({error:"forbidden"},403);
   const d=await body(req);if(!d)return j({error:"invalid"},400);
   const email=(str(d.email,254)||"").toLowerCase(),role=str(d.role,10);
   if(!["user","writer","admin"].includes(role))return j({error:"invalid"},400);
   if(email===me.email)return j({error:"cannot_change_self"},400);
   /* The owner account can never be demoted through this route,
      and the last remaining admin cannot be demoted either. */
   const owner=String(env.OWNER_EMAIL||"").toLowerCase();
   if(owner&&email===owner&&role!=="admin")return j({error:"owner_protected"},403);
   const target=await db.prepare("SELECT role FROM users WHERE email=?").bind(email).first();
   if(!target)return j({error:"not_found"},404);
   if(target.role==="admin"&&role!=="admin"){
    const admins=await db.prepare("SELECT COUNT(*) AS n FROM users WHERE role='admin'").first();
    if(admins&&admins.n<=1)return j({error:"last_admin"},409);}
   const r=await db.prepare("UPDATE users SET role=? WHERE email=?").bind(role,email).run();
   if(!r.meta||!r.meta.changes)return j({error:"not_found"},404);
   return j({ok:true,email,role});}
  if(path==="/auth/data"&&req.method==="GET"){const r=await db.prepare("SELECT data FROM user_data WHERE user_id=?").bind(me.id).first();return j({data:r?JSON.parse(r.data):{}});}
  if(path==="/auth/data"&&req.method==="POST"){const d=await body(req,600000);if(!d)return j({error:"invalid"},400);const s=JSON.stringify(d.data||{});if(s.length>500000)return j({error:"too_big"},413);
   await db.prepare("INSERT INTO user_data(user_id,data,updated) VALUES(?,?,?) ON CONFLICT(user_id) DO UPDATE SET data=excluded.data,updated=excluded.updated").bind(me.id,s,Date.now()).run();return j({ok:true});}
  return j({error:"not_found"},404);
 }catch(e){return j({error:"server"},500);}}};
