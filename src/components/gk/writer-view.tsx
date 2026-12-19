"use client";
/* پنل نویسندگی گیتارکینگ — ثبت‌نام/ورود، درخواست نویسندگی، تأیید
   مدیر، پیشنهاد ویرایش آکورد، امتیاز و جدول برترین‌ها.
   حالت فعلی محلی است (بدون کلید Supabase) و همین‌جا صادقانه گفته
   می‌شود؛ طرح ابری در docs/WRITER_PANEL.md است. */
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Award, Check, Crown, ImagePlus, LayoutDashboard, ListMusic, LogOut, PenLine, Plus, Search, Send, ShieldCheck, Trophy, UserRound, X } from "lucide-react";
import { artistProfile } from "@/lib/artists";
import { SONGS, type SheetSection, type SongEntry } from "@/lib/songs";
import { SheetEditor } from "./sheet-editor";
import { useEnNames } from "@/lib/name-mode";
import { tx } from "@/lib/ui-text";
import {
  hashPassword, levelOf, loadWriterState, newId, POINTS_PER_APPROVED, saveWriterState,
  type ChordProposal, type ProposalField, type WriterState,
} from "@/lib/writer-db";

/* مینیمال و تخت، مثل تیونر نهایی و کنترل‌های صفحه آهنگ:
   بدون کارت مستطیلی و دکمه کروی؛ متن ساده، خط مویی و
   فعال با خط قرمز زیرش. فقط اکشن اصلی قرص شیشه‌ای است. */
const input = "w-full border-b border-foreground/15 bg-transparent px-1 py-2.5 outline-none transition placeholder:text-muted-foreground/70 focus:border-primary/70";
const pill = "border-b-2 border-transparent px-1 pb-0.5 text-sm font-black text-muted-foreground transition hover:text-foreground";
const pillOn = "border-primary text-primary";
const pillRed = "inline-flex items-center gap-1.5 rounded-full bg-black/50 px-6 py-2.5 text-sm font-black text-primary ring-1 ring-white/15 backdrop-blur-xl transition hover:ring-primary/60 disabled:opacity-50 dark:bg-black/60";
const card = "border-t border-foreground/10 pt-5";

