"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Bot,
  CircleCheck,
  Clock3,
  Loader2,
  Music2,
  Home as HomeIcon,
  Library,
  Play,
  Plus,
  Search,
  Heart,
  ChevronDown,
  ListMusic,
  SkipBack,
  SkipForward,
  Sparkles,
  Sun,
  Moon,
  TriangleAlert,
} from "lucide-react";
import type { AnalysisResult } from "@/lib/types";
import { UploadZone } from "@/components/gk/upload-zone";
import { AnalyzingView } from "@/components/gk/analyzing-view";
import { ResultsView } from "@/components/gk/results-view";
import { SongSheet } from "@/components/gk/song-sheet";
import { SongCard } from "@/components/gk/song-card";
import { Ornament } from "@/components/gk/ornament";
import { BlogView, PostView } from "@/components/gk/blog-view";
import {
  ArtistView,
  groupByArtist,
} from "@/components/gk/artists-view";
import { getPost } from "@/lib/posts";
import { Button } from "@/components/ui/button";
import { SONGS, FEATURED_SLUG, getSong, type SongEntry } from "@/lib/songs";
import { transposeChord } from "@/lib/transpose";
import demoAnalysis from "@/data/demo-song.json";
import { cn } from "@/lib/utils";

const DEMO_SONG = demoAnalysis as unknown as AnalysisResult;
const DEMO_NAME = "Amin Ghobad - Koo Beheshtemoon.mp3";
const DEMO_URL = "demo/koo-beheshtemoon.mp3";

/* GitHub Pages (static) build: no server behind /api/analyze.
   NEXT_PUBLIC_STATIC is set only by `bun run build:pages`. */
const STATIC_DEPLOY = process.env.NEXT_PUBLIC_STATIC === "1";

type Phase = "idle" | "uploading" | "analyzing" | "done" | "error";
const GENRES = ["همه", "پاپ", "فولک", "راک"] as const;

