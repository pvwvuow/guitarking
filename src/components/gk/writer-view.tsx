"use client";
/* پنل نویسندگی گیتارکینگ — ثبت‌نام/ورود، درخواست نویسندگی، تأیید
   مدیر، پیشنهاد ویرایش آکورد، امتیاز و جدول برترین‌ها.
   حالت فعلی محلی است (بدون کلید Supabase) و همین‌جا صادقانه گفته
   می‌شود؛ طرح ابری در docs/WRITER_PANEL.md است. */
import { useEffect, useMemo, useState } from "react";
import { Award, Check, Crown, LogOut, PenLine, Send, ShieldCheck, Trophy, X } from "lucide-react";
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

  return (
    <section className="gk-view mx-auto max-w-3xl px-4 py-8" aria-labelledby="writer-h">
      <h1 id="writer-h" className="font-fantasy text-5xl">{tx(en, "پنل نویسندگی", "Writer panel")}</h1>
      <p className="mt-3 leading-8 text-muted-foreground">
        {tx(en, "ثبت‌نام کن، درخواست نویسندگی بده؛ مدیر که تأیید کرد می‌توانی برای آکوردهای اشتباه پیشنهاد ویرایش بفرستی و با هر پیشنهاد تأییدشده امتیاز بگیری.",
               "Register and request authorship; once an admin approves you, send chord-fix proposals and earn points for each approved one.")}
      </p>
      <p className="mt-3 flex items-start gap-2 text-sm font-bold text-primary"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
        {tx(en, "حالت محلی: سرور ابری هنوز وصل نیست؛ حساب و امتیاز فقط در همین مرورگر ذخیره می‌شود و بین کاربران مشترک نیست.",
               "Local mode: the cloud server is not connected yet; accounts and points live only in this browser.")}
      </p>
      {msg && <p role="status" className="mt-4 font-bold text-primary">{msg}</p>}

      {!me ? (
        <div className={`${card} mt-6`}>
          <div className="flex gap-2">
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
          <button onClick={mode === "register" ? register : login} className={`${pillRed} mt-4`}>
            <PenLine className="h-4 w-4" />{mode === "register" ? tx(en, "ساخت حساب", "Create account") : tx(en, "ورود", "Log in")}
          </button>
        </div>
      ) : (
        <>
          <div className={`${card} mt-6 flex flex-wrap items-center gap-4`}>
            <span className="font-fantasy text-5xl leading-none text-primary">{me.name.slice(0, 1)}</span>
            <div className="min-w-0 flex-1">
              <p className="text-xl font-black">{me.name}</p>
              <p className="text-sm text-muted-foreground">
                {me.role === "admin" ? tx(en, "مدیر", "Admin") : me.role === "writer" ? tx(en, "نویسنده", "Writer") : tx(en, "کاربر", "User")}
                {" · "}{tx(en, levelOf(me.points).fa, levelOf(me.points).en)}
              </p>
            </div>
            <p className="flex items-center gap-1.5 font-black text-primary"><Award className="h-5 w-5" />{me.points} {tx(en, "امتیاز", "pts")}</p>
            <button onClick={() => update((s) => ({ ...s, sessionUserId: null }))} className={pill}><LogOut className="h-4 w-4" />{tx(en, "خروج", "Log out")}</button>
          </div>

          {me.role === "user" && (
            <div className={`${card} mt-4`}>
              <h2 className="font-black">{tx(en, "درخواست نویسندگی", "Request authorship")}</h2>
              {myRequest?.status === "pending"
                ? <p className="mt-2 text-muted-foreground">{tx(en, "درخواستت ثبت شده و منتظر تأیید مدیر است.", "Your request is waiting for admin approval.")}</p>
                : <>
                    {myRequest?.status === "rejected" && <p className="mt-2 text-muted-foreground">{tx(en, "درخواست قبلی رد شد؛ می‌توانی دوباره بفرستی.", "Your last request was rejected; you may send a new one.")}</p>}
                    <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3}
                      placeholder={tx(en, "چرا می‌خواهی نویسنده شوی؟ سابقه‌ات با گیتار و آکورد چیست؟", "Why do you want to write? Your guitar/chord background?")}
                      className="mt-3 w-full resize-none border-b border-foreground/15 bg-transparent px-1 py-2 leading-8 outline-none transition placeholder:text-muted-foreground/70 focus:border-primary/70" />
                    <button onClick={requestAuthorship} className={`${pillRed} mt-3`}><Send className="h-4 w-4" />{tx(en, "فرستادن درخواست", "Send request")}</button>
                  </>}
            </div>
          )}

          {(me.role === "writer" || me.role === "admin") && (
            <div className={`${card} mt-4`}>
              <h2 className="font-black">{tx(en, "پیشنهاد ویرایش آکورد", "Propose a chord fix")}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{tx(en, `هر پیشنهاد تأییدشده ${POINTS_PER_APPROVED} امتیاز دارد. برای ویرایش دقیق برگه، از دکمه «ویرایش» روی صفحه خود آهنگ هم می‌توانی استفاده کنی.`,
                `Each approved proposal earns ${POINTS_PER_APPROVED} points. For precise sheet edits, use the Edit button on the song page.`)}</p>
              <input value={songQ} onChange={(e) => { setSongQ(e.target.value); setSlug(""); }} placeholder={tx(en, "جستجوی آهنگ یا خواننده…", "Search song or singer…")} className={`${input} mt-3`} />
              {songHits.length > 0 && <div className="mt-2 flex flex-wrap gap-2">
                {songHits.map((s) => <button key={s.slug} onClick={() => { setSlug(s.slug); setSongQ(`${s.artist} / ${s.title}`); }}
                  className={`${pill} ${slug === s.slug ? pillOn : ""}`}>{s.artist} / {s.title}</button>)}
              </div>}
              <div className="mt-3 flex flex-wrap gap-2">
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
              <button onClick={submitProposal} className={`${pillRed} mt-3`}><Send className="h-4 w-4" />{tx(en, "فرستادن پیشنهاد", "Send proposal")}</button>
            </div>
          )}

          {(me.role === "writer" || me.role === "admin") && (
            <div className={`${card} mt-4`}>
              <h2 className="font-black">{tx(en, "ساخت آهنگ تازه", "Create a new song")}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{tx(en,
                "خواننده و اسم آهنگ را بنویس، پوستر را انتخاب کن، متن را بچسبان و آکوردها را با کشیدن روی کلمه‌ها بچین.",
                "Pick the singer and title, choose a poster, paste the lyrics and drag chords onto words.")}</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <input value={newSinger} onChange={(e) => setNewSinger(e.target.value)} list="gk-artists"
                  placeholder={tx(en, "خواننده (موجود یا تازه)", "Singer (existing or new)")} className={input} />
                <datalist id="gk-artists">{artists.map((a) => <option key={a} value={a} />)}</datalist>
                <input value={newTitle} onChange={(e) => setNewTitle(e.target.value)}
                  placeholder={tx(en, "اسم آهنگ", "Song title")} className={input} />
                <input value={newKey} onChange={(e) => setNewKey(e.target.value)} dir="ltr"
                  placeholder={tx(en, "کلید، مثل Am", "Key, e.g. Am")} className={`${input} text-left`} />
                <input value={newTempo} onChange={(e) => setNewTempo(e.target.value)} dir="ltr" inputMode="numeric"
                  placeholder={tx(en, "تمپو (اختیاری)", "Tempo (optional)")} className={`${input} text-left`} />
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                {poster
                  ? <img src={poster} alt={tx(en, "پوستر آهنگ", "Song poster")} className="h-20 w-20 object-cover" />
                  : <span className="text-sm text-muted-foreground">{tx(en, "پوستری انتخاب نشده", "No poster yet")}</span>}
                <label className={`${pill} cursor-pointer`}>
                  {tx(en, "انتخاب پوستر", "Choose poster")}
                  <input type="file" accept="image/*" className="hidden"
                    onChange={(e) => { const f = e.target.files?.[0]; if (!f) return;
                      const r = new FileReader(); r.onload = () => setPoster(String(r.result)); r.readAsDataURL(f); }} />
                </label>
                {poster && <button onClick={() => setPoster("")} className={`${pill} hover:text-red-400`}>{tx(en, "حذف پوستر", "Remove poster")}</button>}
              </div>
              <textarea value={lyricsPaste} onChange={(e) => setLyricsPaste(e.target.value)} rows={5}
                placeholder={tx(en, "متن آهنگ را اینجا بچسبان؛ هر خط یک بیت…", "Paste the lyrics here; one بیت per line…")}
                className="mt-3 w-full resize-none border-b border-foreground/15 bg-transparent px-1 py-2 leading-8 outline-none transition placeholder:text-muted-foreground/70 focus:border-primary/70" />
              <button disabled={!newSinger.trim() || !newTitle.trim()}
                onClick={() => setNewSongOpen(true)} className={`${pillRed} mt-4`}>
                <PenLine className="h-4 w-4" />{tx(en, "نوشتن آکوردها", "Write the chords")}
              </button>
            </div>
          )}

          {myProp.length > 0 && (
            <div className={`${card} mt-4`}>
              <h2 className="font-black">{tx(en, "پیشنهادهای من", "My proposals")}</h2>
              <ul className="mt-3 space-y-2">
                {myProp.map((p) => <li key={p.id} className="flex flex-wrap items-center gap-2 border-b border-foreground/[0.06] pb-2 text-sm last:border-0">
                  <a href={`#/song/${p.songSlug}`} className="font-bold hover:text-primary">{p.artist} / {p.songTitle}</a>
                  <span className="text-muted-foreground">{fieldFa(p.field)}: {p.current || "—"} ← {p.proposed.slice(0, 60)}</span>
                  <span className="ms-auto text-xs font-black text-primary">{statusFa(p.status)}{p.pointsAwarded ? ` · +${p.pointsAwarded}` : ""}</span>
                </li>)}
              </ul>
            </div>
          )}

          {me.role === "admin" && (
            <div className={`${card} mt-4`}>
              <h2 className="flex items-center gap-2 font-black"><ShieldCheck className="h-5 w-5 text-primary" />{tx(en, "بررسی مدیر", "Admin review")}</h2>
              <h3 className="mt-4 text-sm font-black text-muted-foreground">{tx(en, "درخواست‌های نویسندگی", "Authorship requests")} ({pendingReq.length})</h3>
              {pendingReq.length === 0 ? <p className="mt-1 text-sm text-muted-foreground">{tx(en, "درخواستی در انتظار نیست.", "No pending requests.")}</p>
                : <ul className="mt-2 space-y-2">{pendingReq.map((r) => (
                    <li key={r.id} className="flex flex-wrap items-center gap-2 text-sm">
                      <b>{userName(r.userId)}</b><span className="text-muted-foreground">{r.note || "—"}</span>
                      <span className="ms-auto flex gap-2">
                        <button onClick={() => decideRequest(r.id, true)} className={pill}><Check className="h-4 w-4 text-primary" />{tx(en, "دادن دسترسی نویسندگی", "Grant authorship")}</button>
                        <button onClick={() => decideRequest(r.id, false)} className={pill}><X className="h-4 w-4" />{tx(en, "رد", "Reject")}</button>
                      </span></li>))}</ul>}
              <h3 className="mt-5 text-sm font-black text-muted-foreground">{tx(en, "پیشنهادهای ویرایش", "Edit proposals")} ({pendingProp.length})</h3>
              {pendingProp.length === 0 ? <p className="mt-1 text-sm text-muted-foreground">{tx(en, "پیشنهادی در انتظار نیست.", "No pending proposals.")}</p>
                : <ul className="mt-2 space-y-3">{pendingProp.map((p) => (
                    <li key={p.id} className="text-sm">
                      <div className="flex flex-wrap items-center gap-2">
                        <a href={`#/song/${p.songSlug}`} className="font-bold hover:text-primary">{p.artist} / {p.songTitle}</a>
                        <span className="text-muted-foreground">{tx(en, "از", "by")} {userName(p.userId)} · {fieldFa(p.field)}</span>
                        <span className="ms-auto flex gap-2">
                          <button onClick={() => decideProposal(p.id, true)} className={pill}><Check className="h-4 w-4 text-primary" />{tx(en, "تأیید و امتیاز", "Approve + points")}</button>
                          <button onClick={() => decideProposal(p.id, false)} className={pill}><X className="h-4 w-4" />{tx(en, "رد", "Reject")}</button>
                        </span>
                      </div>
                      <p className="mt-1 text-muted-foreground">{p.current || "—"} ← {p.proposed.slice(0, 200)}{p.reason ? ` · ${p.reason}` : ""}</p>
                    </li>))}</ul>}
              <p className="mt-4 text-xs leading-6 text-muted-foreground">
                {tx(en, "تأیید پیشنهاد در حالت محلی فقط امتیاز می‌دهد؛ اعمال ویرایش روی کاتالوگ با انتشار بعدی سایت انجام می‌شود. در حالت ابری همین تأیید از دیتابیس اعمال می‌شود.",
                       "In local mode approval only awards points; the catalog edit ships with the next site publish. In cloud mode approval applies from the database.")}
              </p>
            </div>
          )}
        </>
      )}

      <div className={`${card} mt-4`}>
        <h2 className="flex items-center gap-2 font-black"><Trophy className="h-5 w-5 text-primary" />{tx(en, "جدول برترین نویسنده‌ها", "Top writers")}</h2>
        {board.length === 0 ? <p className="mt-2 text-sm text-muted-foreground">{tx(en, "هنوز نویسنده‌ای نیست؛ اولین نفر باش.", "No writers yet; be the first.")}</p>
          : <ol className="mt-3 space-y-2">{board.map((u, i) => (
              <li key={u.id} className="flex items-center gap-3 border-b border-foreground/[0.06] pb-2 text-sm last:border-0">
                <span className={`w-6 font-black ${i === 0 ? "text-primary" : "text-muted-foreground"}`}>{i + 1}</span>
                <b>{u.name}</b>
                {i === 0 && u.points > 0 && <Crown className="h-4 w-4 text-primary" />}
                <span className="text-muted-foreground">{tx(en, levelOf(u.points).fa, levelOf(u.points).en)}</span>
                <span className="ms-auto font-black text-primary">{u.points}</span>
              </li>))}</ol>}
      </div>
      {newSongOpen && me && (
        <SheetEditor song={blankSong()} en={en} onClose={() => setNewSongOpen(false)}
          onSubmitSections={submitNewSong} />
      )}
    </section>
  );
}
