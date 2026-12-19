"use client";
/* پنل کاربری گیتارکینگ — دقیقاً مثل صفحه تیونر (Mohammad 2026-12-19):
   هیچ جعبه/کارت/مستطیلی نیست؛ فقط نوشته و کنترل‌های تخت مینیمال
   روی محو قرمز→مشکی. فعال = خط قرمز زیر نوشته (tn-flat تیونر). */
import { useEffect, useRef, useState } from "react";
import { Cloud, Download, Eye, EyeOff, FolderOpen, Heart, History, LogOut, PenLine, RefreshCw, Trash2, Upload, Users } from "lucide-react";
import { loadProfile, saveProfile, exportUserData, importUserData, wipeUserData, userDataBytes } from "@/lib/user-db";
import { useEnNames } from "@/lib/name-mode";
import { tx } from "@/lib/ui-text";
import { hasWriterAccess } from "@/lib/writer-db";
import { gkAuth } from "@/lib/auth-api";

/* ورودی تخت: فقط یک خط مویی زیر نوشته، بدون قاب */
const field =
  "w-full bg-transparent pb-2 pt-1 text-[15px] outline-none transition " +
  "border-b border-[var(--tn-line)] placeholder:text-[var(--tn-faint)] focus:border-[var(--tn-red)]";
