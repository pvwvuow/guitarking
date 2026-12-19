"use client";
/* پنل کاربری گیتارکینگ — شیشه‌ای، قرمز/مشکی، مینیمال فانتزی
   Mohammad 2026-12-19: login/register must be glass, attractive,
   same language as the song-page glass pill — never plain boxes. */
import { useEffect, useRef, useState } from "react";
import { Cloud, Download, Eye, EyeOff, FolderOpen, Heart, History, Lock, LogOut, Mail, RefreshCw, Trash2, Upload, UserRound, Users } from "lucide-react";
import { loadProfile, saveProfile, exportUserData, importUserData, wipeUserData, userDataBytes } from "@/lib/user-db";
import { useEnNames } from "@/lib/name-mode";
import { tx } from "@/lib/ui-text";
import { hasWriterAccess } from "@/lib/writer-db";
import { gkAuth } from "@/lib/auth-api";

const glass =
  "bg-foreground/[0.045] ring-1 ring-foreground/[0.12] backdrop-blur-xl " +
  "shadow-[inset_0_1px_0_color-mix(in_oklab,var(--foreground)_14%,transparent),0_30px_60px_-30px_rgba(0,0,0,.8),0_0_50px_-18px_oklch(0.545_0.212_26/.55)]";
const field =
  "w-full rounded-full bg-foreground/[0.05] py-2.5 ps-11 pe-4 text-sm outline-none ring-1 ring-foreground/[0.12] backdrop-blur-md transition placeholder:text-muted-foreground/70 focus:bg-foreground/[0.08] focus:ring-primary/60 focus:shadow-[0_0_28px_-10px_oklch(0.545_0.212_26/.7)]";
const pillBtn = "gk-btn gk-glass inline-flex items-center justify-center gap-2 px-3.5 py-1.5 text-xs font-bold";

