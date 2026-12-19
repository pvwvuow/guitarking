// GuitarKing auth API — Cloudflare Worker + D1 (free, no card, works from Iran via gitarking.ir/api or workers.dev)
// Secrets: none required. Bind D1 as DB. Passwords: PBKDF2-SHA256 100k iter, per-user salt. Sessions: opaque token, SHA-256 hashed in DB.
const CORS={"Access-Control-Allow-Origin":"https://gitarking.ir","Access-Control-Allow-Headers":"content-type,authorization","Access-Control-Allow-Methods":"GET,POST,OPTIONS"};
const j=(o,s=200)=>new Response(JSON.stringify(o),{status:s,headers:{"content-type":"application/json",...CORS}});
const enc=new TextEncoder();
async function hash(pw,salt){const k=await crypto.subtle.importKey("raw",enc.encode(pw),"PBKDF2",false,["deriveBits"]);const b=await crypto.subtle.deriveBits({name:"PBKDF2",salt,iterations:100000,hash:"SHA-256"},k,256);return btoa(String.fromCharCode(...new Uint8Array(b)));}
async function sha(s){const b=await crypto.subtle.digest("SHA-256",enc.encode(s));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");}
const rand=n=>{const a=new Uint8Array(n);crypto.getRandomValues(a);return a;};
const b64=a=>btoa(String.fromCharCode(...a));
async function session(db,uid){const t=b64(rand(32)).replaceAll("+","-").replaceAll("/","_");await db.prepare("INSERT INTO sessions(token_hash,user_id,expires) VALUES(?,?,?)").bind(await sha(t),uid,Date.now()+30*864e5).run();return t;}
async function auth(req,db){const t=(req.headers.get("authorization")||"").replace("Bearer ","");if(!t)return null;return db.prepare("SELECT u.id,u.email,u.name,u.role FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires>?").bind(await sha(t),Date.now()).first();}
export default{async fetch(req,env){const db=env.DB,u=new URL(req.url);
 if(req.method==="OPTIONS")return new Response(null,{headers:CORS});
 if(!db)return j({error:"db_not_bound"},503);
 try{
  if(u.pathname.endsWith("/auth/register")&&req.method==="POST"){const{name,email,password}=await req.json();
   if(!name||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email||"")||(password||"").length<8)return j({error:"invalid"},400);
   const salt=rand(16),id=crypto.randomUUID();
   try{await db.prepare("INSERT INTO users(id,name,email,pass_hash,salt,role,created) VALUES(?,?,?,?,?,'user',?)").bind(id,name.trim(),email.toLowerCase(),await hash(password,salt),b64(salt),Date.now()).run();}
   catch(e){return j({error:"email_exists"},409);}
   return j({token:await session(db,id),user:{id,name,email:email.toLowerCase(),role:"user"}});}
  if(u.pathname.endsWith("/auth/login")&&req.method==="POST"){const{email,password}=await req.json();
   const row=await db.prepare("SELECT * FROM users WHERE email=?").bind((email||"").toLowerCase()).first();
   if(!row||await hash(password||"",Uint8Array.from(atob(row.salt),c=>c.charCodeAt(0)))!==row.pass_hash)return j({error:"bad_credentials"},401);
   return j({token:await session(db,row.id),user:{id:row.id,name:row.name,email:row.email,role:row.role}});}
  const me=await auth(req,db); if(!me)return j({error:"unauthorized"},401);
  if(u.pathname.endsWith("/auth/me"))return j({user:me});
  if(u.pathname.endsWith("/auth/logout")&&req.method==="POST"){await db.prepare("DELETE FROM sessions WHERE token_hash=?").bind(await sha(req.headers.get("authorization").slice(7))).run();return j({ok:true});}
  if(u.pathname.endsWith("/auth/data")&&req.method==="GET"){const r=await db.prepare("SELECT data FROM user_data WHERE user_id=?").bind(me.id).first();return j({data:r?JSON.parse(r.data):{}});}
  if(u.pathname.endsWith("/auth/data")&&req.method==="POST"){const{data}=await req.json();const s=JSON.stringify(data||{});if(s.length>500000)return j({error:"too_big"},413);
   await db.prepare("INSERT INTO user_data(user_id,data,updated) VALUES(?,?,?) ON CONFLICT(user_id) DO UPDATE SET data=excluded.data,updated=excluded.updated").bind(me.id,s,Date.now()).run();return j({ok:true});}
  return j({error:"not_found"},404);
 }catch(e){return j({error:"server"},500);}}};