const label = "tn-faint text-[10px] font-bold uppercase tracking-[0.28em]";
const act = "tn-flat inline-flex items-center gap-2 text-[13px]";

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
    <section className="gk-view gk-tuner relative isolate overflow-hidden" aria-labelledby="account-h">
      <div aria-hidden className="gk-ambient pointer-events-none absolute inset-x-0 top-0 -z-10 h-[440px]" />
      <div className="relative mx-auto w-full max-w-md px-5 pb-24 pt-8 sm:pb-16 lg:pt-12">
        {!cloudUser ? (<>
          {/* سربرگ — مثل تیونر: نوشته کوچک بالا، عنوان، کنترل تخت روبه‌رو */}
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="tn-faint text-[10px] font-bold uppercase tracking-[0.34em]">Guitar King · Account</p>
              <h1 id="account-h" className="mt-1.5 text-[26px] font-bold leading-tight">
                {mode==="login"?tx(enMode,"خوش برگشتی","Welcome back"):tx(enMode,"به گیتارکینگ بپیوند","Join GuitarKing")}
              </h1>
            </div>
            <div className="flex shrink-0 items-center gap-5" role="tablist">
              {(["login","register"] as const).map(m=>(
                <button key={m} type="button" role="tab" aria-selected={mode===m} aria-pressed={mode===m}
                  onClick={()=>setMode(m)} className="tn-flat text-[13px]">
                  {m==="login"?tx(enMode,"ورود","Sign in"):tx(enMode,"ثبت‌نام","Register")}
                </button>))}
            </div>
          </div>
          <p className="tn-dim mt-2 text-[13px]">{tx(enMode,"پسندیده‌ها و پوشه‌ها روی همه دستگاه‌ها","Likes & folders on every device")}</p>

          <div className="mt-9 grid gap-6">
            {mode==="register"&&(
              <label className="block"><span className={label}>{tx(enMode,"اسم","Name")}</span>
                <input value={name} onChange={e=>setName(e.target.value)} placeholder={tx(enMode,"اسمت","Your name")} className={field}/></label>)}
            <label className="block"><span className={label}>{tx(enMode,"ایمیل","Email")}</span>
              <input value={email} onChange={e=>setEmail(e.target.value)} type="email" dir="ltr" placeholder="you@example.com" className={`${field} text-left`}/></label>
            <div className="block"><span className={label}>{tx(enMode,"رمز عبور","Password")}</span>
              <span className="relative block">
              <input value={password} onChange={e=>setPassword(e.target.value)} type={showPw?"text":"password"} dir="ltr"
                onKeyDown={e=>{if(e.key==="Enter")doAuth();}} placeholder="••••••••" className={`${field} pe-9 text-left`}/>
              <button type="button" onClick={()=>setShowPw(v=>!v)} aria-label={tx(enMode,"نشان دادن رمز","Show password")}
                className="tn-flat absolute end-0 top-1/2 -translate-y-1/2">{showPw?<EyeOff className="h-4 w-4"/>:<Eye className="h-4 w-4"/>}</button>
              </span>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between">
            <button type="button" disabled={busy} onClick={doAuth} aria-pressed={!busy}
              className="tn-flat text-[15px] font-black disabled:opacity-40">
              {busy?"…":mode==="login"?tx(enMode,"ورود","Sign in"):tx(enMode,"ساخت حساب","Create account")}
            </button>
            <button type="button" onClick={()=>setMode(mode==="login"?"register":"login")} className="tn-flat text-[12px]">
              {mode==="login"?tx(enMode,"حساب نداری؟ ثبت‌نام","No account? Register"):tx(enMode,"حساب داری؟ ورود","Have an account? Sign in")}
            </button>
          </div>
        </>) : (<>
          {/* پنل کاربری — فقط نوشته، بدون قاب */}
          <div className="flex items-end justify-between gap-4">
            <div className="min-w-0">
              <p className="tn-faint text-[10px] font-bold uppercase tracking-[0.34em]">Guitar King · Account</p>
              <h1 id="account-h" className="mt-1.5 truncate text-[26px] font-bold leading-tight">{cloudUser.name}</h1>
              <p dir="ltr" className="tn-dim mt-1 truncate text-left text-[13px]">{cloudUser.email}</p>
            </div>
            <span className="tn-flat inline-flex shrink-0 items-center gap-1.5 text-[12px] font-bold" style={{color:"var(--tn-red)"}}>
              <Cloud className="h-4 w-4"/>{tx(enMode,"ابری","Cloud")}
            </span>
          </div>

          {/* آمار کتابخانه — عدد و نوشته، خط مویی بینشان */}
          <div className="mt-9 flex items-start justify-between">
            {stats.map((s,i)=>(
              <a key={s.label} href="#/library" onClick={()=>p.onOpenLibrary?.(s.filter)}
                className={`group flex flex-1 flex-col items-center gap-1 ${i>0?"border-s border-[var(--tn-line)]":""}`}>
                <span className="text-[22px] font-black leading-none transition group-hover:text-[var(--tn-red)]">{s.value}</span>
                <span className="tn-dim inline-flex items-center gap-1 text-[11px]"><s.icon className="h-3 w-3"/>{s.label}</span>
              </a>))}
          </div>
          <p className="tn-faint mt-4 text-center text-[11px]">
            {p.folderSongs} {tx(enMode,"آکورد در پوشه‌ها","chords in folders")} · {Math.max(1,Math.round(bytes/1024))} KB
          </p>

          {/* پروفایل */}
          <div className="mt-10 border-t border-[var(--tn-line)] pt-6">
            <p className={label}>{tx(enMode,"پروفایل","Profile")}</p>
            <div className="mt-4 grid gap-6">
              <label className="block"><span className={label}>{tx(enMode,"اسم","Name")}</span>
                <input value={name} onChange={e=>setName(e.target.value)} className={field}/></label>
            </div>
            <button type="button" onClick={save} className="tn-flat mt-5 text-[13px]">{tx(enMode,"ذخیره","Save")}</button>
          </div>

          {/* کارها — ردیف‌های نوشته‌ای */}
          <div className="mt-10 border-t border-[var(--tn-line)] pt-6">
            <p className={label}>{tx(enMode,"حساب و داده‌ها","Account & data")}</p>
            <div className="mt-4 flex flex-wrap gap-x-7 gap-y-3">
              <button type="button" onClick={async()=>{await syncUp();setMsg(tx(enMode,"ذخیره شد ✓","Saved ✓"));}} className={act}><RefreshCw className="h-4 w-4"/>{tx(enMode,"همگام‌سازی","Sync")}</button>
              <button type="button" onClick={download} className={act}><Download className="h-4 w-4"/>{tx(enMode,"پشتیبان","Backup")}</button>
              <button type="button" onClick={()=>fileRef.current?.click()} className={act}><Upload className="h-4 w-4"/>{tx(enMode,"برگرداندن","Restore")}</button>
              {writerAccess&&<a href="#/writer" className={act}><PenLine className="h-4 w-4"/>{tx(enMode,"نویسندگی","Writer")}</a>}
              <button type="button" onClick={doLogout} className={act}><LogOut className="h-4 w-4"/>{tx(enMode,"خروج","Sign out")}</button>
              <button type="button" className={act}
                onClick={()=>{ if(confirm(tx(enMode,"همه داده‌های این مرورگر پاک شود؟","Erase all data in this browser?"))) { wipeUserData(); location.reload(); } }}>
                <Trash2 className="h-4 w-4"/>{tx(enMode,"پاک کردن داده‌ها","Erase data")}
              </button>
            </div>
            <input ref={fileRef} type="file" accept="application/json" className="hidden" onChange={e=>{const f=e.target.files?.[0];if(f)restore(f);}}/>
          </div>
        </>)}
        {msg&&<p role="status" className="mt-8 text-center text-[13px] font-bold" style={{color:"var(--tn-red)"}}>{msg}</p>}
      </div>
    </section>
  );
}