export function AccountView(p: { likes: number; recent: number; folders: number; artists: number; folderSongs: number; onOpenLibrary?: (filter: string) => void }) {
  const enMode = useEnNames();
  const [name, setName] = useState(""); const [email, setEmail] = useState("");
  const [msg, setMsg] = useState(""); const [bytes, setBytes] = useState(0);
  const [writerAccess, setWriterAccess] = useState(false);
  const [cloudUser, setCloudUser] = useState<{name:string;email:string;role:string}|null>(null);
  const [mode, setMode] = useState<"login"|"register">("login");
  const [password, setPassword] = useState(""); const [busy, setBusy] = useState(false);
  const [showPw, setShowPw] = useState(false);
  useEffect(()=>{ if(localStorage.getItem("gk-token")) gkAuth.me().then(u=>{setCloudUser(u);setName(u.name);setEmail(u.email);}).catch(()=>localStorage.removeItem("gk-token")); },[]);
  const syncDown = async () => { try { const d:any = await gkAuth.pull(); if (d && d.app==="guitarking") { importUserData(JSON.stringify(d)); } } catch {} };
  const syncUp = async () => { try { await gkAuth.push(JSON.parse(exportUserData())); } catch {} };
  const doAuth = async () => { setBusy(true); setMsg("");
    try { const u = mode==="register" ? await gkAuth.register(name.trim(), email.trim(), password) : await gkAuth.login(email.trim(), password);
      setCloudUser(u); setName(u.name); setEmail(u.email); saveProfile({name:u.name,email:u.email,createdAt:Date.now()});
      if (mode==="register") await syncUp(); else await syncDown();
      setMsg(tx(enMode,"وارد حسابت شدی ✓ داده‌ها همگام شد","Signed in ✓ data synced")); setTimeout(()=>location.reload(),900);
    } catch(e:any){ setMsg(e.message==="email_exists"?tx(enMode,"این ایمیل قبلاً ثبت شده؛ وارد شو","Email already registered; sign in"):e.message==="bad_credentials"?tx(enMode,"ایمیل یا رمز اشتباه است","Wrong email or password"):tx(enMode,"خطا؛ رمز حداقل ۸ حرف و ایمیل درست باشد","Error; password at least 8 chars, valid email")); }
    setBusy(false); };
  const doLogout = async () => { await syncUp(); await gkAuth.logout(); setCloudUser(null); setMsg(tx(enMode,"خارج شدی","Signed out")); };
  useEffect(() => { setWriterAccess(hasWriterAccess()); }, []);
  const fileRef = useRef<HTMLInputElement>(null);
  useEffect(() => { const pr = loadProfile(); setName(pr.name); setEmail(pr.email); setBytes(userDataBytes()); }, []);
  const save = () => { saveProfile({ name: name.trim(), email: email.trim(), createdAt: loadProfile().createdAt }); setMsg(tx(enMode, "پروفایل ذخیره شد ✓", "Profile saved ✓")); };
  const download = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([exportUserData()], { type: "application/json" }));
    a.download = "guitarking-backup.json"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    setMsg(tx(enMode, "فایل پشتیبان دانلود شد ✓", "Backup file downloaded ✓"));
  };
  const restore = async (f: File) => {
    if (importUserData(await f.text())) { setMsg(tx(enMode, "پشتیبان برگشت؛ صفحه تازه می‌شود…", "Backup restored; refreshing the page…")); setTimeout(() => location.reload(), 700); }
    else setMsg(tx(enMode, "این فایل پشتیبان گیتارکینگ نیست.", "This is not a GuitarKing backup file."));
  };
  const stats = [
    { icon: Heart, label: tx(enMode, "پسندیده‌ها", "Liked"), value: p.likes, filter: "پسندیده‌ها-detail" },
    { icon: FolderOpen, label: tx(enMode, "پوشه‌ها", "Folders"), value: p.folders, filter: "پلی‌لیست‌ها" },
    { icon: Users, label: tx(enMode, "خواننده‌ها", "Singers"), value: p.artists, filter: "خواننده‌ها" },
    { icon: History, label: tx(enMode, "اخیراً دیده‌شده", "Recent"), value: p.recent, filter: "اخیرا دیده‌شده" },
  ];
  return (
    <section className="gk-view relative mx-auto max-w-sm px-4 pb-16 pt-8" aria-labelledby="account-h">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-10 h-72 bg-[radial-gradient(70%_100%_at_50%_0%,oklch(0.545_0.212_26/.3),transparent_72%)]" />
      <div className={`relative rounded-[2rem] p-5 ${glass}`}>
        {!cloudUser ? (<>
          <div className="flex items-center gap-3">
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-primary ${glass} ring-primary/40`}><UserRound className="h-5 w-5" /></span>
            <div><h1 id="account-h" className="font-fantasy text-2xl leading-none">{mode==="login"?tx(enMode,"خوش برگشتی","Welcome back"):tx(enMode,"به گیتارکینگ بپیوند","Join GuitarKing")}</h1>
            <p className="mt-1 text-xs text-muted-foreground">{tx(enMode,"پسندیده‌ها و پوشه‌ها روی همه دستگاه‌ها","Likes & folders on every device")}</p></div>
          </div>
          <div className={`mt-4 flex rounded-full p-1 ${glass}`} role="tablist">
            {(["login","register"] as const).map(m=>(<button key={m} role="tab" aria-selected={mode===m} onClick={()=>setMode(m)} className={`flex-1 rounded-full py-1.5 text-sm font-bold transition ${mode===m?"bg-primary/25 ring-1 ring-primary/60":"text-muted-foreground"}`}>{m==="login"?tx(enMode,"ورود","Sign in"):tx(enMode,"ثبت‌نام","Register")}</button>))}
          </div>
          <div className="mt-3 grid gap-2">
            {mode==="register"&&<label className="relative block"><UserRound className="absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/80"/><input value={name} onChange={e=>setName(e.target.value)} placeholder={tx(enMode,"اسمت","Your name")} className={field}/></label>}
            <label className="relative block"><Mail className="absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/80"/><input value={email} onChange={e=>setEmail(e.target.value)} type="email" dir="ltr" placeholder="you@example.com" className={`${field} text-left`}/></label>
            <label className="relative block"><Lock className="absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-primary/80"/><input value={password} onChange={e=>setPassword(e.target.value)} type={showPw?"text":"password"} dir="ltr" onKeyDown={e=>{if(e.key==="Enter")doAuth();}} placeholder={tx(enMode,"رمز عبور","Password")} className={`${field} pe-11 text-left`}/>
            <button type="button" onClick={()=>setShowPw(v=>!v)} className="absolute end-3 top-1/2 -translate-y-1/2 text-muted-foreground">{showPw?<EyeOff className="h-4 w-4"/>:<Eye className="h-4 w-4"/>}</button></label>
          </div>
          <button disabled={busy} onClick={doAuth} className="gk-btn mx-auto mt-3 flex items-center gap-2 rounded-full bg-primary/25 px-8 py-2 text-sm font-black ring-1 ring-primary/60 backdrop-blur-md transition hover:bg-primary/35 disabled:opacity-50">{busy?"…":mode==="login"?tx(enMode,"ورود","Sign in"):tx(enMode,"ساخت حساب","Create account")}</button>
        </>) : (<>
          <div className="flex items-center gap-3">
            <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-fantasy text-xl text-primary ${glass} ring-primary/40`}>{cloudUser.name.slice(0,1)}</span>
            <div className="min-w-0"><h1 id="account-h" className="truncate font-fantasy text-2xl leading-none">{cloudUser.name}</h1>
            <p dir="ltr" className="mt-1 truncate text-left text-xs text-muted-foreground">{cloudUser.email}</p></div>
            <span className="ms-auto inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold text-primary ring-1 ring-primary/40"><Cloud className="h-3 w-3"/>{tx(enMode,"ابری","Cloud")}</span>
          </div>
          <div className="mt-4 flex justify-between gap-1">
            {stats.map(s=>(<a key={s.label} href="#/library" onClick={()=>p.onOpenLibrary?.(s.filter)} className="flex flex-1 flex-col items-center rounded-full py-2 transition hover:ring-1 hover:ring-primary/40"><s.icon className="h-4 w-4 text-primary"/><span className="mt-0.5 text-base font-black leading-none">{s.value}</span><span className="mt-0.5 text-[10px] text-muted-foreground">{s.label}</span></a>))}
          </div>
          <div className="mt-3 flex flex-wrap justify-center gap-1.5">
            <button onClick={async()=>{await syncUp();setMsg(tx(enMode,"ذخیره شد ✓","Saved ✓"));}} className={pillBtn}><RefreshCw className="h-3.5 w-3.5"/>{tx(enMode,"همگام‌سازی","Sync")}</button>
            <button onClick={download} className={pillBtn}><Download className="h-3.5 w-3.5"/>{tx(enMode,"پشتیبان","Backup")}</button>
            <button onClick={()=>fileRef.current?.click()} className={pillBtn}><Upload className="h-3.5 w-3.5"/>{tx(enMode,"برگرداندن","Restore")}</button>
            {writerAccess&&<a href="#/writer" className={pillBtn}>{tx(enMode,"نویسندگی","Writer")}</a>}
            <button onClick={doLogout} className={pillBtn}><LogOut className="h-3.5 w-3.5"/>{tx(enMode,"خروج","Sign out")}</button>
          </div>
          <input ref={fileRef} type="file" accept="application/json" className="hidden" onChange={e=>{const f=e.target.files?.[0];if(f)restore(f);}}/>
          <p className="mt-3 text-center text-[11px] text-muted-foreground">{p.folderSongs} {tx(enMode,"آکورد در پوشه‌ها","chords in folders")} · {Math.max(1,Math.round(bytes/1024))} KB</p>
        </>)}
        {msg&&<p role="status" className="mt-3 text-center text-xs font-bold text-primary">{msg}</p>}
      </div>
    </section>
  );
}
