// Real cloud auth client. Set NEXT_PUBLIC_GK_API to the deployed Worker URL (e.g. https://api.gitarking.ir).
const API = process.env.NEXT_PUBLIC_GK_API || "https://guitarking-auth.pvwvuow.workers.dev";
/* Writer access flags must never outlive the cloud session
   (re-audit 2026-12-20): logout and a failed me() clear the cloud
   writer flag and demote/end the local writer session, so a stale
   gk-cloud-writer / gk-writer-v1 cannot keep the editor open. */
export function clearWriterAccess(){
 try{sessionStorage.removeItem("gk-cloud-writer");localStorage.removeItem("gk-cloud-writer");sessionStorage.removeItem("gk-preview-as-writer");}catch{}
 try{const st=JSON.parse(localStorage.getItem("gk-writer-v1")||"null");
  if(st&&Array.isArray(st.users)){for(const u of st.users)u.role="user";st.sessionUserId=null;
   localStorage.setItem("gk-writer-v1",JSON.stringify(st));}}catch{}
 try{window.dispatchEvent(new Event("gk-writer-change"));}catch{}
}
async function call(path:string,body?:unknown){const t=localStorage.getItem("gk-token");
 const r=await fetch(API+path,{method:body?"POST":"GET",signal:AbortSignal.timeout(10000),headers:{"content-type":"application/json",...(t?{authorization:"Bearer "+t}:{})},body:body?JSON.stringify(body):undefined});
 const d=await r.json().catch(()=>({})); if(!r.ok){const e:any=new Error(d.error||"network");e.status=r.status;throw e;} return d;}
export type GkUser={id:string;name:string;email:string;role:string;emailVerified?:boolean};
export const gkAuth={
 /* Public config: Turnstile site key (null = captcha off) and whether
    an email provider is configured on the Worker yet. A build-time
    NEXT_PUBLIC_TURNSTILE_SITE_KEY wins over the Worker's value. */
 async config():Promise<{turnstileSiteKey:string|null;emailConfigured:boolean}>{
  const local=process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY||null;
  try{const d=await call("/auth/config");return{turnstileSiteKey:local||d.turnstileSiteKey||null,emailConfigured:!!d.emailConfigured};}
  catch{return{turnstileSiteKey:local,emailConfigured:false};}},
 async register(name:string,email:string,password:string,turnstileToken?:string|null){
  const d=await call("/auth/register",{name,email,password,turnstileToken:turnstileToken||undefined});
  localStorage.setItem("gk-token",d.token);
  return{user:d.user as GkUser,emailConfigured:!!d.emailConfigured,verificationEmailSent:!!d.verificationEmailSent};},
 async login(email:string,password:string,turnstileToken?:string|null){
  const d=await call("/auth/login",{email,password,turnstileToken:turnstileToken||undefined});
  localStorage.setItem("gk-token",d.token);return d.user as GkUser;},
 async me(){try{const d=await call("/auth/me");return d.user as GkUser;}catch(e:any){/* transient network/5xx must not erase a valid role cache (random disappearance); only auth rejection does */if(e?.status===401||e?.status===403)clearWriterAccess();throw e;}},
 async logout(){try{await call("/auth/logout",{});}finally{localStorage.removeItem("gk-token");clearWriterAccess();}},
 /* Email verification: confirm consumes the emailed one-time token;
    request (re)sends it to the signed-in account. */
 verifyConfirm:(token:string)=>call("/auth/verify/confirm",{token}),
 verifyRequest:()=>call("/auth/verify/request",{}),
 /* Password recovery: forgot always answers ok (no enumeration);
    reset consumes the emailed token and revokes every session. */
 forgotPassword:(email:string,turnstileToken?:string|null)=>call("/auth/password/forgot",{email,turnstileToken:turnstileToken||undefined}),
 resetPassword:(token:string,password:string)=>call("/auth/password/reset",{token,password}),
 setRole:(email:string,role:string)=>call("/auth/admin/role",{email,role}),
 pull:()=>call("/auth/data").then(d=>d.data),
 push:(data:unknown)=>call("/auth/data",{data}),
};