export function WriterView() {
  const en = useEnNames();
  const [st, setSt] = useState<WriterState | null>(null);
  const [mode, setMode] = useState<"login" | "register">("register");
  const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [pass, setPass] = useState("");
  const [note, setNote] = useState(""); const [msg, setMsg] = useState("");
  const [songQ, setSongQ] = useState(""); const [slug, setSlug] = useState("");
  const [field, setField] = useState<ProposalField>("chord");
  const [current, setCurrent] = useState(""); const [proposed, setProposed] = useState(""); const [reason, setReason] = useState("");
  const [newSinger, setNewSinger] = useState(""); const [newTitle, setNewTitle] = useState("");
  const [newKey, setNewKey] = useState("Am"); const [newTempo, setNewTempo] = useState("");
  const [poster, setPoster] = useState(""); const [lyricsPaste, setLyricsPaste] = useState("");
  const [newSongOpen, setNewSongOpen] = useState(false);
  const [page, setPage] = useState<"dashboard" | "new" | "fix" | "mine" | "admin" | "board">("dashboard");
  const [step, setStep] = useState(1);
  const [singerQ, setSingerQ] = useState("");
  const artists = useMemo(() => [...new Set(SONGS.map((x) => x.artist))].sort(), []);
  useEffect(() => { setSt(loadWriterState()); }, []);
  const update = (fn: (s: WriterState) => WriterState) => setSt((prev) => {
    if (!prev) return prev; const next = fn(structuredClone(prev)); saveWriterState(next); return next;
  });
  const me = st?.users.find((u) => u.id === st.sessionUserId) ?? null;
  const myRequest = me ? [...(st?.requests ?? [])].reverse().find((r) => r.userId === me.id) : undefined;
  const songHits = useMemo(() => {
    const q = songQ.trim(); if (!q) return [];
    return SONGS.filter((s) => s.title.includes(q) || s.artist.includes(q) || s.slug.includes(q.toLowerCase())).slice(0, 6);
  }, [songQ]);
  const board = useMemo(() => [...(st?.users ?? [])].sort((a, b) => b.points - a.points).slice(0, 20), [st]);
  const singerHits = useMemo(() => {
    const q = singerQ.trim();
    const pool = q ? artists.filter((a) => a.includes(q)) : artists;
    return pool.slice(0, 12).map((a) => ({ name: a, count: SONGS.filter((x) => x.artist === a).length }));
  }, [singerQ, artists]);
  const duplicate = useMemo(() => {
    if (!newSinger.trim() || !newTitle.trim()) return null;
    return SONGS.find((x) => x.artist === newSinger.trim() && x.title === newTitle.trim()) ?? null;
  }, [newSinger, newTitle]);

  if (!st) return <section className="gk-view mx-auto max-w-3xl px-4 py-8" />;
  const say = (fa: string, enT: string) => setMsg(tx(en, fa, enT));

  const register = async () => {
    const em = email.trim().toLowerCase();
    if (!name.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em) || pass.length < 6)
      return say("اسم، ایمیل درست و رمز حداقل ۶ حرفی لازم است.", "Name, a valid email and a 6+ character password are required.");
    if (st.users.some((u) => u.email === em)) return say("این ایمیل قبلاً ثبت شده؛ وارد شو.", "This email is already registered; log in.");
    const salt = newId(); const passHash = await hashPassword(pass, salt);
    /* نخستین حساب این مرورگر مدیر محلی است تا جریان تأیید قابل تست باشد؛
       در حالت ابری نقش مدیر فقط از دیتابیس داده می‌شود. */
    const role = st.users.length === 0 ? "admin" : "user";
    const user = { id: newId(), name: name.trim(), email: em, passHash, salt, role, points: 0, createdAt: Date.now() } as const;
    update((s) => ({ ...s, users: [...s.users, user], sessionUserId: user.id }));
    say(role === "admin" ? "ثبت‌نام شدی؛ چون نخستین حساب این مرورگری، مدیر محلی هستی." : "ثبت‌نام شدی؛ حالا می‌توانی درخواست نویسندگی بدهی.",
        role === "admin" ? "Registered; as the first account in this browser you are the local admin." : "Registered; you can now request authorship.");
  };
  const login = async () => {
    const em = email.trim().toLowerCase();
    const u = st.users.find((x) => x.email === em);
    if (!u || (await hashPassword(pass, u.salt)) !== u.passHash)
      return say("ایمیل یا رمز درست نیست.", "Wrong email or password.");
    update((s) => ({ ...s, sessionUserId: u.id })); say(`خوش برگشتی ${u.name}`, `Welcome back ${u.name}`);
  };
  const requestAuthorship = () => {
    if (!me) return;
    update((s) => ({ ...s, requests: [...s.requests, { id: newId(), userId: me.id, note: note.trim(), status: "pending", createdAt: Date.now() }] }));
    setNote(""); say("درخواست نویسندگی ثبت شد و منتظر تأیید مدیر است.", "Authorship request sent; waiting for admin approval.");
  };
  const decideRequest = (id: string, ok: boolean) => update((s) => {
    const r = s.requests.find((x) => x.id === id); if (!r) return s;
    r.status = ok ? "approved" : "rejected"; r.decidedAt = Date.now();
    if (ok) { const u = s.users.find((x) => x.id === r.userId); if (u && u.role === "user") u.role = "writer"; }
    return s;
  });
  const submitProposal = () => {
    if (!me) return;
    const song = SONGS.find((s) => s.slug === slug);
    if (!song || !proposed.trim()) return say("آهنگ و متن پیشنهادی را انتخاب کن.", "Pick a song and write the proposed fix.");
    const p: ChordProposal = { id: newId(), userId: me.id, songSlug: song.slug, songTitle: song.title, artist: song.artist,
      field, current: current.trim(), proposed: proposed.trim(), reason: reason.trim(),
      status: "pending", pointsAwarded: 0, createdAt: Date.now() };
    update((s) => ({ ...s, proposals: [...s.proposals, p] }));
    setCurrent(""); setProposed(""); setReason("");
    say("پیشنهاد ویرایش ثبت شد؛ با تأیید مدیر امتیاز می‌گیری.", "Edit proposal sent; you earn points when an admin approves it.");
  };
  const decideProposal = (id: string, ok: boolean) => update((s) => {
    const p = s.proposals.find((x) => x.id === id); if (!p || p.status !== "pending") return s;
    p.status = ok ? "approved" : "rejected"; p.decidedAt = Date.now();
    if (ok) { p.pointsAwarded = POINTS_PER_APPROVED;
      const u = s.users.find((x) => x.id === p.userId); if (u) u.points += POINTS_PER_APPROVED; }
    return s;
  });
  const submitNewSong = (sections: SheetSection[]): string => {
    if (!me) return tx(en, "اول وارد شو.", "Log in first.");
    const p: ChordProposal = { id: newId(), userId: me.id, songSlug: "new-song",
      songTitle: newTitle.trim(), artist: newSinger.trim(), field: "other",
      current: tx(en, "آهنگ تازه", "New song"),
      proposed: JSON.stringify({ newSong: { singer: newSinger.trim(), title: newTitle.trim(),
        key: newKey.trim() || "Am", tempo: Number(newTempo) || null, poster, sections } }),
      reason: tx(en, "ساخت آهنگ تازه از پنل نویسندگی", "New song created in the writer panel"),
      status: "pending", pointsAwarded: 0, createdAt: Date.now() };
    update((st2) => ({ ...st2, proposals: [...st2.proposals, p] }));
    setNewSongOpen(false);
    return tx(en, "آهنگ تازه برای مدیر فرستاده شد؛ با تأییدش منتشر می‌شود و امتیاز می‌گیری.",
                 "New song sent to the admin; approval publishes it and earns points.");
  };
  const blankSong = (): SongEntry => {
    const lines = lyricsPaste.split("\n").map((x) => x.trim()).filter(Boolean);
    const sheetLines = (lines.length ? lines : ["", "", "", ""]).map((line) =>
      [{ chord: newKey.trim() || "Am", text: line || tx(en, "متن تازه", "new text") }]);
    return { slug: "new-song", title: newTitle.trim(), artist: newSinger.trim(),
      key: newKey.trim() || "Am", sections: [{ label: tx(en, "ورس", "Verse"), lines: sheetLines }] } as SongEntry;
  };
  const statusFa = (s: string) => s === "pending" ? tx(en, "در انتظار", "Pending") : s === "approved" ? tx(en, "تأییدشده", "Approved") : tx(en, "ردشده", "Rejected");
  const fieldFa = (f: ProposalField) => ({ chord: tx(en, "آکورد", "Chord"), lyric: tx(en, "متن", "Lyric"), key: tx(en, "کلید", "Key"), tempo: tx(en, "تمپو", "Tempo"), other: tx(en, "دیگر", "Other") }[f]);
  const userName = (id: string) => st.users.find((u) => u.id === id)?.name ?? "—";
  const pendingReq = st.requests.filter((r) => r.status === "pending");
  const pendingProp = st.proposals.filter((p) => p.status === "pending");
  const myProp = me ? [...st.proposals].reverse().filter((p) => p.userId === me.id) : [];

  const canWrite = me && (me.role === "writer" || me.role === "admin");
  const navItems: { id: typeof page; fa: string; enT: string; icon: React.ReactNode; show: boolean }[] = [
    { id: "dashboard", fa: "داشبورد", enT: "Dashboard", icon: <LayoutDashboard className="h-4 w-4" />, show: true },
    { id: "new", fa: "ساخت آهنگ تازه", enT: "New song", icon: <Plus className="h-4 w-4" />, show: !!canWrite },
    { id: "fix", fa: "ویرایش آکورد موجود", enT: "Fix existing chords", icon: <PenLine className="h-4 w-4" />, show: !!canWrite },
    { id: "mine", fa: "پیشنهادهای من", enT: "My proposals", icon: <ListMusic className="h-4 w-4" />, show: true },
    { id: "admin", fa: "بررسی مدیر", enT: "Admin review", icon: <ShieldCheck className="h-4 w-4" />, show: me?.role === "admin" },
    { id: "board", fa: "برترین‌ها", enT: "Top writers", icon: <Trophy className="h-4 w-4" />, show: true },
  ];
  const goNew = () => { setPage("new"); setStep(1); };
  const stepNames = [tx(en, "خواننده", "Singer"), tx(en, "آهنگ و پوستر", "Song & poster"), tx(en, "متن آهنگ", "Lyrics"), tx(en, "آکوردها", "Chords")];

  return (
    <section className="gk-view mx-auto max-w-5xl px-4 py-8" aria-labelledby="writer-h">
      <h1 id="writer-h" className="font-fantasy text-5xl">{tx(en, "پنل نویسندگی", "Writer panel")}</h1>
      <p className="mt-3 flex items-start gap-2 text-sm font-bold text-primary"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
        {tx(en, "حالت محلی: سرور ابری هنوز وصل نیست؛ حساب و امتیاز فقط در همین مرورگر ذخیره می‌شود و بین کاربران مشترک نیست.",
               "Local mode: the cloud server is not connected yet; accounts and points live only in this browser.")}
      </p>
      {msg && <p role="status" className="mt-4 font-bold text-primary">{msg}</p>}

      {!me ? (
        <div className="mx-auto mt-10 max-w-md">
          <p className="leading-8 text-muted-foreground">
            {tx(en, "پنل نویسندگی جای نویسنده‌های گیتارکینگ است: آهنگ تازه می‌سازی، آکورد اشتباه را اصلاح می‌کنی و با هر پیشنهاد تأییدشده امتیاز می‌گیری و در جدول برترین‌ها بالا می‌روی.",
                   "The writer panel is where GuitarKing writers create songs, fix wrong chords, earn points and climb the leaderboard.")}
          </p>
          <ol className="mt-5 space-y-3 leading-8 text-muted-foreground">
            {[
              tx(en, "ثبت‌نام کن.", "Register."),
              tx(en, "درخواست نویسندگی بفرست و سابقه‌ات را بنویس.", "Send an authorship request with your background."),
              tx(en, "مدیر درخواست را بررسی می‌کند؛ تا تأیید نشود پنل نویسندگی باز نمی‌شود.", "An admin reviews it; the writer panel stays closed until approval."),
              tx(en, "بعد از تأیید: ساخت آهنگ تازه، ویرایش آکورد و امتیاز.", "After approval: create songs, edit chords, earn points."),
            ].map((t, i) => (
              <li key={t} className="flex gap-3"><span className="font-black text-primary">{i + 1}.</span><span>{t}</span></li>
            ))}
          </ol>
          <p className="mt-4 leading-8 text-muted-foreground">
          </p>
          <div className="mt-6 flex gap-5">
            {(["register", "login"] as const).map((m) => (
              <button key={m} onClick={() => setMode(m)} aria-pressed={mode === m}
                className={`${pill} ${mode === m ? pillOn : ""}`}>
                {m === "register" ? tx(en, "ثبت‌نام", "Register") : tx(en, "ورود", "Log in")}
              </button>))}
          </div>
          <div className="mt-4 grid gap-3">
            {mode === "register" && <input value={name} onChange={(e) => setName(e.target.value)} placeholder={tx(en, "اسمت", "Your name")} className={input} />}
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" dir="ltr" className={`${input} text-left`} />
            <input value={pass} onChange={(e) => setPass(e.target.value)} type="password" placeholder={tx(en, "رمز عبور", "Password")} dir="ltr" className={`${input} text-left`} />
          </div>
          <button onClick={mode === "register" ? register : login} className={`${pillRed} mt-5`}>
            <PenLine className="h-4 w-4" />{mode === "register" ? tx(en, "ساخت حساب", "Create account") : tx(en, "ورود", "Log in")}
          </button>
        </div>
      ) : me.role === "user" ? (
        <div className="mx-auto mt-10 max-w-xl">
          <h2 className="font-fantasy text-3xl">{tx(en, `سلام ${me.name}`, `Hi ${me.name}`)}</h2>
          <p className="mt-3 leading-9 text-muted-foreground">
            {tx(en, "حسابت ساخته شده، اما هنوز نویسنده نیستی. پنل نویسندگی — ساخت آهنگ تازه و ویرایش آکورد — فقط برای نویسنده‌هایی باز است که مدیر تأییدشان کرده باشد.",
                   "Your account exists, but you are not a writer yet. The writer panel — creating songs and editing chords — opens only for admin-approved writers.")}
          </p>
          <ol className="mt-6 space-y-3 leading-8 text-muted-foreground">
            {[
              tx(en, "درخواست نویسندگی را همین‌جا بفرست.", "Send your authorship request here."),
              tx(en, "مدیر بررسی می‌کند و تأیید یا رد می‌کند.", "An admin reviews and approves or rejects it."),
              tx(en, "با تأیید مدیر، پنل نویسندگی برایت باز می‌شود.", "Once approved, the writer panel opens for you."),
            ].map((t, i) => (
              <li key={t} className="flex gap-3"><span className="font-black text-primary">{i + 1}.</span><span>{t}</span></li>
            ))}
          </ol>
          <div className={`${card} mt-8`}>
            <h3 className="font-black">{tx(en, "درخواست نویسندگی", "Request authorship")}</h3>
            {myRequest?.status === "pending"
              ? <p className="mt-2 leading-8 text-muted-foreground">{tx(en, "درخواستت ثبت شده و منتظر بررسی مدیر است. نتیجه همین‌جا معلوم می‌شود؛ تا آن موقع پنل بسته می‌ماند.", "Your request is with the admin. The result shows here; the panel stays closed until then.")}</p>
              : <>
                  {myRequest?.status === "rejected" && <p className="mt-2 text-muted-foreground">{tx(en, "درخواست قبلی رد شد؛ می‌توانی با توضیح بهتر دوباره بفرستی.", "Your last request was rejected; you may send a new one with a better note.")}</p>}
                  <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={4}
                    placeholder={tx(en, "چرا می‌خواهی نویسنده شوی؟ سابقه‌ات با گیتار و آکورد چیست؟", "Why do you want to write? Your guitar/chord background?")}
                    className="mt-3 w-full resize-none border-b border-foreground/15 bg-transparent px-1 py-2 leading-8 outline-none transition placeholder:text-muted-foreground/70 focus:border-primary/70" />
                  <button onClick={requestAuthorship} className={`${pillRed} mt-3`}><Send className="h-4 w-4" />{tx(en, "فرستادن درخواست برای مدیر", "Send request to admin")}</button>
                </>}
          </div>
          <button onClick={() => update((s) => ({ ...s, sessionUserId: null }))} className={`${pill} mt-6 flex items-center gap-2`}>
            <LogOut className="h-4 w-4" />{tx(en, "خروج", "Log out")}</button>
        </div>
      ) : (
        <div className="mt-8 grid gap-10 md:grid-cols-[11rem_1fr]">
          {/* ناوبری پنل — متن تخت، فعال با خط قرمز */}
          <nav aria-label={tx(en, "بخش‌های پنل نویسندگی", "Writer panel sections")}
            className="flex gap-5 overflow-x-auto pb-2 md:flex-col md:items-start md:gap-4 md:overflow-visible md:border-e md:border-foreground/10 md:pe-6">
            <div className="hidden md:block">
              <p className="text-lg font-black">{me.name}</p>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {me.role === "admin" ? tx(en, "مدیر", "Admin") : me.role === "writer" ? tx(en, "نویسنده", "Writer") : tx(en, "کاربر", "User")}
                {" · "}{tx(en, levelOf(me.points).fa, levelOf(me.points).en)}
              </p>
              <p className="mt-2 flex items-center gap-1.5 font-black text-primary"><Award className="h-5 w-5" />{me.points} {tx(en, "امتیاز", "pts")}</p>
            </div>
            {navItems.filter((n) => n.show).map((n) => (
              <button key={n.id} onClick={() => setPage(n.id)} aria-pressed={page === n.id}
                className={`${pill} flex shrink-0 items-center gap-2 ${page === n.id ? pillOn : ""}`}>
                {n.icon}{tx(en, n.fa, n.enT)}
                {n.id === "admin" && (pendingReq.length + pendingProp.length) > 0 &&
                  <span className="text-primary">({pendingReq.length + pendingProp.length})</span>}
              </button>))}
            <button onClick={() => update((s) => ({ ...s, sessionUserId: null }))}
              className={`${pill} flex shrink-0 items-center gap-2 md:mt-4`}>
              <LogOut className="h-4 w-4" />{tx(en, "خروج", "Log out")}</button>
          </nav>

          <div className="min-w-0">
            {page === "dashboard" && (
              <div>
                <h2 className="font-fantasy text-3xl">{tx(en, `سلام ${me.name}`, `Hi ${me.name}`)}</h2>
                <div className="mt-5 flex flex-wrap gap-x-10 gap-y-4">
                  {[
                    [String(me.points), tx(en, "امتیاز", "Points")],
                    [String(myProp.filter((p) => p.status === "pending").length), tx(en, "پیشنهاد در انتظار", "Pending proposals")],
                    [String(myProp.filter((p) => p.status === "approved").length), tx(en, "پیشنهاد تأییدشده", "Approved proposals")],
                    [tx(en, levelOf(me.points).fa, levelOf(me.points).en), tx(en, "سطح نویسندگی", "Writer level")],
                  ].map(([v, l]) => (
                    <div key={l}><p className={`font-black text-primary ${/^[0-9]+$/.test(v) ? "text-3xl" : "text-xl leading-9"}`}>{v}</p>
                      <p className="mt-0.5 text-sm text-muted-foreground">{l}</p></div>
                  ))}
                </div>

                <div className="mt-9 flex flex-wrap items-center gap-5">
                  <button onClick={goNew} className={`${pillRed} px-8 py-3.5 text-base`}>
                    <Plus className="h-5 w-5" />{tx(en, "ساخت آهنگ تازه", "Create a new song")}
                  </button>
                  <button onClick={() => setPage("fix")} className={`${pill} flex items-center gap-2`}>
                    <PenLine className="h-4 w-4" />{tx(en, "ویرایش آکورد آهنگ موجود", "Fix existing chords")}
                  </button>
                </div>

                {myProp.length > 0 && (
                  <div className={`${card} mt-9`}>
                    <h3 className="font-black">{tx(en, "آخرین پیشنهادها", "Recent proposals")}</h3>
                    <ul className="mt-3 space-y-2">
                      {myProp.slice(0, 5).map((p) => <li key={p.id} className="flex flex-wrap items-center gap-2 border-b border-foreground/[0.06] pb-2 text-sm last:border-0">
                        <span className="font-bold">{p.artist} / {p.songTitle}</span>
                        <span className="ms-auto text-xs font-black text-primary">{statusFa(p.status)}{p.pointsAwarded ? ` · +${p.pointsAwarded}` : ""}</span>
                      </li>)}
                    </ul>
                    <button onClick={() => setPage("mine")} className={`${pill} mt-3`}>{tx(en, "همه پیشنهادها", "All proposals")}</button>
                  </div>
                )}
              </div>
            )}

            {page === "new" && canWrite && (
              <div>
                <h2 className="font-fantasy text-3xl">{tx(en, "ساخت آهنگ تازه", "Create a new song")}</h2>
                <ol className="mt-5 flex flex-wrap gap-x-6 gap-y-2" aria-label={tx(en, "مرحله‌های ساخت آهنگ", "Song creation steps")}>
                  {stepNames.map((n, i) => (
                    <li key={n}>
                      <button disabled={i + 1 > step} onClick={() => setStep(i + 1)}
                        className={`${pill} ${step === i + 1 ? pillOn : ""} disabled:opacity-40`}>
                        {i + 1}. {n}{i + 1 < step ? " ✓" : ""}
                      </button>
                    </li>))}
                </ol>

                {step === 1 && (
                  <div className="mt-7">
                    <h3 className="font-black">{tx(en, "خواننده کیست؟", "Who is the singer?")}</h3>
                    <p className="mt-1 text-sm leading-7 text-muted-foreground">
                      {tx(en, "خواننده را پیدا کن و انتخابش کن؛ اگر در سایت نیست، اسمش را بنویس تا خواننده تازه ساخته شود.",
                             "Find and pick the singer; if they are not on the site yet, type the name to create a new singer.")}
                    </p>
                    <label className="mt-4 flex items-center gap-2 border-b border-foreground/15 focus-within:border-primary/70">
                      <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
                      <input value={singerQ} onChange={(e) => setSingerQ(e.target.value)}
                        placeholder={tx(en, "جستجوی خواننده…", "Search singers…")}
                        className="w-full bg-transparent px-1 py-2.5 outline-none placeholder:text-muted-foreground/70" />
                    </label>
                    <ul className="mt-2">
                      {singerHits.map(({ name: a, count }) => {
                        const prof = artistProfile(a);
                        return (
                          <li key={a}>
                            <button onClick={() => { setNewSinger(a); setSingerQ(a); }}
                              aria-pressed={newSinger === a}
                              className={`flex w-full items-center gap-3 border-b border-foreground/[0.06] py-2.5 text-start transition hover:text-primary ${newSinger === a ? "text-primary" : ""}`}>
                              {prof?.avatar
                                ? <img src={prof.avatar} alt="" className="h-10 w-10 shrink-0 rounded-full object-cover" />
                                : <UserRound className="h-6 w-6 shrink-0 text-muted-foreground" />}
                              <b>{a}</b>
                              <span className="text-sm text-muted-foreground">{count} {tx(en, "آهنگ در سایت", "songs on site")}</span>
                              {newSinger === a && <Check className="ms-auto h-5 w-5" />}
                            </button>
                          </li>);
                      })}
                      {singerQ.trim() && !artists.includes(singerQ.trim()) && (
                        <li>
                          <button onClick={() => setNewSinger(singerQ.trim())}
                            className="flex w-full items-center gap-3 py-3 text-start font-bold text-primary transition hover:brightness-125">
                            <Plus className="h-5 w-5" />
                            {tx(en, `خواننده تازه: «${singerQ.trim()}»`, `New singer: “${singerQ.trim()}”`)}
                            {newSinger === singerQ.trim() && <Check className="ms-auto h-5 w-5" />}
                          </button>
                        </li>)}
                    </ul>
                    <div className="mt-6 flex items-center gap-5">
                      <button disabled={!newSinger.trim()} onClick={() => setStep(2)} className={pillRed}>
                        {tx(en, "ادامه: اسم آهنگ و پوستر", "Next: title & poster")}
                        {en ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
                      </button>
                      {newSinger.trim() && <span className="text-sm text-muted-foreground">{tx(en, "خواننده:", "Singer:")} <b className="text-foreground">{newSinger}</b></span>}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="mt-7">
                    <h3 className="font-black">{tx(en, "اسم آهنگ و پوستر", "Song title & poster")}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{newSinger}</p>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      <input value={newTitle} onChange={(e) => setNewTitle(e.target.value)} autoFocus
                        placeholder={tx(en, "اسم آهنگ", "Song title")} className={input} />
                      <input value={newKey} onChange={(e) => setNewKey(e.target.value)} dir="ltr"
                        placeholder={tx(en, "کلید، مثل Am", "Key, e.g. Am")} className={`${input} text-left`} />
                      <input value={newTempo} onChange={(e) => setNewTempo(e.target.value)} dir="ltr" inputMode="numeric"
                        placeholder={tx(en, "تمپو BPM (اختیاری)", "Tempo BPM (optional)")} className={`${input} text-left`} />
                    </div>
                    {duplicate && (
                      <p role="alert" className="mt-3 text-sm font-bold text-primary">
                        {tx(en, `این آهنگ همین حالا در سایت هست: «${duplicate.title}» از ${duplicate.artist}. اگر همان است، به‌جای ساخت دوباره از «ویرایش آکورد موجود» اصلاحش کن.`,
                               `This song is already on the site: “${duplicate.title}” by ${duplicate.artist}. Fix it via existing-chord editing instead of duplicating.`)}
                      </p>)}
                    <div className="mt-6 flex flex-wrap items-center gap-5">
                      {poster
                        ? <img src={poster} alt={tx(en, "پوستر آهنگ", "Song poster")} className="h-28 w-28 object-cover" />
                        : <span className="flex h-28 w-28 items-center justify-center border border-dashed border-foreground/20 text-muted-foreground"><ImagePlus className="h-8 w-8" /></span>}
                      <div>
                        <label className={`${pill} flex cursor-pointer items-center gap-2`}>
                          <ImagePlus className="h-4 w-4" />{poster ? tx(en, "عوض کردن پوستر", "Change poster") : tx(en, "انتخاب پوستر آهنگ", "Choose song poster")}
                          <input type="file" accept="image/*" className="hidden"
                            onChange={(e) => { const f = e.target.files?.[0]; if (!f) return;
                              const r = new FileReader(); r.onload = () => setPoster(String(r.result)); r.readAsDataURL(f); }} />
                        </label>
                        <p className="mt-2 text-sm text-muted-foreground">{tx(en, "پوستر رسمی خود آهنگ را بگذار؛ مربعی بهتر دیده می‌شود.", "Use the song's official poster; square looks best.")}</p>
                        {poster && <button onClick={() => setPoster("")} className={`${pill} mt-2 hover:text-red-400`}>{tx(en, "حذف پوستر", "Remove poster")}</button>}
                      </div>
                    </div>
                    <div className="mt-7 flex items-center gap-5">
                      <button onClick={() => setStep(1)} className={pill}>{tx(en, "برگرد: خواننده", "Back: singer")}</button>
                      <button disabled={!newTitle.trim()} onClick={() => setStep(3)} className={pillRed}>
                        {tx(en, "ادامه: متن آهنگ", "Next: lyrics")}
                        {en ? <ArrowRight className="h-4 w-4" /> : <ArrowLeft className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="mt-7">
                    <h3 className="font-black">{tx(en, "متن آهنگ", "Lyrics")}</h3>
                    <p className="mt-1 text-sm leading-7 text-muted-foreground">
                      {tx(en, "متن کامل را بچسبان؛ هر خط یک بیت. بخش‌های تکراری را فقط یک بار بنویس. بعد در ویرایشگر روی هر کلمه می‌زنی و ویرایشش می‌کنی و آکوردها را روی کلمه‌ها می‌کشی.",
                             "Paste the full lyrics, one بیت per line, repeats only once. Then tap words to edit them and drag chords onto words.")}
                    </p>
                    <textarea value={lyricsPaste} onChange={(e) => setLyricsPaste(e.target.value)} rows={10} autoFocus
                      placeholder={tx(en, "متن آهنگ…\nهر خط یک بیت", "Lyrics…\none بیت per line")}
                      className="mt-3 w-full resize-y border-b border-foreground/15 bg-transparent px-1 py-2 leading-9 outline-none transition placeholder:text-muted-foreground/70 focus:border-primary/70" />
                    <p className="mt-2 text-sm text-muted-foreground">
                      {lyricsPaste.split("\n").filter((x) => x.trim()).length} {tx(en, "بیت", "lines")}
                    </p>
                    <div className="mt-6 flex items-center gap-5">
                      <button onClick={() => setStep(2)} className={pill}>{tx(en, "برگرد: آهنگ و پوستر", "Back: title & poster")}</button>
                      <button disabled={!lyricsPaste.trim()} onClick={() => { setStep(4); setNewSongOpen(true); }} className={pillRed}>
                        <PenLine className="h-4 w-4" />{tx(en, "شروع نویسندگی آکوردها", "Start writing chords")}
                      </button>
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="mt-7">
                    <h3 className="font-black">{newSinger} / {newTitle}</h3>
                    <p className="mt-2 leading-8 text-muted-foreground">
                      {tx(en, "ویرایشگر برگه باز است؛ آکورد را بکش و روی کلمه درست رها کن، روی هر کلمه بزن تا همان‌جا ویرایش شود. وقتی تمام شد «فرستادن برای مدیر» را بزن.",
                             "The sheet editor is open; drag chords onto words and tap any word to edit it in place. Send to admin when done.")}
                    </p>
                    <div className="mt-5 flex items-center gap-5">
                      <button onClick={() => setStep(3)} className={pill}>{tx(en, "برگرد: متن", "Back: lyrics")}</button>
                      <button onClick={() => setNewSongOpen(true)} className={pillRed}>
                        <PenLine className="h-4 w-4" />{tx(en, "باز کردن ویرایشگر", "Open the editor")}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {page === "fix" && canWrite && (
              <div>
                <h2 className="font-fantasy text-3xl">{tx(en, "ویرایش آکورد موجود", "Fix existing chords")}</h2>
                <p className="mt-2 leading-8 text-muted-foreground">
                  {tx(en, `هر پیشنهاد تأییدشده ${POINTS_PER_APPROVED} امتیاز دارد. دقیق‌ترین راه: صفحه خود آهنگ را باز کن و «ویرایش آکورد» را بزن تا برگه را با کشیدن آکوردها اصلاح کنی. اینجا برای گزارش سریع یک اشتباه است.`,
                         `Each approved proposal earns ${POINTS_PER_APPROVED} points. The precise way is the Edit button on the song page; this form is for a quick single fix.`)}
                </p>
                <input value={songQ} onChange={(e) => { setSongQ(e.target.value); setSlug(""); }} placeholder={tx(en, "جستجوی آهنگ یا خواننده…", "Search song or singer…")} className={`${input} mt-4`} />
                {songHits.length > 0 && <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                  {songHits.map((s) => <button key={s.slug} onClick={() => { setSlug(s.slug); setSongQ(`${s.artist} / ${s.title}`); }}
                    className={`${pill} ${slug === s.slug ? pillOn : ""}`}>{s.artist} / {s.title}</button>)}
                </div>}
                {slug && <a href={`#/song/${slug}`} className={`${pill} mt-3 inline-flex items-center gap-2`}>
                  <PenLine className="h-4 w-4" />{tx(en, "باز کردن صفحه آهنگ و ویرایش برگه", "Open song page & edit sheet")}</a>}
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                  {(["chord", "lyric", "key", "tempo", "other"] as ProposalField[]).map((f) => (
                    <button key={f} onClick={() => setField(f)} aria-pressed={field === f}
                      className={`${pill} ${field === f ? pillOn : ""}`}>{fieldFa(f)}</button>))}
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <input value={current} onChange={(e) => setCurrent(e.target.value)} placeholder={tx(en, "الان چیست؟ (مثلاً Am روی «عشقم»)", "Current (e.g. Am over a word)")} className={input} />
                  <input value={proposed} onChange={(e) => setProposed(e.target.value)} placeholder={tx(en, "چه باید باشد؟ (مثلاً F#m)", "Should be (e.g. F#m)")} className={input} />
                </div>
                <textarea value={reason} onChange={(e) => setReason(e.target.value)} rows={2}
                  placeholder={tx(en, "دلیلت چیست؟ کجای آهنگ؟", "Why? Where in the song?")}
                  className="mt-3 w-full resize-none border-b border-foreground/15 bg-transparent px-1 py-2 leading-8 outline-none transition placeholder:text-muted-foreground/70 focus:border-primary/70" />
                <button onClick={submitProposal} className={`${pillRed} mt-4`}><Send className="h-4 w-4" />{tx(en, "فرستادن پیشنهاد", "Send proposal")}</button>
              </div>
            )}

            {page === "mine" && (
              <div>
                <h2 className="font-fantasy text-3xl">{tx(en, "پیشنهادهای من", "My proposals")}</h2>
                {myProp.length === 0
                  ? <p className="mt-3 leading-8 text-muted-foreground">{tx(en, "هنوز پیشنهادی نفرستاده‌ای.", "No proposals yet.")}</p>
                  : <ul className="mt-4 space-y-2">
                      {myProp.map((p) => <li key={p.id} className="flex flex-wrap items-center gap-2 border-b border-foreground/[0.06] pb-2 text-sm last:border-0">
                        <span className="font-bold">{p.artist} / {p.songTitle}</span>
                        <span className="text-muted-foreground">{fieldFa(p.field)}: {p.current || "—"} ← {p.proposed.slice(0, 60)}</span>
                        <span className="ms-auto text-xs font-black text-primary">{statusFa(p.status)}{p.pointsAwarded ? ` · +${p.pointsAwarded}` : ""}</span>
                      </li>)}
                    </ul>}
              </div>
            )}

            {page === "admin" && me.role === "admin" && (
              <div>
                <h2 className="flex items-center gap-2 font-fantasy text-3xl"><ShieldCheck className="h-6 w-6 text-primary" />{tx(en, "بررسی مدیر", "Admin review")}</h2>
                <h3 className="mt-6 text-sm font-black text-muted-foreground">{tx(en, "درخواست‌های نویسندگی", "Authorship requests")} ({pendingReq.length})</h3>
                {pendingReq.length === 0 ? <p className="mt-1 text-sm text-muted-foreground">{tx(en, "درخواستی در انتظار نیست.", "No pending requests.")}</p>
                  : <ul className="mt-2 space-y-2">{pendingReq.map((r) => (
                      <li key={r.id} className="flex flex-wrap items-center gap-2 text-sm">
                        <b>{userName(r.userId)}</b><span className="text-muted-foreground">{r.note || "—"}</span>
                        <span className="ms-auto flex gap-4">
                          <button onClick={() => decideRequest(r.id, true)} className={pill}><Check className="h-4 w-4 text-primary" />{tx(en, "دادن دسترسی نویسندگی", "Grant authorship")}</button>
                          <button onClick={() => decideRequest(r.id, false)} className={pill}><X className="h-4 w-4" />{tx(en, "رد", "Reject")}</button>
                        </span></li>))}</ul>}
                <h3 className="mt-7 text-sm font-black text-muted-foreground">{tx(en, "پیشنهادهای ویرایش و آهنگ تازه", "Edit & new-song proposals")} ({pendingProp.length})</h3>
                {pendingProp.length === 0 ? <p className="mt-1 text-sm text-muted-foreground">{tx(en, "پیشنهادی در انتظار نیست.", "No pending proposals.")}</p>
                  : <ul className="mt-2 space-y-3">{pendingProp.map((p) => (
                      <li key={p.id} className="text-sm">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold">{p.artist} / {p.songTitle}</span>
                          <span className="text-muted-foreground">{tx(en, "از", "by")} {userName(p.userId)} · {fieldFa(p.field)}</span>
                          <span className="ms-auto flex gap-4">
                            <button onClick={() => decideProposal(p.id, true)} className={pill}><Check className="h-4 w-4 text-primary" />{tx(en, "تأیید و امتیاز", "Approve + points")}</button>
                            <button onClick={() => decideProposal(p.id, false)} className={pill}><X className="h-4 w-4" />{tx(en, "رد", "Reject")}</button>
                          </span>
                        </div>
                        <p className="mt-1 break-words text-muted-foreground">{p.current || "—"} ← {p.proposed.slice(0, 200)}{p.reason ? ` · ${p.reason}` : ""}</p>
                      </li>))}</ul>}
                <p className="mt-5 text-xs leading-6 text-muted-foreground">
                  {tx(en, "تأیید در حالت محلی فقط امتیاز می‌دهد؛ اعمال روی کاتالوگ با انتشار بعدی سایت انجام می‌شود. در حالت ابری همین تأیید از دیتابیس اعمال می‌شود.",
                         "In local mode approval only awards points; catalog changes ship with the next publish. In cloud mode approval applies from the database.")}
                </p>
              </div>
            )}

            {page === "board" && (
              <div>
                <h2 className="flex items-center gap-2 font-fantasy text-3xl"><Trophy className="h-6 w-6 text-primary" />{tx(en, "جدول برترین نویسنده‌ها", "Top writers")}</h2>
                {board.length === 0 ? <p className="mt-3 text-sm text-muted-foreground">{tx(en, "هنوز نویسنده‌ای نیست؛ اولین نفر باش.", "No writers yet; be the first.")}</p>
                  : <ol className="mt-4 space-y-2">{board.map((u, i) => (
                      <li key={u.id} className="flex items-center gap-3 border-b border-foreground/[0.06] pb-2 text-sm last:border-0">
                        <span className={`w-6 font-black ${i === 0 ? "text-primary" : "text-muted-foreground"}`}>{i + 1}</span>
                        <b>{u.name}</b>
                        {i === 0 && u.points > 0 && <Crown className="h-4 w-4 text-primary" />}
                        <span className="text-muted-foreground">{tx(en, levelOf(u.points).fa, levelOf(u.points).en)}</span>
                        <span className="ms-auto font-black text-primary">{u.points}</span>
                      </li>))}</ol>}
              </div>
            )}
          </div>
        </div>
      )}
      {newSongOpen && me && (
        <SheetEditor song={blankSong()} en={en} onClose={() => setNewSongOpen(false)}
          onSubmitSections={submitNewSong} />
      )}
    </section>
  );
}
