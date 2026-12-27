"use client";
/* پنل کاربری گیتارکینگ — دقیقاً مثل نوار اصلی سایت (Mohammad 2026-12-19):
   قرمز تیره، ورودی قرص شیشه‌ای مثل جست‌وجوی هدر، دکمه آیکن دایره‌ای
   شیشه‌ای مثل آیکن‌های هدر، نوشته ناوبری تخت. مینیمال و حرفه‌ای. */
import { useEffect, useRef, useState } from "react";
import { BadgeCheck, Check, Cloud, Download, Eye, EyeOff, FolderOpen, Heart, History, Lock, LogOut, Mail, MailWarning, PenLine, RefreshCw, Trash2, Upload, UserRound, Users } from "lucide-react";
import { loadProfile, saveProfile, exportUserData, importUserData, wipeUserData, userDataBytes } from "@/lib/user-db";
import { useEnNames } from "@/lib/name-mode";
import { tx } from "@/lib/ui-text";
import { cloudWriter, hasWriterAccess, verifyCloudWriter } from "@/lib/writer-db";
import { gkAuth } from "@/lib/auth-api";
import { AccountSkeleton } from "./skeleton";
import { Turnstile } from "./turnstile";

/* همان کلاس‌های هدر: قرص جست‌وجو + آیکن دایره‌ای + نوشته ناوبری */
const pill =
  "flex w-full items-center gap-2 rounded-full bg-foreground/[0.07] px-4 py-3 text-sm " +
  "ring-1 ring-foreground/10 backdrop-blur-md transition hover:bg-foreground/[0.11] " +
  "focus-within:bg-foreground/[0.11] focus-within:ring-primary/50";
const field = "gk-field-input w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground";
const circle =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-foreground/[0.05] " +
  "ring-1 ring-foreground/[0.15] backdrop-blur-md transition hover:text-primary hover:ring-primary/50 " +
  "shadow-[inset_0_1px_0_color-mix(in_oklab,var(--foreground)_12%,transparent),0_0_24px_-12px_oklch(0.545_0.212_26/.6)]";
const nav = "text-sm font-medium transition hover:text-primary";
const label = "text-[10px] font-bold uppercase tracking-[0.28em] text-muted-foreground";

