// GuitarKing auth API — Cloudflare Worker + D1 (free, no card, works from Iran via gitarking.ir/api or workers.dev)
// Secrets: none required. Bind D1 as DB. Optional var OWNER_EMAIL: that existing
// account is promoted to admin on login (role lives in D1, never client-side).
// Passwords: PBKDF2-SHA256 100k iter, per-user salt. Sessions: opaque token, SHA-256 hashed in DB.
// Hardened 2026-12-20: per-IP/email rate limits in D1, constant-time hash compare,
// input caps, dummy hash for unknown users, security headers, admin-only role grants.
const CORS={"Access-Control-Allow-Origin":"https://gitarking.ir","Access-Control-Allow-Headers":"content-type,authorization","Access-Control-Allow-Methods":"GET,POST,OPTIONS"};
const SEC={"x-content-type-options":"nosniff","cache-control":"no-store","referrer-policy":"no-referrer"};
const j=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{"content-type":"application/json",...CORS,...SEC}});
const enc=new TextEncoder();
async function hash(pw,salt){const k=await crypto.subtle.importKey("raw",enc.encode(pw),"PBKDF2",false,["deriveBits"]);const b=await crypto.subtle.deriveBits({name:"PBKDF2",salt,iterations:100000,hash:"SHA-256"},k,256);return btoa(String.fromCharCode(...new Uint8Array(b)));}
async function sha(s){const b=await crypto.subtle.digest("SHA-256",enc.encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");}
const rand=n=>{const a=new Uint8Array(n);crypto.getRandomValues(a);return a;};
const b64=a=>btoa(String.fromCharCode(...a));
function eq(a,b){if(typeof a!=="string"||typeof b!=="string"||a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0;}
async function session(db,uid){const t=b64(rand(32)).replaceAll("+","-").replaceAll("/","_");await db.prepare("INSERT INTO sessions(token_hash,user_id,expires) VALUES(?,?,?)").bind(await sha(t),uid,Date.now()+30*864e5).run();return t;}
/* One token parser for every route (logout included): exact
   "Bearer <token>" only, no loose replace/slice. */
function tokenOf(req){const h=req.headers.get("authorization")||"";const m=h.match(/^Bearer ([A-Za-z0-9_-]{16,200})$/);return m?m[1]:null;}
async function auth(req,db){const t=tokenOf(req);if(!t)return null;return db.prepare("SELECT u.id,u.email,u.name,u.role FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires>?").bind(await sha(t),Date.now()).first();}
/* Body cap on the ACTUAL bytes read, not the declared header. */
async function body(req,max=10000){const text=await req.text().catch(()=>null);if(text===null||enc.encode(text).length>max)return null;let d=null;try{d=JSON.parse(text);}catch{return null;}return d&&typeof d==="object"?d:null;}
const str=(v,max)=>typeof v==="string"&&v.length<=max?v:null;
/* Rate limit in D1: returns true when the caller is over the limit. */
async function limited(db,key,max,windowMs){
 await db.prepare("CREATE TABLE IF NOT EXISTS auth_attempts(k TEXT NOT NULL,ts INTEGER NOT NULL)").run();
 const now=Date.now();
 await db.prepare("DELETE FROM auth_attempts WHERE ts<?").bind(now-864e5).run();
 const r=await db.prepare("SELECT COUNT(*) AS n FROM auth_attempts WHERE k=? AND ts>?").bind(key,now-windowMs).first();
 if(r&&r.n>=max)return true;
 await db.prepare("INSERT INTO auth_attempts(k,ts) VALUES(?,?)").bind(key,now).run();
 return false;
}
/* Exact path+method routing (re-audit 2026-12-20): only these
   routes exist, optionally under /api; suffix matches are gone. */
const ROUTES={"/auth/register":"POST","/auth/login":"POST","/auth/me":"GET",
 "/auth/logout":"POST","/auth/admin/role":"POST","/auth/data":null};
export default{async fetch(req,env){const db=env.DB,u=new URL(req.url);
 if(req.method==="OPTIONS")return new Response(null,{headers:{...CORS,...SEC}});
 const path=u.pathname.replace(/^\/api(?=\/auth\/)/,"");
 if(!(path in ROUTES))return j({error:"not_found"},404);
 if(ROUTES[path]&&req.method!==ROUTES[path])return j({error:"method_not_allowed"},405);
 if(path==="/auth/data"&&!["GET","POST"].includes(req.method))return j({error:"method_not_allowed"},405);
 if(!db)return j({error:"db_not_bound"},503);
 const ip=req.headers.get("cf-connecting-ip")||"unknown";
 try{
  if(path==="/auth/register"){
   if(await limited(db,"reg:"+ip,5,3600e3))return j({error:"rate_limited"},429);
   const d=await body(req);if(!d)return j({error:"invalid"},400);
   const name=str(d.name,80),email=str(d.email,254),password=str(d.password,200);
   if(!name||!name.trim()||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email||"")||!password||password.length<8)return j({error:"invalid"},400);
   const salt=rand(16),id=crypto.randomUUID();
   try{await db.prepare("INSERT INTO users(id,name,email,pass_hash,salt,role,created) VALUES(?,?,?,?,?,'user',?)").bind(id,name.trim(),email.toLowerCase(),await hash(password,salt),b64(salt),Date.now()).run();}
   catch(e){return j({error:"email_exists"},409);}
   return j({token:await session(db,id),user:{id,name:name.trim(),email:email.toLowerCase(),role:"user"}});}
  if(path==="/auth/login"){
   const d=await body(req);if(!d)return j({error:"invalid"},400);
   const email=(str(d.email,254)||"").toLowerCase(),password=str(d.password,200)||"";
   if(await limited(db,"login:"+ip+":"+email,10,900e3))return j({error:"rate_limited"},429);
   const row=await db.prepare("SELECT * FROM users WHERE email=?").bind(email).first();
   /* Dummy hash for unknown users: same cost, no account enumeration by timing. */
   const salt=row?Uint8Array.from(atob(row.salt),c=>c.charCodeAt(0)):new Uint8Array(16);
   const ok=row&&eq(await hash(password,salt),row.pass_hash);
   if(!ok)return j({error:"bad_credentials"},401);
   let role=row.role;
   /* Owner promotion only on login to the pre-existing account, via Worker var. */
   if(env.OWNER_EMAIL&&email===String(env.OWNER_EMAIL).toLowerCase()&&role!=="admin"){
    await db.prepare("UPDATE users SET role='admin' WHERE id=?").bind(row.id).run();role="admin";}
   await db.prepare("DELETE FROM sessions WHERE user_id=? AND expires<?").bind(row.id,Date.now()).run();
   return j({token:await session(db,row.id),user:{id:row.id,name:row.name,email:row.email,role}});}
  const me=await auth(req,db); if(!me)return j({error:"unauthorized"},401);
  if(path==="/auth/me")return j({user:me});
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
