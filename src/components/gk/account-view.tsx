"use client";
/* پنل کاربری گیتارکینگ — پروفایل، آمار کتابخانه، پشتیبان‌گیری داده */
import { useEffect, useRef, useState } from "react";
import { Download, FolderOpen, Heart, History, Trash2, Upload, UserRound, Users } from "lucide-react";
import { loadProfile, saveProfile, exportUserData, importUserData, wipeUserData, userDataBytes } from "@/lib/user-db";
import { useEnNames } from "@/lib/name-mode";
import { tx } from "@/lib/ui-text";
import { hasWriterAccess } from "@/lib/writer-db";

export function AccountView(p: { likes: number; recent: number; folders: number; artists: number; folderSongs: number; onOpenLibrary?: (filter: string) => void }) {
  const enMode = useEnNames();
  const [name, setName] = useState(""); const [email, setEmail] = useState("");
  const [msg, setMsg] = useState(""); const [bytes, setBytes] = useState(0);
  const [writerAccess, setWriterAccess] = useState(false);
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
    { icon: Users, label: tx(enMode, "خواننده‌های کتابخانه", "Library singers"), value: p.artists, filter: "خواننده‌ها" },
    { icon: History, label: tx(enMode, "اخیراً دیده‌شده", "Recently viewed"), value: p.recent, filter: "اخیرا دیده‌شده" },
  ];
  const input = "w-full rounded-xl bg-foreground/[0.07] px-4 py-3 outline-none ring-1 ring-foreground/10 focus:ring-primary/60";
  return (
    <section className="gk-view mx-auto max-w-3xl px-4 py-8" aria-labelledby="account-h">
      <h1 id="account-h" className="font-fantasy text-5xl">{tx(enMode, "پنل کاربری", "Account")}</h1>
      <div className="mt-6 flex items-center gap-4">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-primary to-[oklch(0.35_0.15_320)] font-fantasy text-4xl text-white">
          {name.trim() ? name.trim().slice(0, 1) : <UserRound className="h-9 w-9" />}
        </span>
        <div><p className="text-xl font-black">{name.trim() || tx(enMode, "کاربر گیتارکینگ", "GuitarKing user")}</p>
        <p className="text-sm text-muted-foreground">{email.trim() || tx(enMode, "بدون ایمیل", "No email")} · {enMode ? `${p.folderSongs} chord(s) in folders` : `${p.folderSongs} آکورد در پوشه‌ها`}</p></div>
      </div>

      <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map(s => (
          <a key={s.label} href="#/library" onClick={() => p.onOpenLibrary?.(s.filter)} className="rounded-2xl bg-foreground/[0.05] p-4 ring-1 ring-foreground/[0.07] transition hover:-translate-y-0.5 hover:bg-foreground/[0.09] hover:ring-primary/40">
            <s.icon className="h-5 w-5 text-primary" /><p className="mt-2 text-2xl font-black">{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </a>))}
      </div>

      <h2 className="mt-9 text-lg font-black">{tx(enMode, "پروفایل", "Profile")}</h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="text-sm font-bold">{tx(enMode, "اسم", "Name")}<input value={name} onChange={e => setName(e.target.value)} placeholder={tx(enMode, "اسمت", "Your name")} className={`${input} mt-1.5`} /></label>
        <label className="text-sm font-bold">{tx(enMode, "ایمیل", "Email")}<input value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" dir="ltr" className={`${input} mt-1.5 text-left`} /></label>
      </div>
      <button onClick={save} className="gk-btn gk-btn-red mt-4 rounded-full px-6 py-2.5 font-bold">{tx(enMode, "ذخیره پروفایل", "Save profile")}</button>

      <h2 className="mt-10 text-lg font-black">{tx(enMode, "داده‌های تو کجا ذخیره می‌شود؟", "Where is your data stored?")}</h2>
      <p className="mt-2 leading-8 text-muted-foreground">
        {enMode
          ? `For now everything — likes, folders, singers, recently viewed and your profile — is stored in your own browser (${Math.max(1, Math.round(bytes / 1024))} KB), not on a server. That means switching phones or clearing browser storage will erase it, so keep a backup. The cloud database and real account plan is ready, and once the server is connected this data will move to your account.`
          : `فعلاً همه‌چیز — پسندیده‌ها، پوشه‌ها، خواننده‌ها، اخیراً دیده‌شده‌ها و پروفایل — در مرورگر خودت ذخیره می‌شود (${Math.max(1, Math.round(bytes / 1024))} کیلوبایت)، نه روی سرور. یعنی با عوض کردن گوشی یا پاک کردن حافظه مرورگر از بین می‌رود؛ برای همین پشتیبان بگیر. طرح دیتابیس ابری و حساب واقعی آماده است و با وصل شدن سرور، همین داده‌ها به حسابت منتقل می‌شوند.`}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button onClick={download} className="flex items-center gap-2 rounded-full px-5 py-2.5 font-bold ring-1 ring-foreground/20 transition hover:ring-primary/60"><Download className="h-4 w-4" />{tx(enMode, "دانلود پشتیبان", "Download backup")}</button>
        <button onClick={() => fileRef.current?.click()} className="flex items-center gap-2 rounded-full px-5 py-2.5 font-bold ring-1 ring-foreground/20 transition hover:ring-primary/60"><Upload className="h-4 w-4" />{tx(enMode, "برگرداندن پشتیبان", "Restore backup")}</button>
        <input ref={fileRef} type="file" accept="application/json" className="hidden" aria-label={tx(enMode, "فایل پشتیبان", "Backup file")}
          onChange={e => { const f = e.target.files?.[0]; if (f) restore(f); }} />
        <button onClick={() => { if (confirm(tx(enMode, "همه داده‌های کتابخانه و پروفایل پاک شود؟", "Delete all library and profile data?"))) { wipeUserData(); location.reload(); } }}
          className="flex items-center gap-2 rounded-full px-5 py-2.5 font-bold text-red-400 ring-1 ring-red-400/40 transition hover:bg-red-400/10"><Trash2 className="h-4 w-4" />{tx(enMode, "پاک کردن داده‌ها", "Delete data")}</button>
      </div>
      {writerAccess && <>
        <h2 className="mt-10 text-lg font-black">{tx(enMode, "نویسندگی", "Authorship")}</h2>
        <p className="mt-2 leading-8 text-muted-foreground">{tx(enMode, "دسترسی نویسندگی برایت فعال است؛ از پنل نویسندگی آکوردها را ویرایش کن و امتیاز بگیر.", "Your writer access is active; edit chords and earn points in the writer panel.")}</p>
        <a href="#/writer" className="mt-3 inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-bold ring-1 ring-foreground/20 transition hover:ring-primary/60">{tx(enMode, "رفتن به پنل نویسندگی", "Open writer panel")}</a>
      </>}
      {msg && <p role="status" className="mt-4 font-bold text-primary">{msg}</p>}
    </section>
  );
}