export function AccountView(p: { likes: number; recent: number; folders: number; artists: number; folderSongs: number; onOpenLibrary?: (filter: string) => void }) {
  const enMode = useEnNames();
  const [name, setName] = useState(() => loadProfile().name);
  const [email, setEmail] = useState(() => loadProfile().email);
  const [msg, setMsg] = useState(""); const [bytes] = useState(() => userDataBytes());
  const [writerAccess, setWriterAccess] = useState(() => hasWriterAccess());
  const [cloudUser, setCloudUser] = useState<{name:string;email:string;role:string;emailVerified?:boolean}|null>(null);
  const [mode, setMode] = useState<"login"|"register"|"forgot"|"reset">(() =>
    new URLSearchParams(location.search.slice(1) || location.hash.split("?")[1] || "").get("reset") ? "reset" : "login");
  const [resetToken, setResetToken] = useState(() =>
    new URLSearchParams(location.search.slice(1) || location.hash.split("?")[1] || "").get("reset") || "");
  const [siteKey, setSiteKey] = useState<string|null>(null);
  const [emailConfigured, setEmailConfigured] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string|null>(null);
  const [captchaReset, setCaptchaReset] = useState(0);
  const [password, setPassword] = useState(""); const [busy, setBusy] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [checking, setChecking] = useState(() => !!localStorage.getItem("gk-token"));
  useEffect(()=>{ if(localStorage.getItem("gk-token")) gkAuth.me().then(u=>{setCloudUser(u);setName(u.name);setEmail(u.email);}).catch(()=>localStorage.removeItem("gk-token")).finally(()=>setChecking(false)); },[]);
  useEffect(()=>{ gkAuth.config().then(c=>{setSiteKey(c.turnstileSiteKey);setEmailConfigured(c.emailConfigured);}).catch(()=>{}); },[]);
  /* لینک‌های ایمیل: /account/?verify=… تأیید ایمیل، /account/?reset=… رمز تازه. (لینک‌های قدیمی #/account?… هم کار می‌کنند)
     توکن یک‌بارمصرف است؛ بعد از خواندن از نشانی پاک می‌شود. */
  useEffect(()=>{
    const q = location.search.slice(1) || location.hash.split("?")[1]; if (!q) return;
    const params = new URLSearchParams(q);
    const verify = params.get("verify"), reset = params.get("reset");
    if (!verify && !reset) return;
    history.replaceState(null, "", "/account/");
    if (reset) return; /* mode/token already initialised from the hash */
    gkAuth.verifyConfirm(verify!).then(async()=>{
      setMsg(tx(enMode,"ایمیلت تأیید شد ✓","Your email is verified ✓"));
      if (localStorage.getItem("gk-token")) { try { setCloudUser(await gkAuth.me()); } catch {} }
    }).catch(()=>setMsg(tx(enMode,"لینک تأیید معتبر نیست یا منقضی شده؛ از حسابت دوباره بفرست","Verification link is invalid or expired; resend it from your account")));
  },[]);
  const syncDown = async () => { try { const d:any = await gkAuth.pull(); if (d && d.app==="guitarking") {
      const arr=(k:string)=>{try{const v=JSON.parse(localStorage.getItem(k)||"[]");return Array.isArray(v)?v:[];}catch{return[];}};
      for (const k of ["gk-likes","gk-recent","gk-followed-artists"]) {
        const local=arr(k), cloud=Array.isArray(d[k])?d[k]:[];
        d[k]=[...new Set([...local,...cloud])];
      }
      const localFolders=arr("gk-folders"), cloudFolders=Array.isArray(d["gk-folders"])?d["gk-folders"]:[];
      const byId=new Map(cloudFolders.map((f:any)=>[f.id,f]));
      for (const f of localFolders) if (!byId.has(f.id)) byId.set(f.id,f);
      d["gk-folders"]=[...byId.values()];
      importUserData(JSON.stringify(d)); } } catch {} };
  const syncUp = async () => { try { await gkAuth.push(JSON.parse(exportUserData())); } catch {} };
  const errMsg = (e:any) =>
    e.message==="email_exists"?tx(enMode,"این ایمیل قبلاً ثبت شده؛ وارد شو","Email already registered; sign in")
    :e.message==="bad_credentials"?tx(enMode,"ایمیل یا رمز اشتباه است","Wrong email or password")
    :e.message==="captcha_failed"?tx(enMode,"تأیید امنیتی کامل نشد؛ دوباره تلاش کن","Security check failed; try again")
    :e.message==="rate_limited"?tx(enMode,"تلاش‌ها زیاد شد؛ کمی بعد دوباره بیا","Too many attempts; try again later")
    :e.message==="invalid_token"?tx(enMode,"لینک معتبر نیست یا منقضی شده؛ دوباره درخواست بده","Link is invalid or expired; request a new one")
    :tx(enMode,"خطا؛ رمز حداقل ۸ حرف و ایمیل درست باشد","Error; password at least 8 chars, valid email");
  const doAuth = async () => { if (busy) return; setBusy(true); setMsg("");
    try {
      if (mode==="forgot") {
        const d:any = await gkAuth.forgotPassword(email.trim(), captchaToken);
        setMsg(d.emailConfigured
          ? tx(enMode,"اگر حسابی با این ایمیل باشد، لینک بازیابی فرستاده شد","If an account uses this email, a reset link was sent")
          : tx(enMode,"ارسال ایمیل هنوز روی گیتارکینگ فعال نیست؛ فعلاً بازیابی رمز ممکن نیست","Email sending is not enabled on GuitarKing yet; password recovery is unavailable for now"));
      } else if (mode==="reset") {
        await gkAuth.resetPassword(resetToken, password);
        setResetToken(""); setPassword(""); setMode("login");
        setMsg(tx(enMode,"رمز تازه ساخته شد ✓ با رمز جدید وارد شو","New password set ✓ sign in with it"));
      } else if (mode==="register") {
        const r = await gkAuth.register(name.trim(), email.trim(), password, captchaToken);
        setCloudUser(r.user); setName(r.user.name); setEmail(r.user.email); setPassword(""); setShowPw(false);
        saveProfile({name:r.user.name,email:r.user.email,createdAt:Date.now()});
        await syncUp();
        setMsg(r.verificationEmailSent
          ? tx(enMode,"حسابت ساخته شد ✓ لینک تأیید ایمیل فرستاده شد","Account created ✓ verification email sent")
          : tx(enMode,"حسابت ساخته شد ✓ ارسال ایمیل هنوز فعال نیست، تأیید ایمیل بعداً انجام می‌شود","Account created ✓ email sending is not enabled yet, verification comes later"));
      } else {
        const u = await gkAuth.login(email.trim(), password, captchaToken);
        setCloudUser(u); setName(u.name); setEmail(u.email); setPassword(""); setShowPw(false);
        saveProfile({name:u.name,email:u.email,createdAt:Date.now()});
        await syncDown();
        setMsg(tx(enMode,"وارد حسابت شدی ✓ داده‌ها همگام شد","Signed in ✓ data synced")); setTimeout(()=>location.reload(),900);
      }
    } catch(e:any){ setMsg(errMsg(e)); }
    setCaptchaReset(v=>v+1); setBusy(false); };
  const resendVerify = async () => { setBusy(true); setMsg("");
    try { const d:any = await gkAuth.verifyRequest();
      setMsg(d.alreadyVerified?tx(enMode,"ایمیلت از قبل تأیید شده ✓","Your email is already verified ✓")
        :d.verificationEmailSent?tx(enMode,"لینک تأیید دوباره فرستاده شد","Verification link sent again")
        :tx(enMode,"ارسال ایمیل هنوز روی گیتارکینگ فعال نیست","Email sending is not enabled on GuitarKing yet"));
    } catch(e:any){ setMsg(errMsg(e)); }
    setBusy(false); };
  const doLogout = async () => { await syncUp(); await gkAuth.logout(); setCloudUser(null); setPassword(""); setShowPw(false); setMsg(tx(enMode,"خارج شدی","Signed out")); };
  useEffect(() => { const check=()=>setWriterAccess(hasWriterAccess());
    window.addEventListener("gk-writer-change",check);
    if(localStorage.getItem("gk-token")) verifyCloudWriter().then(check).catch(()=>{});
    return ()=>window.removeEventListener("gk-writer-change",check); }, []);
  const fileRef = useRef<HTMLInputElement>(null);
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
  if (checking) return <AccountSkeleton />;
  return (
    <section className="gk-view relative isolate flex flex-1 overflow-hidden" aria-labelledby="account-h">
      <div aria-hidden className="gk-ambient pointer-events-none absolute inset-0 -z-10" />
      <div className="relative m-auto w-full max-w-md px-5 py-10">
        {/* همان هیروی صفحه اصلی: لوگو و GUITAR KING روی خط‌های سیم گیتار */}
        <div className="relative mb-9 text-center">
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1 flex flex-col items-stretch gap-[6px]">
            {[1,1.4,1.8,2.2,2.7,3.2].map((h,i)=>(<span key={i} className="gk-string w-full" style={{height:h}}/>))}
          </div>
          <img src="/emblem.svg" alt={tx(enMode,"لوگوی گیتارکینگ","Guitar King logo")} className="relative mx-auto w-12 drop-shadow-[0_10px_24px_oklch(0.545_0.212_26/0.45)] sm:w-14" />
        </div>
        {!cloudUser ? (<>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className={circle}><UserRound className="h-5 w-5" /></span>
              <div>
                <h1 id="account-h" className="font-display text-lg font-bold leading-tight tracking-wide">
                  {mode==="login"?tx(enMode,"خوش برگشتی","Welcome back"):mode==="register"?tx(enMode,"به گیتارکینگ بپیوند","Join GuitarKing"):mode==="forgot"?tx(enMode,"رمزت را فراموش کردی؟","Forgot your password?"):tx(enMode,"رمز تازه بساز","Set a new password")}
                </h1>
                <p className="text-xs text-muted-foreground">{mode==="forgot"?tx(enMode,"لینک بازیابی به ایمیلت می‌آید","A reset link goes to your email"):mode==="reset"?tx(enMode,"حداقل ۸ حرف؛ همه نشست‌های قبلی بسته می‌شوند","At least 8 characters; other sessions are signed out"):tx(enMode,"پسندیده‌ها و پوشه‌ها روی همه دستگاه‌ها","Likes & folders on every device")}</p>
              </div>
            </div>
            <nav className="flex shrink-0 items-center gap-5" role="tablist">
              {(["login","register"] as const).map(m=>(
                <button key={m} type="button" role="tab" aria-selected={mode===m} aria-pressed={mode===m}
                  onClick={()=>{setMode(m);setPassword("");setShowPw(false);}} className={`${nav} ${mode===m?"text-primary":"text-muted-foreground"}`}>
                  {m==="login"?tx(enMode,"ورود","Sign in"):tx(enMode,"ثبت‌نام","Register")}
                </button>))}
            </nav>
          </div>
          <div className="mt-8 grid gap-3">
            {mode==="register"&&(
              <label className={pill}><UserRound className="h-5 w-5 shrink-0 text-muted-foreground" />
                <input aria-label={tx(enMode,"اسم","Name")} value={name} onChange={e=>setName(e.target.value)} placeholder={tx(enMode,"اسمت","Your name")} autoComplete="name" className={field}/></label>)}
            {mode!=="reset"&&(
            <label className={pill}><Mail className="h-5 w-5 shrink-0 text-muted-foreground" />
              <input aria-label={tx(enMode,"ایمیل","Email")} value={email} onChange={e=>setEmail(e.target.value)} type="email" dir="ltr" autoComplete="email" placeholder="you@example.com" className={`${field} text-left`}/></label>)}
            {mode!=="forgot"&&(
            <div className={pill}><Lock className="h-5 w-5 shrink-0 text-muted-foreground" />
              <input aria-label={tx(enMode,"رمز عبور","Password")} value={password} onChange={e=>setPassword(e.target.value)} type={showPw?"text":"password"} dir="ltr" autoComplete={mode==="register"||mode==="reset"?"new-password":"current-password"}
                onKeyDown={e=>{if(e.key==="Enter")doAuth();}} placeholder={tx(enMode,"رمز عبور","Password")} className={`${field} text-left`}/>
              <button type="button" aria-pressed={showPw} onMouseDown={e=>e.preventDefault()} onClick={()=>setShowPw(v=>!v)} aria-label={showPw?tx(enMode,"پنهان کردن رمز","Hide password"):tx(enMode,"نشان دادن رمز","Show password")}
                className="shrink-0 text-muted-foreground transition hover:text-primary">{showPw?<EyeOff className="h-5 w-5"/>:<Eye className="h-5 w-5"/>}</button>
            </div>)}
            {siteKey&&mode!=="reset"&&(
              <Turnstile siteKey={siteKey} lang={enMode?"en":"fa"} resetSignal={captchaReset} onToken={setCaptchaToken} />)}
          </div>
          <div className="mt-5 flex items-center gap-3">
            <button type="button" disabled={busy} onClick={doAuth}
              className="flex h-11 flex-1 items-center justify-center rounded-full bg-primary/15 text-sm font-black text-primary ring-1 ring-primary/40 backdrop-blur-md transition hover:bg-primary/25 hover:ring-primary/60 disabled:opacity-40">
              {busy?"…":mode==="login"?tx(enMode,"ورود","Sign in"):mode==="register"?tx(enMode,"ساخت حساب","Create account"):mode==="forgot"?tx(enMode,"فرستادن لینک بازیابی","Send reset link"):tx(enMode,"ساخت رمز تازه","Set new password")}
            </button>
            <button type="button" onClick={()=>{setMode(mode==="login"?"register":"login");setPassword("");setShowPw(false);}} className={`${nav} shrink-0 text-muted-foreground`}>
              {mode==="login"?tx(enMode,"حساب نداری؟ ثبت‌نام","No account? Register"):tx(enMode,"حساب داری؟ ورود","Have an account? Sign in")}
            </button>
          </div>
          {mode==="login"&&(
            <div className="mt-4 text-center">
              <button type="button" onClick={()=>{setMode("forgot");setPassword("");setShowPw(false);}} className={`${nav} text-muted-foreground`}>
                {tx(enMode,"رمزت را فراموش کردی؟","Forgot your password?")}
              </button>
            </div>)}
        </>) : (<>
          <div className="flex items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <span className={circle}><UserRound className="h-5 w-5" /></span>
              <div className="min-w-0">
                <h1 id="account-h" className="truncate font-display text-lg font-bold leading-tight tracking-wide">{cloudUser.name}</h1>
                <p dir="ltr" className="flex items-center gap-1 truncate text-left text-xs text-muted-foreground">{cloudUser.email}
                  {cloudUser.emailVerified&&<BadgeCheck className="h-3.5 w-3.5 shrink-0 text-primary" aria-label={tx(enMode,"ایمیل تأیید شده","Email verified")} />}</p>
                {(()=>{const role=cloudUser.role==="admin"||cloudUser.role==="writer"?cloudUser.role:cloudWriter()?.email===cloudUser.email.toLowerCase()?cloudWriter()?.role:null;
                  return role?<span className="mt-1 inline-flex rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-black text-primary ring-1 ring-primary/40">{role==="admin"?tx(enMode,"مدیر","Admin"):tx(enMode,"نویسنده","Writer")}</span>:null;})()}
              </div>
            </div>
            <span className={circle} title={tx(enMode,"حساب ابری فعال است","Cloud account active")}><Cloud className="h-5 w-5 text-primary" /></span>
          </div>
          {cloudUser.emailVerified===false&&(
            <div className="mt-6 flex items-center gap-3 rounded-full bg-foreground/[0.07] px-4 py-3 ring-1 ring-foreground/10 backdrop-blur-md">
              <MailWarning className="h-5 w-5 shrink-0 text-primary" />
              <p className="flex-1 text-xs leading-5 text-muted-foreground">
                {emailConfigured
                  ? tx(enMode,"ایمیلت هنوز تأیید نشده است.","Your email is not verified yet.")
                  : tx(enMode,"ایمیلت هنوز تأیید نشده؛ ارسال ایمیل به‌زودی فعال می‌شود.","Your email is not verified yet; email sending is coming soon.")}
              </p>
              <button type="button" disabled={busy} onClick={resendVerify} className={`${nav} shrink-0 text-primary disabled:opacity-40`}>
                {tx(enMode,"فرستادن لینک","Send link")}
              </button>
            </div>)}
          <div className="mt-8 flex items-start justify-between">
            {stats.map(s=>(
              <a key={s.label} href="/library/" onClick={()=>p.onOpenLibrary?.(s.filter)} className="group flex flex-1 flex-col items-center gap-1.5">
                <span className={`${circle} group-hover:text-primary group-hover:ring-primary/50`}><s.icon className="h-5 w-5" /></span>
                <span className="text-base font-black leading-none">{s.value}</span>
                <span className="text-[11px] text-muted-foreground">{s.label}</span>
              </a>))}
          </div>
          <p className="mt-4 text-center text-[11px] text-muted-foreground">
            {p.folderSongs} {tx(enMode,"آکورد در پوشه‌ها","chords in folders")} · {Math.max(1,Math.round(bytes/1024))} KB
          </p>
          <div className="mt-9">
            <p className={label}>{tx(enMode,"پروفایل","Profile")}</p>
            <div className="mt-3 flex items-center gap-3">
              <label className={pill}><UserRound className="h-5 w-5 shrink-0 text-muted-foreground" />
                <input aria-label={tx(enMode,"اسم","Name")} value={name} onChange={e=>setName(e.target.value)} className={field}/></label>
              <button type="button" onClick={save} aria-label={tx(enMode,"ذخیره","Save")} title={tx(enMode,"ذخیره","Save")} className={circle}><Check className="h-5 w-5" /></button>
            </div>
          </div>
          <div className="mt-9">
            <p className={label}>{tx(enMode,"حساب و داده‌ها","Account & data")}</p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-4">
              {[
                { icon: RefreshCw, text: tx(enMode,"همگام‌سازی","Sync"), fn: async()=>{await syncUp();setMsg(tx(enMode,"ذخیره شد ✓","Saved ✓"));} },
                { icon: Download, text: tx(enMode,"پشتیبان","Backup"), fn: download },
              ].map(a=>(
                <button key={a.text} type="button" onClick={a.fn} className="group flex flex-col items-center gap-1.5">
                  <span className={`${circle} group-hover:text-primary group-hover:ring-primary/50`}><a.icon className="h-5 w-5" /></span>
                  <span className="text-[11px] font-medium text-muted-foreground transition group-hover:text-primary">{a.text}</span>
                </button>))}
              <button type="button" onClick={() => fileRef.current?.click()} className="group flex flex-col items-center gap-1.5">
                <span className={`${circle} group-hover:text-primary group-hover:ring-primary/50`}><Upload className="h-5 w-5" /></span>
                <span className="text-[11px] font-medium text-muted-foreground transition group-hover:text-primary">{tx(enMode,"برگرداندن","Restore")}</span>
              </button>
              {[
                { icon: LogOut, text: tx(enMode,"خروج","Sign out"), fn: doLogout },
                { icon: Trash2, text: tx(enMode,"پاک کردن","Erase"), fn: ()=>{ if(confirm(tx(enMode,"همه داده‌های این مرورگر پاک شود؟","Erase all data in this browser?"))) { wipeUserData(); location.reload(); } } },
              ].map(a=>(
                <button key={a.text} type="button" onClick={a.fn} className="group flex flex-col items-center gap-1.5">
                  <span className={`${circle} group-hover:text-primary group-hover:ring-primary/50`}><a.icon className="h-5 w-5" /></span>
                  <span className="text-[11px] font-medium text-muted-foreground transition group-hover:text-primary">{a.text}</span>
                </button>))}
              {writerAccess&&(
                <a href="/writer/" className="group flex flex-col items-center gap-1.5">
                  <span className={`${circle} group-hover:text-primary group-hover:ring-primary/50`}><PenLine className="h-5 w-5" /></span>
                  <span className="text-[11px] font-medium text-muted-foreground transition group-hover:text-primary">{tx(enMode,"نویسندگی","Writer")}</span>
                </a>)}
            </div>
            <input ref={fileRef} type="file" accept="application/json" className="hidden" onChange={e=>{const f=e.target.files?.[0];if(f)restore(f);}}/>
          </div>
        </>)}
        {msg&&<p role="status" className="mt-8 text-center text-[13px] font-bold text-primary">{msg}</p>}
      </div>
    </section>
  );
}
