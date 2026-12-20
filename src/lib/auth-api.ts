// Real cloud auth client. Set NEXT_PUBLIC_GK_API to the deployed Worker URL (e.g. https://api.gitarking.ir).
const API = process.env.NEXT_PUBLIC_GK_API || "https://guitarking-auth.pvwvuow.workers.dev";
async function call(path:string,body?:unknown){const t=localStorage.getItem("gk-token");
 const r=await fetch(API+path,{method:body?"POST":"GET",headers:{"content-type":"application/json",...(t?{authorization:"Bearer "+t}:{})},body:body?JSON.stringify(body):undefined});
 const d=await r.json().catch(()=>({})); if(!r.ok) throw new Error(d.error||"network"); return d;}
export const gkAuth={
 async register(name:string,email:string,password:string){const d=await call("/auth/register",{name,email,password});localStorage.setItem("gk-token",d.token);return d.user;},
 async login(email:string,password:string){const d=await call("/auth/login",{email,password});localStorage.setItem("gk-token",d.token);return d.user;},
 me:()=>call("/auth/me").then(d=>d.user),
 async logout(){try{await call("/auth/logout",{});}finally{localStorage.removeItem("gk-token");}},
 setRole:(email:string,role:string)=>call("/auth/admin/role",{email,role}),
 pull:()=>call("/auth/data").then(d=>d.data),
 push:(data:unknown)=>call("/auth/data",{data}),
};