export default function Home() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [uploadPct, setUploadPct] = useState(0);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");
  const [audioUrl, setAudioUrl] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [view, setView] = useState<string | null>(null);
  const [genre, setGenre] = useState<(typeof GENRES)[number]>("همه");
  const [likes, setLikes] = useState<string[]>([]);
  const [recent, setRecent] = useState<string[]>([]);
  const [query, setQuery] = useState("");
  const [libFilter, setLibFilter] = useState("همه");
  const [playerOpen, setPlayerOpen] = useState(false);
  const [keysOpen, setKeysOpen] = useState(false);
  const [theme, setTheme] = useState<"dark"|"light">("dark");
  useEffect(()=>{const th=localStorage.getItem("gk-theme")==="light"?"light":"dark";setTheme(th);document.documentElement.classList.toggle("light",th==="light");},[]);
  const toggleTheme=useCallback(()=>{setTheme(prev=>{const n=prev==="dark"?"light":"dark";localStorage.setItem("gk-theme",n);document.documentElement.classList.toggle("light",n==="light");return n;});},[]);
  useEffect(()=>{try{setLikes(JSON.parse(localStorage.getItem("gk-likes")||"[]"));setRecent(JSON.parse(localStorage.getItem("gk-recent")||"[]"));}catch{}},[]);
  const toggleLike=useCallback((slug:string)=>{setLikes(prev=>{const n=prev.includes(slug)?prev.filter(x=>x!==slug):[slug,...prev];localStorage.setItem("gk-likes",JSON.stringify(n));return n;});},[]);
  const xhrRef = useRef<XMLHttpRequest | null>(null);

  /* ── hash-based view switching (single-route sandbox) ── */
  useEffect(() => {
    const apply = () => {
      const h = window.location.hash;
      let v: string | null = null;
      let m: RegExpMatchArray | null;
      if ((m = h.match(/^#\/song\/([\w-]+)$/))) {
        v = getSong(m[1]) ? `song:${m[1]}` : null;
      } else if ((m = h.match(/^#\/post\/([\w-]+)$/))) {
        v = getPost(m[1]) ? `post:${m[1]}` : null;
      } else if ((m = h.match(/^#\/artist\/(.+)$/))) {
        const name = decodeURIComponent(m[1]);
        v = groupByArtist(SONGS).some((g) => g.name === name)
          ? `artist:${name}`
          : null;
      } else if (h === "#/search") { v = "/search";
      } else if (h === "#/library") { v = "/library";
      } else if (h === "#/blog" || h === "#/artists") {
        /* artists are indexed inside the blog now — old links land there */
        v = "/blog";
      }
      setView(v);
      /* any explicit view link is an exit from the analyzer flow —
         previously the results view trapped the user with no way back */
      if (v) {
        xhrRef.current?.abort();
        setPhase("idle");
        setResult(null);
        setError("");
      }
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  useEffect(() => {
    if (view) window.scrollTo({ top: 0 });
  }, [view]);

  /* ── scroll reveal ── */
  useEffect(() => {
    if (phase !== "idle") return;
    const els = document.querySelectorAll(".rv");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("on"));
      return;
    }
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("on");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [phase, view, genre]);

  /* ── analyzer flow (unchanged engine) ── */
  const startUpload = useCallback((file: File) => {
    setError("");
    setResult(null);
    setUploadPct(0);
    setPhase("uploading");

    const form = new FormData();
    form.append("file", file);
    const xhr = new XMLHttpRequest();
    xhrRef.current = xhr;
    xhr.timeout = 300_000;

    xhr.upload.addEventListener("progress", (e) => {
      if (e.lengthComputable) {
        const pct = (e.loaded / e.total) * 100;
        setUploadPct(pct);
        if (pct >= 100) setPhase("analyzing");
      }
    });
    xhr.addEventListener("load", () => {
      try {
        const data = JSON.parse(xhr.responseText);
        if (xhr.status >= 200 && xhr.status < 300 && data.ok) {
          setResult(data as AnalysisResult);
          setPhase("done");
        } else {
          setError(data.error || "پردازش ناموفق بود.");
          setPhase("error");
        }
      } catch {
        setError("پاسخ نامعتبر از سرور.");
        setPhase("error");
      }
    });
    xhr.addEventListener("error", () => {
      setError("ارتباط با سرور برقرار نشد.");
      setPhase("error");
    });
    xhr.addEventListener("timeout", () => {
      setError("پردازش بیش از حد طول کشید.");
      setPhase("error");
    });
    xhr.open("POST", "/api/analyze");
    xhr.send(form);
  }, []);

  const handleFile = useCallback(
    (file: File) => {
      setFile(file);
      setFileName(file.name);
      const url = URL.createObjectURL(file);
      setAudioUrl((old) => {
        if (old) URL.revokeObjectURL(old);
        return url;
      });
      startUpload(file);
    },
    [startUpload]
  );

  const cancel = useCallback(() => {
    xhrRef.current?.abort();
    setPhase("idle");
  }, []);

  const loadDemo = useCallback(() => {
    setError("");
    setResult(null);
    setUploadPct(0);
    setFile(null);
    setFileName(DEMO_NAME);
    setAudioUrl((old) => {
      if (old) URL.revokeObjectURL(old);
      return DEMO_URL;
    });
    setResult(DEMO_SONG);
    setPhase("done");
  }, []);

  const reset = useCallback(() => {
    xhrRef.current?.abort();
    setAudioUrl((old) => {
      if (old) URL.revokeObjectURL(old);
      return "";
    });
    setResult(null);
    setError("");
    setFileName("");
    setFile(null);
    setUploadPct(0);
    setPhase("idle");
  }, []);

  const openSong = useCallback((slug: string) => {
    setRecent(prev=>{const n=[slug,...prev.filter(x=>x!==slug)].slice(0,10);localStorage.setItem("gk-recent",JSON.stringify(n));return n;});
    setPlayerOpen(false);
    window.location.hash = `#/song/${slug}`;
  }, []);

  const openPost = useCallback((slug: string) => {
    window.location.hash = `#/post/${slug}`;
  }, []);

  const openArtist = useCallback((name: string) => {
    window.location.hash = `#/artist/${encodeURIComponent(name)}`;
  }, []);

  const goHome = useCallback(() => {
    window.location.hash = "#top";
  }, []);

  const goBlog = useCallback(() => {
    window.location.hash = "#/blog";
  }, []);

  const goArtists = useCallback(() => {
    /* the artists index lives inside the blog now */
    window.location.hash = "#/blog";
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      if (el.closest("input,textarea,select,[contenteditable]")) return;
      if (e.key === "?") { e.preventDefault(); setKeysOpen(v => !v); }
      else if (e.key === "Escape") { setKeysOpen(false); setPlayerOpen(false); }
      else if (e.key === "/") { e.preventDefault(); window.location.hash = "#/search"; }
      else if (e.key.toLowerCase() === "t") toggleTheme();
      else if (e.key.toLowerCase() === "h") window.location.hash = "#top";
      else if (e.key.toLowerCase() === "l") window.location.hash = "#/library";
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggleTheme]);

  const featured = getSong(FEATURED_SLUG);
  const filtered = genre === "همه" ? SONGS : SONGS.filter((s) => s.genre === genre);

  const nowSong = (view?.startsWith("song:") ? getSong(view.slice(5)) : featured) ?? SONGS[0];
  return (
    <div className="min-h-screen gk-shell text-foreground lg:p-2 lg:pb-24 pb-36">
     <div className="flex gap-2 items-start">
      {/* ── Spotify-like sidebar (desktop) ── */}
      <aside className="hidden lg:flex w-72 shrink-0 sticky top-2 h-[calc(100vh-7rem)] flex-col gap-2">
        <div className="rounded-2xl gk-surface p-4">
          <a href="#top" className="flex items-center gap-2.5 px-2 py-1">
            <img src="emblem.png" alt="لوگوی گیتار کینگ" className="w-9 h-auto" />
            <span className="font-display font-bold text-lg">Guitar King</span>
          </a>
          <nav className="mt-4 space-y-1 text-[15px]">
            <a className="gk-navitem" href="#top"><HomeIcon className="w-6 h-6" />خانه</a>
            <a className="gk-navitem" href="#/search"><Search className="w-6 h-6" />جستجو</a>
            <a className="gk-navitem" href="#/library"><Library className="w-6 h-6" />کتابخانه‌ی آکوردها</a>
          </nav>
        </div>
        <div className="rounded-2xl gk-surface p-4 flex-1 min-h-0 flex flex-col">
          <div className="flex items-center justify-between px-2">
            <p className="font-bold text-muted-foreground flex items-center gap-2"><Library className="w-5 h-5" />کتابخانه‌ی تو</p>
            <a href="#bot" aria-label="آپلود آهنگ" className="text-muted-foreground hover:text-foreground"><Plus className="w-5 h-5" /></a>
          </div>
          <a href="#/library" onClick={()=>setLibFilter("پسندیده‌ها")} className="mt-3 flex items-center gap-3 rounded-lg p-2 hover:bg-foreground/[0.06]">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-primary to-[oklch(0.35_0.15_320)]"><Heart className="h-6 w-6 fill-white text-white"/></span>
            <span><span className="block font-bold">پسندیده‌ها</span><span className="block text-xs text-muted-foreground">{likes.length} آکورد</span></span>
          </a>
          <div className="mt-1 overflow-y-auto gk-scroll space-y-1 pe-1">
            {SONGS.map((song) => (
              <button key={song.slug} type="button" onClick={() => openSong(song.slug)} className="w-full flex items-center gap-3 rounded-lg p-2 text-start hover:bg-foreground/[0.06] transition-colors">
                <Poster song={song} className="w-12 h-12 rounded-md object-cover shrink-0" />
                <span className="min-w-0">
                  <span className="block font-bold truncate">{song.title}</span>
                  <span className="block text-xs text-muted-foreground truncate">{song.artist} · <span className="chord-latin">{song.key}</span></span>
                </span>
              </button>
            ))}
          </div>
          <a href="#bot" className="mt-3"><Button className="gk-btn gk-btn-red w-full gap-1.5"><Music2 className="w-4 h-4" />آپلود آهنگ</Button></a>
        </div>
      </aside>
      <div className="flex-1 min-w-0 gk-panel overflow-hidden">
      {/* ── header (mobile / app bar) ── */}
      <header className="sticky top-0 z-40 gk-surface-blur backdrop-blur-md lg:rounded-t-2xl">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5 shrink-0">
            { }
            <img src="emblem.png" alt="لوگوی گیتار کینگ" className="w-8 h-auto" />
            <span className="font-display font-bold text-lg tracking-wide">
              Guitar King
            </span>
          </a>
          <a href="#/search" className="hidden md:flex flex-1 max-w-md items-center gap-2 rounded-full bg-foreground/[0.07] px-4 py-2.5 text-sm text-muted-foreground ring-1 ring-foreground/10 transition hover:bg-foreground/[0.11] hover:text-foreground"><Search className="h-5 w-5"/>دنبال چه آکوردی می‌گردی؟</a>
          <nav className="hidden xl:flex items-center gap-6 text-sm font-medium">
            <NavLink href="#top">خانه</NavLink>
            <NavLink href="#featured">آکورد ویژه</NavLink>
            <NavLink href="#archive">آکوردها</NavLink>
            <NavLink href="#/blog">وبلاگ</NavLink>
            <NavLink href="#bot">گیتارکینگ</NavLink>
          </nav>
          <button type="button" onClick={toggleTheme} aria-label={theme==="dark"?"حالت روشن":"حالت تاریک"} title={theme==="dark"?"حالت روشن":"حالت تاریک"} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full ring-1 ring-foreground/15 transition hover:text-primary hover:ring-primary/50">{theme==="dark"?<Sun className="h-5 w-5"/>:<Moon className="h-5 w-5"/>}</button>
          <a href="#bot" className="shrink-0">
            <Button size="sm" className="gk-btn gk-btn-red gap-1.5">
              <Music2 className="w-4 h-4" aria-hidden />
              آپلود آهنگ
            </Button>
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* ── analyzer states (replace page content) ── */}
        {(phase === "uploading" || phase === "analyzing") && (
          <div className="py-14">
            <AnalyzingView
              fileName={fileName}
              uploadPct={uploadPct}
              phase={phase}
              onCancel={cancel}
            />
          </div>
        )}

        {phase === "done" && result && (
          <div className="py-10">
            <ResultsView
              result={result}
              audioUrl={audioUrl}
              fileName={fileName}
              onReset={reset}
            />
          </div>
        )}

        {phase === "error" && (
          <div className="w-full max-w-xl mx-auto py-14 px-4">
            <div className="rounded-2xl border border-destructive/40 bg-card p-8 text-center">
              <div className="mx-auto w-14 h-14 rounded-full bg-destructive/15 flex items-center justify-center mb-4">
                <TriangleAlert className="w-7 h-7 text-destructive" aria-hidden />
              </div>
              <h2 className="text-lg font-extrabold mb-2">تحلیل ناموفق بود</h2>
              <p className="text-sm text-muted-foreground mb-6 leading-7">{error}</p>
              <div className="flex justify-center gap-2">
                {file && (
                  <Button onClick={() => startUpload(file)}>تلاش دوباره</Button>
                )}
                <Button variant="outline" onClick={reset}>
                  انتخاب فایل دیگر
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* ── song article view ── */}
        {phase === "idle" && view?.startsWith("song:") && (() => {
          const song = getSong(view.slice(5));
          return song ? (<div className="gk-view">
            <SongSheet
              song={song}
              onBack={() => {
                window.location.hash = "#archive";
              }}
              onPlayDemo={loadDemo}
            />
            <section className="mx-auto max-w-6xl px-4 pb-14">
              <div className="flex items-center justify-between"><h3 className="flex items-center gap-2 text-xl font-black"><ListMusic className="h-6 w-6 text-primary"/>بعدی در صف</h3>
              <button onClick={()=>toggleLike(song.slug)} className={cn("flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ring-1 ring-foreground/15",likes.includes(song.slug)?"text-primary":"text-muted-foreground")}><Heart className={cn("h-5 w-5",likes.includes(song.slug)&&"fill-primary")}/>{likes.includes(song.slug)?"پسندیدی":"بپسند"}</button></div>
              <div className="mt-4 space-y-1">{SONGS.filter(x=>x.slug!==song.slug).map(x=><SongRow key={x.slug} song={x} liked={likes.includes(x.slug)} onLike={()=>toggleLike(x.slug)} onOpen={()=>openSong(x.slug)}/>)}</div>
            </section></div>
          ) : null;
        })()}


        {phase === "idle" && view === "/search" && (
          <section className="gk-view mx-auto max-w-6xl px-4 py-8">
            <h2 className="font-fantasy text-4xl">جستجو</h2>
            <label className="mt-5 flex items-center gap-3 rounded-full bg-foreground/[0.08] px-5 py-3.5 ring-1 ring-foreground/10 focus-within:ring-2 focus-within:ring-primary">
              <Search className="h-6 w-6 shrink-0"/><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="آهنگ، خواننده یا کلید… مثلا Em" className="w-full bg-transparent text-lg outline-none placeholder:text-muted-foreground"/>
            </label>
            <div className="mt-4 flex flex-wrap gap-2">{["همه","پاپ","فولک","راک"].map(g=><button key={g} onClick={()=>setGenre(g as typeof genre)} className={cn("gk-chip",genre===g&&"gk-chip-on")}>{g}</button>)}</div>
            {(()=>{const q=query.trim();const list=SONGS.filter(x=>(genre==="همه"||x.genre===genre)&&(!q||x.title.includes(q)||x.artist.includes(q)||x.key.toLowerCase().includes(q.toLowerCase())));return list.length?<div className="mt-7 space-y-1">{list.map(song=><SongRow key={song.slug} song={song} liked={likes.includes(song.slug)} onLike={()=>toggleLike(song.slug)} onOpen={()=>openSong(song.slug)}/>)}</div>:<p className="py-16 text-center text-muted-foreground">چیزی پیدا نشد؛ یه اسم دیگه امتحان کن.</p>;})()}
          </section>
        )}
        {phase === "idle" && view === "/library" && (
          <section className="gk-view mx-auto max-w-6xl px-4 py-8">
            <div className="flex items-end gap-5"><span className="flex h-28 w-28 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[oklch(0.35_0.15_320)] shadow-2xl shadow-primary/30"><Library className="h-14 w-14"/></span><div><p className="text-xs font-bold">کتابخانه‌ی تو</p><h2 className="font-fantasy text-5xl">آکوردهای من</h2><p className="text-sm text-muted-foreground">{SONGS.length} آکورد · {likes.length} پسندیده</p></div></div>
            <div className="mt-7 flex gap-2 overflow-x-auto gk-shelf pb-1">{["همه","پسندیده‌ها","اخیرا دیده‌شده","پاپ","فولک","راک"].map(f=><button key={f} onClick={()=>setLibFilter(f)} className={cn("gk-chip shrink-0",libFilter===f&&"gk-chip-on")}>{f}</button>)}</div>
            {(()=>{const list=libFilter==="پسندیده‌ها"?SONGS.filter(x=>likes.includes(x.slug)):libFilter==="اخیرا دیده‌شده"?recent.map(getSong).filter(Boolean) as SongEntry[]:libFilter==="همه"?SONGS:SONGS.filter(x=>x.genre===libFilter);return list.length?<div className="mt-5 space-y-1">{list.map(song=><SongRow key={song.slug} song={song} liked={likes.includes(song.slug)} onLike={()=>toggleLike(song.slug)} onOpen={()=>openSong(song.slug)}/>)}</div>:<p className="py-16 text-center text-muted-foreground">اینجا هنوز خالیه؛ روی قلب یه آکورد بزن تا بیاد اینجا.</p>;})()}
          </section>
        )}
        {/* ── blog views ── */}
        {phase === "idle" && view === "/blog" && (
          <BlogView onOpen={openPost} onOpenSong={openSong} onBack={goHome} />
        )}
        {phase === "idle" && view?.startsWith("post:") && (() => {
          const post = getPost(view.slice(5));
          return post ? <PostView post={post} onBack={goBlog} /> : null;
        })()}

        {/* ── artist views (opened from the blog index) ── */}
        {phase === "idle" && view?.startsWith("artist:") && (() => {
          const name = decodeURIComponent(view.slice(7));
          const group = groupByArtist(SONGS).find((g) => g.name === name);
          return group ? (
            <ArtistView group={group} onOpenSong={openSong} onBack={goArtists} />
          ) : null;
        })()}

        {/* ── home ── */}
        {phase === "idle" && !view && (
          <>
            {/* app home: greeting + quick picks + shelves */}
            <section id="top" className="gk-hero relative overflow-hidden">
              <div className="mx-auto max-w-6xl px-4 pb-8 pt-7">
                {/* main emblem over guitar strings — the old hero artwork */}
                <div className="relative mx-auto flex h-52 w-full items-center justify-center sm:h-60">
                  <div aria-hidden className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 sm:h-[480px] sm:w-[480px]"><div className="gk-rays absolute inset-0 rounded-full" /></div>
                  <div aria-hidden className="absolute left-1/2 top-1/2 w-[min(720px,92vw)] -translate-x-1/2 -translate-y-1/2">
                    <div className="flex h-16 flex-col justify-between">
                      <i className="gk-string h-px opacity-45" /><i className="gk-string h-px opacity-55" />
                      <i className="gk-string h-[1.5px] opacity-65" /><i className="gk-string h-[1.5px] opacity-75" />
                      <i className="gk-string h-0.5 opacity-85" /><i className="gk-string h-0.5" />
                    </div>
                  </div>
                  <div className="gk-float relative z-10">
                    <div aria-hidden className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full blur-2xl sm:h-52 sm:w-52" style={{background:"radial-gradient(circle, oklch(0.545 0.212 26 / 0.35), transparent 70%)"}} />
                    <div aria-hidden className="gk-spin-slow absolute left-1/2 top-1/2 h-[158px] w-[158px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[oklch(0.72_0.1_62/0.6)] sm:h-[188px] sm:w-[188px]" />
                    <img src="emblem.png" alt="نشان گیتار کینگ: تاج و گیتار" className="relative h-auto w-32 drop-shadow-[0_18px_28px_oklch(0_0_0/0.45)] sm:w-40" />
                  </div>
                </div>
                <div className="mt-1 text-center">
                  <p className="font-display text-3xl font-black tracking-wide sm:text-4xl">Guitar King</p>
                  <p className="font-fantasy text-2xl text-[var(--gold)] sm:text-3xl">گیتارکینگ برات آکورد می‌نویسه</p>
                </div>
                <div className="mt-5 flex items-center justify-between gap-3">
                  <h1 className="font-fantasy text-4xl sm:text-5xl">{new Date().getHours()<12?"صبح بخیر":new Date().getHours()<18?"ظهر بخیر":"عصر بخیر"}</h1>
                </div>
                <div className="mt-6 grid grid-cols-2 gap-2 lg:grid-cols-3">
                  {SONGS.slice(0,6).map(song=>(
                    <button key={song.slug} onClick={()=>openSong(song.slug)} className="group flex items-center gap-3 overflow-hidden rounded-md gk-quick text-start transition">
                      <Poster song={song} className="h-14 w-14 shrink-0 object-cover sm:h-16 sm:w-16"/>
                      <span className="min-w-0 flex-1"><span className="block truncate font-black">{song.title}</span><span className="block truncate gk-hero-sub text-xs text-white/65">{song.artist}</span></span>
                      <span className="gk-play me-3 hidden h-10 w-10 shrink-0 items-center justify-center rounded-full opacity-0 shadow-xl transition group-hover:opacity-100 sm:flex"><Play className="h-5 w-5 fill-white"/></span>
                    </button>))}
                </div>
              </div>
            </section>
            <Shelf title="تازه‌ترین آکوردها" songs={SONGS} likes={likes} onLike={toggleLike} onOpen={openSong} more="#/library"/>
            {recent.length>0&&<Shelf title="اخیرا دیدی" songs={recent.map(getSong).filter(Boolean) as SongEntry[]} likes={likes} onLike={toggleLike} onOpen={openSong}/>}
            {likes.length>0&&<Shelf title="پسندیده‌های تو" songs={SONGS.filter(x=>likes.includes(x.slug))} likes={likes} onLike={toggleLike} onOpen={openSong}/>}
            <Shelf title="پیشنهاد گیتارکینگ" songs={[...SONGS].reverse()} likes={likes} onLike={toggleLike} onOpen={openSong}/>
            <section className="mx-auto max-w-6xl px-4 pt-10"><h2 className="text-2xl font-black">خواننده‌ها</h2>
              <div className="gk-shelf mt-4 flex gap-5 overflow-x-auto pb-2">{groupByArtist(SONGS).map(g=>(
                <button key={g.name} onClick={()=>openArtist(g.name)} className="group w-32 shrink-0 text-center">
                  <Poster song={g.songs[0]} className="mx-auto h-32 w-32 rounded-full object-cover shadow-2xl transition group-hover:scale-[1.03]"/>
                  <span className="mt-3 block truncate font-black">{g.name}</span><span className="text-xs text-muted-foreground">خواننده · {g.songs.length} آکورد</span>
                </button>))}</div>
            </section>
            <Ornament />

            {/* featured */}
            {featured && (
              <section id="featured" className="max-w-6xl mx-auto px-4 pt-20">
                <div className="rv">
                  <div className="flex items-end justify-between gap-4 flex-wrap">
                    <div>
                      <p className="gk-overline text-[10px] text-[oklch(0.72_0.1_62)]">
                        Chord of the Week
                      </p>
                      <h2 className="font-fantasy text-4xl sm:text-5xl mt-1.5">
                        آکورد ویژه‌ی این هفته
                      </h2>
                    </div>
                  </div>
                  <div className="gk-rule mt-5" aria-hidden />
                </div>
                <FeaturedCard song={featured} onOpen={() => openSong(featured.slug)} />
              </section>
            )}

            {/* archive */}
            <section id="archive" className="max-w-6xl mx-auto px-4 pt-16">
              <div className="rv">
                <div className="flex items-end justify-between gap-4 flex-wrap">
                  <div>
                    <p className="gk-overline text-[10px] text-[oklch(0.72_0.1_62)]">
                      Latest Chords
                    </p>
                    <div className="flex items-center gap-4 flex-wrap">
                      <h2 className="font-fantasy text-4xl sm:text-5xl mt-1.5">
                        تازه‌ترین آکوردها
                      </h2>
                      <a
                        href="#/blog"
                        className="mt-2 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        دیدن همه‌ی آکوردها
                        <span aria-hidden>←</span>
                      </a>
                    </div>
                  </div>
                </div>
                <div className="gk-rule mt-5" aria-hidden />
              </div>
              <div className="flex flex-wrap gap-2 justify-center mt-6 rv">
                {GENRES.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGenre(g)}
                    aria-pressed={genre === g}
                    className={cn(
                      "rounded-full px-5 py-2 text-sm border transition-all duration-300",
                      genre === g
                        ? "bg-gradient-to-l from-[oklch(0.6_0.215_27)] to-primary text-primary-foreground border-transparent shadow-lg shadow-primary/30 -translate-y-0.5"
                        : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-primary hover:-translate-y-0.5"
                    )}
                  >
                    {g}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8 mt-9">
                {filtered.map((song, i) => (
                  <SongCard key={song.slug} song={song} delay={i*0.05} liked={likes.includes(song.slug)} onLike={()=>toggleLike(song.slug)} onOpen={()=>openSong(song.slug)}/>
                ))}
              </div>
            </section>

            {/* bot */}
            <section id="bot" className="max-w-6xl mx-auto px-4 pt-20">
              <div className="relative overflow-hidden rounded-3xl bg-primary text-primary-foreground p-7 sm:p-12 rv">
                <i aria-hidden className="absolute -right-24 -top-28 w-80 h-80 rounded-full border border-white/20 pointer-events-none" />
                <i aria-hidden className="absolute -left-16 -bottom-20 w-56 h-56 rounded-full border border-dashed border-white/25 pointer-events-none" />
                <div className="grid lg:grid-cols-2 gap-10 items-center relative">
                  <div>
                    <h2 className="font-fantasy text-3xl sm:text-4xl flex items-center gap-3">
                      <Bot className="w-8 h-8" aria-hidden />
                      آهنگ خودت را بفرست
                    </h2>
                    <p className="mt-3 leading-8 text-primary-foreground/90">
                      گیتارکینگ آهنگ تو را می‌شنود و برگه‌ی اکورد
                      کامل با کلید و تمپو تحویل می‌دهد — همه‌چیز آنلاین و در چند دقیقه.
                    </p>
                    <div className="flex flex-wrap gap-x-7 gap-y-3 mt-6 text-sm">
                      {["فایل را آپلود کن", "گیتارکینگ گوش می‌دهد", "برگه‌ی اکورد آماده"].map(
                        (s, i) => (
                          <span key={s} className="inline-flex items-center gap-2">
                            <i className="chord-latin w-6 h-6 rounded-full border border-white/70 flex items-center justify-center text-[11px] font-black">
                              {i + 1}
                            </i>
                            {s}
                          </span>
                        )
                      )}
                    </div>
                    <div className="mt-7 rounded-xl bg-white/10 border border-white/20 p-4 flex items-center gap-3 flex-wrap">
                      <span className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
                        <Music2 className="w-5 h-5" aria-hidden />
                      </span>
                      <span className="text-sm leading-6 flex-1 min-w-40">
                        نمونه‌ی آماده: امین قباد — «کو بهشتمون»
                        <span className="block text-xs text-primary-foreground/70">
                          تحلیل کامل شده توسط گیتارکینگ؛ بدون آپلود ببین و پخش کن
                        </span>
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={loadDemo}
                        className="bg-transparent text-primary-foreground border-white/60 hover:bg-white hover:text-primary rounded-full"
                      >
                        نمایش آکوردها
                      </Button>
                    </div>
                  </div>
                  <div className="bg-card text-card-foreground rounded-2xl p-4 sm:p-5 shadow-2xl shadow-black/25">
                    <UploadZone onFile={handleFile} disabled={STATIC_DEPLOY} />
                    {STATIC_DEPLOY && (
                      <p className="text-xs text-muted-foreground text-center leading-6 mt-3">
                        در نسخه‌ی استاتیک (GitHub Pages) پردازش اکوردنویس سروری در دسترس نیست؛
                        نمونه‌ی آماده را ببین یا برگه‌ی آکورد آهنگ‌ها را از آرشیو باز کن.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* roadmap */}
            <section id="roadmap" className="max-w-6xl mx-auto px-4 pt-20">
              <div className="text-center rv">
                <h2 className="font-fantasy text-3xl sm:text-4xl">نقشه‌ی راه</h2>
                <p className="text-muted-foreground mt-2 leading-7">
                  چه چیزهایی آماده است و چه چیزهایی در راه است.
                </p>
              </div>
              <div className="grid sm:grid-cols-3 gap-5 mt-8">
                {[
                  {
                    icon: CircleCheck,
                    status: "انجام شد",
                    title: "آرشیو اکورد و تغییر گام",
                    desc: "پوستر هر آهنگ، برگه‌ی اکورد کامل، دیاگرام و تغییر گام آنی.",
                    done: true,
                  },
                  {
                    icon: Bot,
                    status: "در جریان",
                    title: "اکوردنویس آنلاین گیتارکینگ",
                    desc: "آپلود آهنگ و دریافت برگه‌ی اکورد؛ با پخش و هایلایت همزمان.",
                    done: false,
                  },
                  {
                    icon: Clock3,
                    status: "به‌زودی",
                    title: "حالت تمرین و اپ موبایل",
                    desc: "اسکرول خودکار، مترونوم و نسخه‌ی موبایل برای روی صحنه.",
                    done: false,
                  },
                ].map((r) => (
                  <div key={r.title} className="rounded-2xl border border-border/70 bg-card p-6 rv transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-foreground/10 hover:border-primary/30">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold",
                        r.done
                          ? "bg-primary text-primary-foreground shadow-md shadow-primary/30"
                          : "border border-dashed text-muted-foreground"
                      )}
                    >
                      <r.icon className="w-3.5 h-3.5" aria-hidden />
                      {r.status}
                    </span>
                    <h3 className="font-extrabold mt-3">{r.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1.5 leading-7">
                      {r.desc}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* about */}
            <section id="about" className="max-w-3xl mx-auto px-4 pt-20 text-center rv">
              <h2 className="font-fantasy text-3xl sm:text-4xl">درباره‌ی گیتار کینگ</h2>
              <p className="text-muted-foreground mt-4 leading-8">
                ما برای گیتاریست‌ها اکورد می‌نویسیم. هر آهنگی که منتشر شود، اکوردش را
                با گوشِ گیتارکینگ و چشمِ تحریریه اینجا پیدا می‌کنی؛ و اگر آهنگ خودت را داری،
                گیتارکینگ برایت می‌نویسد. ساده، سریع و همیشه رایگان.
              </p>
            </section>

            {/* footer */}
            <footer className="mt-20 border-t bg-secondary/50">
              <div className="max-w-6xl mx-auto px-4 py-10 grid sm:grid-cols-3 gap-8 text-sm">
                <div>
                  <span className="flex items-center gap-2.5">
                    { }
                    <img src="emblem.png" alt="" className="w-7 h-auto" aria-hidden />
                    <b className="font-display text-base tracking-wide">Guitar King</b>
                  </span>
                  <p className="text-muted-foreground mt-3 leading-7">
                    مرجع اکورد آهنگ‌ها و اکوردنویس آنلاین برای جامعه‌ی گیتاریست‌های ایرانی.
                  </p>
                </div>
                <div>
                  <p className="font-bold mb-2.5">بخش‌ها</p>
                  <ul className="space-y-1.5 text-muted-foreground">
                    <li><a href="#archive" className="hover:text-primary transition-colors">آرشیو اکوردها</a></li>
                    <li><a href="#featured" className="hover:text-primary transition-colors">اکورد ویژه</a></li>
                    <li><a href="#/blog" className="hover:text-primary transition-colors">وبلاگ و فهرست خواننده‌ها</a></li>
                    <li><a href="#bot" className="hover:text-primary transition-colors">گیتارکینگ</a></li>
                    <li><a href="#about" className="hover:text-primary transition-colors">درباره‌ی ما</a></li>
                  </ul>
                </div>
                <div>
                  <p className="font-bold mb-2.5">سبک‌ها</p>
                  <ul className="space-y-1.5 text-muted-foreground">
                    {["پاپ", "فولک", "راک"].map((g) => (
                      <li key={g}>
                        <a
                          href="#archive"
                          onClick={() => setGenre(g as (typeof GENRES)[number])}
                          className="hover:text-primary transition-colors"
                        >
                          اکوردهای {g}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div
                aria-hidden
                className="font-display font-black text-center text-[15vw] leading-[0.9] select-none text-transparent overflow-hidden [-webkit-text-stroke:1.2px_oklch(0.72_0.1_62/0.35)]"
              >
                Guitar King
              </div>
              <div className="border-t">
                <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
                  <p className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-primary" aria-hidden />
                    حقوق آهنگ‌ها و پوسترها متعلق به صاحبان آن‌هاست.
                  </p>
                  <p className="flex items-center gap-3">
                    <a
                      href="https://guitarking.ir"
                      className="font-bold text-foreground/80 hover:text-primary transition-colors chord-latin"
                      dir="ltr"
                    >
                      guitarking.ir
                    </a>
                    <i className="w-1 h-1 bg-muted-foreground rotate-45 inline-block" aria-hidden />
                    <a
                      href="https://github.com/pvwvuow/guitarking"
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-foreground transition-colors chord-latin"
                    >
                      github.com/pvwvuow/guitarking
                    </a>
                  </p>
                </div>
              </div>
            </footer>
          </>
        )}
      </main>
      </div>
     </div>
      {/* ── bottom player bar ── */}
      {nowSong && (
        <div className="fixed inset-x-0 bottom-16 lg:bottom-0 z-50 px-2 lg:px-0">
          <div className="mx-auto flex h-[68px] lg:h-20 max-w-none items-center gap-3 rounded-xl lg:rounded-none gk-playerbar px-3 shadow-2xl shadow-black/60 backdrop-blur">
            <button onClick={()=>setPlayerOpen(true)} aria-label="باز کردن پلیر" className="shrink-0"><Poster song={nowSong} className="h-12 w-12 lg:h-14 lg:w-14 rounded-md object-cover" /></button>
            <button onClick={()=>setPlayerOpen(true)} className="min-w-0 flex-1 text-start lg:w-56 lg:flex-none">
              <p className="truncate font-bold leading-6">{nowSong.title}</p><p className="truncate text-xs text-muted-foreground">{nowSong.artist}</p>
            </button>
            <button onClick={()=>toggleLike(nowSong.slug)} aria-label="پسندیدن" className="shrink-0 p-1"><Heart className={cn("h-6 w-6",likes.includes(nowSong.slug)?"fill-primary text-primary":"text-muted-foreground")}/></button>
            <span className="gk-eq on mx-1 hidden sm:inline-flex" aria-hidden><i/><i/><i/><i/></span>
            <div className="hidden md:flex flex-1 items-center justify-center gap-5 px-6">
              <button type="button" aria-label="آهنگ قبلی" onClick={()=>{const i=SONGS.findIndex(x=>x.slug===nowSong.slug);openSong(SONGS[(i-1+SONGS.length)%SONGS.length].slug);}} className="text-muted-foreground transition hover:text-foreground"><SkipForward className="h-5 w-5 fill-current" /></button>
              <button type="button" onClick={() => openSong(nowSong.slug)} aria-label="پخش و دیدن برگه" title="Space" className="gk-play flex h-10 w-10 items-center justify-center rounded-full"><Play className="h-5 w-5 fill-white" /></button>
              <button type="button" aria-label="آهنگ بعدی" onClick={()=>{const i=SONGS.findIndex(x=>x.slug===nowSong.slug);openSong(SONGS[(i+1)%SONGS.length].slug);}} className="text-muted-foreground transition hover:text-foreground"><SkipBack className="h-5 w-5 fill-current" /></button>
            </div>
            <button type="button" onClick={() => setKeysOpen(true)} aria-label="کلیدهای میانبر" title="کلیدهای میانبر (?)" className="gk-kbd hidden lg:inline-flex">?</button>
            <span className="chord-latin hidden sm:block rounded-md bg-foreground/10 px-2.5 py-1 text-sm font-black text-primary">{nowSong.key}</span>
            <button type="button" onClick={() => openSong(nowSong.slug)} aria-label="پخش و دیدن برگه" className="gk-play flex h-11 w-11 shrink-0 items-center justify-center rounded-full md:hidden"><Play className="h-5 w-5 fill-white" /></button>
          </div>
        </div>
      )}

      {playerOpen&&nowSong&&(
        <div className="gk-view fixed inset-0 z-[60] overflow-y-auto bg-gradient-to-b from-[oklch(0.35_0.13_27)] to-black px-5 text-white [&_.text-muted-foreground]:text-white/60 pb-24 pt-5">
          <div className="mx-auto max-w-lg">
            <div className="flex items-center justify-between"><button onClick={()=>setPlayerOpen(false)} aria-label="بستن پلیر"><ChevronDown className="h-8 w-8"/></button><p className="text-xs font-black">در حال پخش از کتابخانه‌ی تو</p><span className="w-8"/></div>
            <Poster song={nowSong} className="mt-8 aspect-square w-full rounded-xl object-cover shadow-2xl shadow-black/70"/>
            <div className="mt-7 flex items-center justify-between gap-3"><div className="min-w-0"><h2 className="truncate text-3xl font-black">{nowSong.title}</h2><p className="truncate text-lg text-muted-foreground">{nowSong.artist} · کلید <b className="chord-latin text-primary">{nowSong.key}</b></p></div>
            <button onClick={()=>toggleLike(nowSong.slug)} aria-label="پسندیدن"><Heart className={cn("h-8 w-8",likes.includes(nowSong.slug)?"fill-primary text-primary":"text-muted-foreground")}/></button></div>
            <div className="mt-6 h-1 overflow-hidden rounded-full bg-white/25"><div className="h-full w-1/3 bg-white"/></div>
            <div className="mt-6 flex items-center justify-center gap-8">
              <button aria-label="قبلی" onClick={()=>{const i=SONGS.findIndex(x=>x.slug===nowSong.slug);openSong(SONGS[(i-1+SONGS.length)%SONGS.length].slug);}}><SkipForward className="h-9 w-9 fill-white"/></button>
              <button aria-label="دیدن برگه" onClick={()=>openSong(nowSong.slug)} className="gk-play flex h-16 w-16 items-center justify-center rounded-full shadow-2xl"><Play className="h-8 w-8 fill-white"/></button>
              <button aria-label="بعدی" onClick={()=>{const i=SONGS.findIndex(x=>x.slug===nowSong.slug);openSong(SONGS[(i+1)%SONGS.length].slug);}}><SkipBack className="h-9 w-9 fill-white"/></button>
            </div>
            <h3 className="mt-9 flex items-center gap-2 font-black"><ListMusic className="h-5 w-5 text-primary"/>صف بعدی</h3>
            <div className="mt-3 space-y-1">{SONGS.filter(x=>x.slug!==nowSong.slug).map(x=><SongRow key={x.slug} song={x} liked={likes.includes(x.slug)} onLike={()=>toggleLike(x.slug)} onOpen={()=>openSong(x.slug)}/>)}</div>
          </div>
        </div>)}
      {keysOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm" onClick={() => setKeysOpen(false)}>
          <div className="w-full max-w-sm rounded-2xl bg-card p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
            <h3 className="font-black text-lg">کلیدهای میانبر</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[["Space","پخش / توقف"],["← →","۵ ثانیه عقب / جلو"],["↑ ↓","صدا"],["M","بی‌صدا"],["+ −","تغییر گام"],["0","گام اصلی"],["/","جستجو"],["H","خانه"],["L","کتابخانه"],["T","تم روشن / تاریک"],["?","همین راهنما"],["Esc","بستن"]].map(([k,v]) => (
                <li key={k} className="flex items-center justify-between"><span>{v}</span><span className="gk-kbd">{k}</span></li>
              ))}
            </ul>
          </div>
        </div>
      )}
      {/* ── mobile bottom nav (app feel) ── */}
      <nav className="fixed inset-x-0 bottom-0 z-50 grid h-16 grid-cols-4 gk-playerbar backdrop-blur lg:hidden" aria-label="ناوبری اصلی">
        {[{href:"#top",label:"خانه",Icon:HomeIcon},{href:"#/search",label:"جستجو",Icon:Search},{href:"#/library",label:"کتابخانه",Icon:Library},{href:"#bot",label:"آپلود",Icon:Plus}].map(({href,label,Icon})=>(
          <a key={label} href={href} className={cn("flex flex-col items-center justify-center gap-0.5 text-[11px] font-bold",((href==="#/search"&&view==="/search")||(href==="#/library"&&view==="/library")||(href==="#top"&&!view))?"text-foreground":"text-muted-foreground")}>
            <Icon className="h-6 w-6" />{label}
          </a>
        ))}
      </nav>
    </div>
  );
}

/* ── small components ─────────────────────────────────────────────────── */


function SongRow({song,liked,onLike,onOpen}:{song:SongEntry;liked:boolean;onLike:()=>void;onOpen:()=>void}){
  return <div className="group flex items-center gap-3 rounded-lg p-2 transition hover:bg-foreground/[0.07]">
    <button onClick={onOpen} className="relative shrink-0"><Poster song={song} className="h-12 w-12 rounded object-cover"/><span className="absolute inset-0 hidden items-center justify-center bg-black/50 group-hover:flex"><Play className="h-5 w-5 fill-white"/></span></button>
    <button onClick={onOpen} className="min-w-0 flex-1 text-start"><span className="block truncate font-bold">{song.title}</span><span className="block truncate text-sm text-muted-foreground">{song.artist}</span></button>
    <span className="chord-latin hidden rounded bg-foreground/10 px-2 py-0.5 text-xs font-black text-primary sm:block">{song.key}</span>
    <span className="hidden text-sm text-muted-foreground md:block">{song.genre}</span>
    <button onClick={onLike} aria-label="پسندیدن" className="p-2"><Heart className={cn("h-5 w-5",liked?"fill-primary text-primary":"text-muted-foreground opacity-0 group-hover:opacity-100")}/></button>
  </div>;
}
function Shelf({title,songs,likes,onLike,onOpen,more}:{title:string;songs:SongEntry[];likes:string[];onLike:(s:string)=>void;onOpen:(s:string)=>void;more?:string}){
  if(!songs.length)return null;
  return <section className="mx-auto max-w-6xl px-4 pt-9"><div className="flex items-end justify-between"><h2 className="text-2xl font-black hover:underline">{title}</h2>{more&&<a href={more} className="text-sm font-bold text-muted-foreground hover:underline">دیدن همه</a>}</div>
  <div className="gk-shelf -mx-4 mt-3 flex snap-x gap-2 overflow-x-auto px-4 pb-2">{songs.map(song=>(
    <div key={song.slug} className="w-40 shrink-0 snap-start sm:w-44"><SongCard song={song} delay={0} liked={likes.includes(song.slug)} onLike={()=>onLike(song.slug)} onOpen={()=>onOpen(song.slug)}/></div>))}</div></section>;
}
function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="relative hover:text-primary transition-colors after:absolute after:-bottom-2 after:right-1/2 after:translate-x-1/2 after:w-1.5 after:h-1.5 after:bg-primary after:rotate-45 after:scale-0 hover:after:scale-100 after:transition-transform"
    >
      {children}
    </a>
  );
}

function Poster({ song, className }: { song: SongEntry; className?: string }) {
  const [err, setErr] = useState(false);
  if (err) {
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-gradient-to-br from-primary to-[oklch(0.32_0.13_25)]",
          className
        )}
        role="img"
        aria-label={`پوستر ${song.title}`}
      >
        <span className="font-fantasy text-5xl text-white/95">{song.title.slice(0, 1)}</span>
      </div>
    );
  }
  return (
     
    <img
      src={song.poster}
      alt={`پوستر ${song.title} — ${song.artist}`}
      loading="lazy"
      onError={() => setErr(true)}
      className={className}
    />
  );
}

function FeaturedCard({ song, onOpen }: { song: SongEntry; onOpen: () => void }) {
  const [semi, setSemi] = useState(0);
  const t = (c: string) => transposeChord(c, semi);
  const key = t(song.key);
  const previewLines = song.sections[1]?.lines ?? song.sections[0].lines;

  return (
    <div className="relative mt-9 rv">
      {/* the card */}
      <div className="relative rounded-3xl border border-border/70 bg-card overflow-hidden">
        <div className="grid md:grid-cols-[300px_1fr] gap-8 lg:gap-12 p-6 sm:p-9 items-center">
          {/* square poster + floating badge */}
          <div className="relative mx-auto w-60 md:w-full max-w-[300px]">
            {/* fantasy red glow fading out under the poster */}
            <div
              aria-hidden
              className="absolute -inset-x-6 -bottom-10 top-1/3 rounded-full pointer-events-none blur-2xl"
              style={{
                background:
                  "radial-gradient(60% 60% at 50% 65%, oklch(0.545 0.212 26 / 0.38), oklch(0.545 0.212 26 / 0.14) 55%, transparent 78%)",
              }}
            />
            <div className="relative rounded-2xl overflow-hidden ring-1 ring-foreground/10 transition-transform duration-500 hover:scale-[1.02]">
              <Poster song={song} className="w-full aspect-square object-cover block" />
            </div>
            <span className="absolute -top-3 -end-3 inline-flex items-center gap-1.5 rounded-full bg-primary text-primary-foreground text-[11px] font-bold px-3.5 py-1.5 shadow-lg shadow-primary/40">
              <Sparkles className="w-3.5 h-3.5" aria-hidden />
              ویژه
            </span>
          </div>

          <div>
            <p className="gk-overline text-[10px] text-primary">Chord of the Week</p>
            <h3 className="font-fantasy text-3xl sm:text-[40px] leading-[1.9] mt-1">
              {song.title}
            </h3>

            {/* meta chips */}
            <div className="flex flex-wrap items-center gap-2 mt-3 text-xs">
              <span className="rounded-full bg-primary/10 text-primary font-bold px-3 py-1.5">
                {song.artist}
              </span>
              <span className="rounded-full border border-border bg-card px-3 py-1.5 text-muted-foreground">
                کلید <b className="chord-latin text-primary">{key}</b>
              </span>
              {song.tempo && (
                <span className="rounded-full border border-border bg-card px-3 py-1.5 text-muted-foreground">
                  تمپو <b className="chord-latin">{song.tempo}</b>
                </span>
              )}
              <span className="rounded-full border border-border bg-card px-3 py-1.5 text-muted-foreground">
                {song.source === "bot" ? "شنیده‌ی گیتارکینگ" : "برگه‌ی تحریریه"}
              </span>
            </div>

            {/* live chord preview */}
            <div className="mt-5 space-y-3" dir="rtl">
              {previewLines.map((line, li) => (
                <div key={li} className="flex flex-wrap gap-x-7 gap-y-2">
                  {line.map((seg, si) => (
                    <span key={si} className="inline-flex flex-col">
                      <b className="chord-latin text-base font-black text-primary leading-5">
                        {t(seg.chord)}
                      </b>
                      <span className="text-sm text-foreground/85 leading-6">{seg.text}</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>

            {/* controls */}
            <div className="flex flex-wrap items-center gap-3 mt-6 pt-5 border-t border-border/70">
              <div
                className="flex items-center gap-1 rounded-full border border-border bg-background p-1 shadow-sm"
                dir="ltr"
              >
                <Button
                  size="icon"
                  variant="ghost"
                  className="w-8 h-8 rounded-full hover:bg-primary/10 hover:text-primary"
                  aria-label="گام پایین"
                  onClick={() => setSemi((s) => Math.max(s - 1, -6))}
                >
                  −
                </Button>
                <span className="chord-latin font-black text-primary w-14 text-center">{key}</span>
                <Button
                  size="icon"
                  variant="ghost"
                  className="w-8 h-8 rounded-full hover:bg-primary/10 hover:text-primary"
                  aria-label="گام بالا"
                  onClick={() => setSemi((s) => Math.min(s + 1, 6))}
                >
                  +
                </Button>
              </div>
              {semi !== 0 && (
                <button
                  type="button"
                  onClick={() => setSemi(0)}
                  className="text-xs text-muted-foreground hover:text-primary transition-colors"
                >
                  بازگشت به گام اصلی
                </button>
              )}
              <Button size="sm" className="gk-btn gk-btn-red ms-auto px-6" onClick={onOpen}>
                دیدن برگه‌ی کامل
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* faint sparkles around the card */}
      <Sparkles
        aria-hidden
        className="absolute -top-5 start-10 w-4 h-4 text-[oklch(0.72_0.1_62)] opacity-70"
      />
      <Sparkles
        aria-hidden
        className="absolute -bottom-4 end-14 w-3 h-3 text-primary opacity-60"
      />
    </div>
  );
}
