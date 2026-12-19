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
  "w-full rounded-full bg-foreground/[0.05] py-3.5 ps-12 pe-5 outline-none ring-1 ring-foreground/[0.12] backdrop-blur-md transition placeholder:text-muted-foreground/70 focus:bg-foreground/[0.08] focus:ring-primary/60 focus:shadow-[0_0_28px_-10px_oklch(0.545_0.212_26/.7)]";
const pillBtn = "gk-btn gk-glass inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold";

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
    <section className="gk-view relative mx-auto max-w-2xl px-4 pb-16 pt-10" aria-labelledby="account-h">
      {/* red aura melting into black, like home */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 -top-10 h-[430px] bg-[radial-gradient(70%_100%_at_50%_0%,oklch(0.545_0.212_26/.32),transparent_72%)]" />

      <div className="relative flex flex-col items-center text-center">
        <span className={`flex h-24 w-24 items-center justify-center rounded-full font-fantasy text-5xl text-primary ${glass} ring-primary/40`}>
          {name.trim() ? name.trim().slice(0, 1) : <UserRound className="h-10 w-10" />}
        </span>
        <h1 id="account-h" className="font-fantasy mt-5 text-5xl leading-tight">{tx(enMode, "پنل کاربری", "Account")}</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {name.trim() || tx(enMode, "کاربر گیتارکینگ", "GuitarKing user")}
          {email.trim() && <> · <span dir="ltr">{email.trim()}</span></>}
        </p>
        <span className={`mt-4 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold ${glass} ${cloudUser ? "text-primary ring-primary/40" : "text-muted-foreground"}`}>
          <Cloud className="h-3.5 w-3.5" />
          {cloudUser ? tx(enMode, "حساب ابری فعال است", "Cloud account active") : tx(enMode, "هنوز وارد حساب ابری نشده‌ای", "Not signed in to cloud yet")}
        </span>
      </div>

      {/* ── login / register ── */}
      <div className={`relative mt-8 rounded-[2.5rem] p-6 sm:p-8 ${glass}`}>
        {cloudUser ? (
          <div className="flex flex-col items-center text-center">
            <p className="font-fantasy text-3xl">{cloudUser.name}</p>
            <p dir="ltr" className="mt-1 text-sm text-muted-foreground">{cloudUser.email}</p>
            <p className="mt-3 max-w-sm text-sm leading-7 text-muted-foreground">
              {tx(enMode, "پسندیده‌ها و پوشه‌هایت روی حسابت ذخیره می‌شود و روی هر دستگاهی برمی‌گردد.", "Your likes and folders are saved to your account and return on any device.")}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-2.5">
              <button onClick={async()=>{await syncUp();setMsg(tx(enMode,"داده‌ها روی حسابت ذخیره شد ✓","Saved to your account ✓"));}} className="gk-btn gk-btn-red inline-flex items-center gap-2 px-6 py-3 font-bold">
                <RefreshCw className="h-4 w-4" />{tx(enMode,"همگام‌سازی داده‌ها","Sync data")}
              </button>
              <button onClick={doLogout} className={pillBtn}><LogOut className="h-4 w-4" />{tx(enMode,"خروج از حساب","Sign out")}</button>
            </div>
          </div>
        ) : (
          <>
            <div className={`mx-auto flex w-fit rounded-full p-1 ${glass}`} role="tablist" aria-label={tx(enMode,"ورود یا ثبت‌نام","Sign in or register")}>
              {(["login","register"] as const).map(m => (
                <button key={m} role="tab" aria-selected={mode===m} onClick={()=>setMode(m)}
                  className={`rounded-full px-7 py-2.5 font-bold transition ${mode===m ? "bg-primary/25 text-foreground ring-1 ring-primary/60 shadow-[0_0_24px_-8px_oklch(0.545_0.212_26/.8)]" : "text-muted-foreground hover:text-foreground"}`}>
                  {m==="login" ? tx(enMode,"ورود","Sign in") : tx(enMode,"ثبت‌نام","Register")}
                </button>
              ))}
            </div>
            <p className="mt-5 text-center font-fantasy text-3xl">
              {mode==="login" ? tx(enMode,"خوش برگشتی","Welcome back") : tx(enMode,"به گیتارکینگ بپیوند","Join GuitarKing")}
            </p>
            <div className="mx-auto mt-6 grid max-w-md gap-3.5">
              {mode==="register" && (
                <label className="relative block">
                  <UserRound className="pointer-events-none absolute start-5 top-1/2 h-5 w-5 -translate-y-1/2 text-primary/80" />
                  <input value={name} onChange={e=>setName(e.target.value)} autoComplete="name"
                    placeholder={tx(enMode,"اسمت","Your name")} aria-label={tx(enMode,"اسم","Name")} className={field} />
                </label>
              )}
              <label className="relative block">
                <Mail className="pointer-events-none absolute start-5 top-1/2 h-5 w-5 -translate-y-1/2 text-primary/80" />
                <input value={email} onChange={e=>setEmail(e.target.value)} type="email" autoComplete="email" dir="ltr"
                  placeholder="you@example.com" aria-label={tx(enMode,"ایمیل","Email")} className={`${field} text-left`} />
              </label>
              <label className="relative block">
                <Lock className="pointer-events-none absolute start-5 top-1/2 h-5 w-5 -translate-y-1/2 text-primary/80" />
                <input value={password} onChange={e=>setPassword(e.target.value)} type={showPw?"text":"password"}
                  autoComplete={mode==="register"?"new-password":"current-password"} dir="ltr"
                  onKeyDown={e=>{if(e.key==="Enter")doAuth();}}
                  placeholder={tx(enMode,"رمز عبور (حداقل ۸ حرف)","Password (min 8 chars)")} aria-label={tx(enMode,"رمز عبور","Password")}
                  className={`${field} pe-14 text-left`} />
                <button type="button" onClick={()=>setShowPw(s=>!s)} aria-label={tx(enMode, showPw?"پنهان کردن رمز":"نشان دادن رمز", showPw?"Hide password":"Show password")}
                  className="absolute end-4 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-muted-foreground transition hover:text-primary">
                  {showPw ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </label>
              <button disabled={busy} onClick={doAuth}
                className="gk-btn mt-1.5 w-full bg-primary/25 py-3.5 text-base font-black ring-1 ring-primary/60 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,.14),0_0_36px_-10px_oklch(0.545_0.212_26/.85)] transition hover:bg-primary/35 disabled:opacity-50">
                {busy ? "…" : mode==="login" ? tx(enMode,"ورود به حساب","Sign in") : tx(enMode,"ساخت حساب","Create account")}
              </button>
            </div>
            <p className="mx-auto mt-5 max-w-md text-center text-sm leading-7 text-muted-foreground">
              {tx(enMode,"با حساب ابری، پسندیده‌ها و پوشه‌هایت روی همه دستگاه‌ها می‌ماند.","With a cloud account your likes and folders stay on every device.")}
            </p>
          </>
        )}
        {msg && <p role="status" className={`mx-auto mt-5 w-fit rounded-full px-5 py-2 text-center text-sm font-bold text-primary ${glass} ring-primary/40`}>{msg}</p>}
      </div>

      {/* ── stats ── */}
      <div className="relative mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map(s => (
          <a key={s.label} href="#/library" onClick={() => p.onOpenLibrary?.(s.filter)}
            className={`flex flex-col items-center rounded-[2rem] px-3 py-5 text-center transition hover:-translate-y-0.5 hover:ring-primary/45 ${glass}`}>
            <s.icon className="h-5 w-5 text-primary" />
            <span className="mt-2 text-2xl font-black">{s.value}</span>
            <span className="mt-0.5 text-xs text-muted-foreground">{s.label}</span>
          </a>
        ))}
      </div>
      <p className="relative mt-3 text-center text-xs text-muted-foreground">
        {enMode ? `${p.folderSongs} chord(s) in folders` : `${p.folderSongs} آکورد در پوشه‌ها`}
      </p>

      {/* ── profile + data ── */}
      <div className={`relative mt-6 rounded-[2.5rem] p-6 sm:p-8 ${glass}`}>
        <h2 className="text-center font-fantasy text-3xl">{tx(enMode, "پروفایل", "Profile")}</h2>
        <div className="mx-auto mt-5 grid max-w-md gap-3.5">
          <label className="relative block">
            <UserRound className="pointer-events-none absolute start-5 top-1/2 h-5 w-5 -translate-y-1/2 text-primary/80" />
            <input value={name} onChange={e => setName(e.target.value)} placeholder={tx(enMode, "اسمت", "Your name")} aria-label={tx(enMode,"اسم","Name")} className={field} />
          </label>
          <label className="relative block">
            <Mail className="pointer-events-none absolute start-5 top-1/2 h-5 w-5 -translate-y-1/2 text-primary/80" />
            <input value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" dir="ltr" aria-label={tx(enMode,"ایمیل","Email")} className={`${field} text-left`} />
          </label>
          <button onClick={save} className="gk-btn gk-btn-red py-3 font-bold">{tx(enMode, "ذخیره پروفایل", "Save profile")}</button>
        </div>

        <div className="gk-rule mx-auto my-8 max-w-md" />
        <p className="mx-auto max-w-md text-center text-sm leading-7 text-muted-foreground">
          {enMode
            ? `Likes, folders, singers and profile live in your browser (${Math.max(1, Math.round(bytes / 1024))} KB) and sync to your cloud account when signed in. Keep a backup file too.`
            : `پسندیده‌ها، پوشه‌ها، خواننده‌ها و پروفایل در مرورگرت است (${Math.max(1, Math.round(bytes / 1024))} کیلوبایت) و با ورود، روی حساب ابری‌ات همگام می‌شود. یک فایل پشتیبان هم نگه دار.`}
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2.5">
          <button onClick={download} className={pillBtn}><Download className="h-4 w-4" />{tx(enMode, "دانلود پشتیبان", "Download backup")}</button>
          <button onClick={() => fileRef.current?.click()} className={pillBtn}><Upload className="h-4 w-4" />{tx(enMode, "برگرداندن پشتیبان", "Restore backup")}</button>
          <input ref={fileRef} type="file" accept="application/json" className="hidden" aria-label={tx(enMode, "فایل پشتیبان", "Backup file")}
            onChange={e => { const f = e.target.files?.[0]; if (f) restore(f); }} />
          <button onClick={() => { if (confirm(tx(enMode, "همه داده‌های کتابخانه و پروفایل پاک شود؟", "Delete all library and profile data?"))) { wipeUserData(); location.reload(); } }}
            className="gk-btn inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold text-red-400 ring-1 ring-red-400/40 backdrop-blur-md transition hover:bg-red-400/10">
            <Trash2 className="h-4 w-4" />{tx(enMode, "پاک کردن داده‌ها", "Delete data")}
          </button>
        </div>

        {writerAccess && <>
          <div className="gk-rule mx-auto my-8 max-w-md" />
          <h2 className="text-center font-fantasy text-3xl">{tx(enMode, "نویسندگی", "Authorship")}</h2>
          <p className="mx-auto mt-2 max-w-md text-center text-sm leading-7 text-muted-foreground">
            {tx(enMode, "دسترسی نویسندگی برایت فعال است؛ از پنل نویسندگی آکوردها را ویرایش کن و امتیاز بگیر.", "Your writer access is active; edit chords and earn points in the writer panel.")}
          </p>
          <div className="mt-4 text-center">
            <a href="#/writer" className="gk-btn gk-btn-red inline-flex px-6 py-3 font-bold">{tx(enMode, "رفتن به پنل نویسندگی", "Open writer panel")}</a>
          </div>
        </>}
      </div>
    </section>
  );
}
