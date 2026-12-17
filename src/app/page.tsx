"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Bot,
  Loader2,
  Music2,
  Home as HomeIcon,
  Library,
  Play,
  Plus,
  Search,
  Heart,
  ListMusic,
  Sparkles,
  UserRound,
  Sun,
  Moon,
  TriangleAlert,
  X,
} from "lucide-react";
import type { AnalysisResult } from "@/lib/types";
import dynamic from "next/dynamic";
import { ViewSkeleton } from "@/components/gk/skeleton";
const UploadZone = dynamic(() => import("@/components/gk/upload-zone").then(m => m.UploadZone), { ssr: false, loading: () => <ViewSkeleton /> });
const AnalyzingView = dynamic(() => import("@/components/gk/analyzing-view").then(m => m.AnalyzingView), { ssr: false, loading: () => <ViewSkeleton /> });
const ResultsView = dynamic(() => import("@/components/gk/results-view").then(m => m.ResultsView), { ssr: false, loading: () => <ViewSkeleton /> });
const SongSheet = dynamic(() => import("@/components/gk/song-sheet").then(m => m.SongSheet), { ssr: false, loading: () => <ViewSkeleton /> });
import { SongCard } from "@/components/gk/song-card";
import { Ornament } from "@/components/gk/ornament";
const BlogView = dynamic(() => import("@/components/gk/blog-view").then(m => m.BlogView), { ssr: false, loading: () => <ViewSkeleton /> });
const PostView = dynamic(() => import("@/components/gk/blog-view").then(m => m.PostView), { ssr: false, loading: () => <ViewSkeleton /> });
const ArtistView = dynamic(() => import("@/components/gk/artists-view").then(m => m.ArtistView), { ssr: false, loading: () => <ViewSkeleton /> });
const LibraryView = dynamic(() => import("@/components/gk/library-view").then(m => m.LibraryView), { ssr: false, loading: () => <ViewSkeleton /> });
const AccountView = dynamic(() => import("@/components/gk/account-view").then(m => m.AccountView), { ssr: false, loading: () => <ViewSkeleton /> });
import { LibrarySidebar } from "@/components/gk/library-sidebar";
import { artistProfile, songPoster } from "@/lib/artists";
import {
  loadFolders, saveFolders, loadFollowedArtists, saveFollowedArtists, newFolderId, setGkDrag,
  type GkFolder,
} from "@/lib/library";
import { groupByArtist } from "@/components/gk/artists-view";
import { getPost } from "@/lib/posts";
import { Button } from "@/components/ui/button";
import { SONGS, FEATURED_SLUG, EN_NAMES, getSong, type SongEntry } from "@/lib/songs";
import { homeEn, homeArtistEn } from "@/lib/home-en";
import { useEnNames, setEnNames } from "@/lib/name-mode";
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
const GENRES = ["همه", ...Array.from(new Set(SONGS.map((x) => x.genre)))] as const;


/** search match: Persian/Arabic letters, ZWNJ and English names all count */
const normQ = (v: string) =>
  v.toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/[\u200c\s]+/g, "");
const matchSong = (x: SongEntry, q: string) => {
  const n = normQ(q);
  if (!n) return true;
  const en = EN_NAMES[x.slug];
  return [x.title, x.artist, x.key, en?.title ?? "", en?.artist ?? ""].some((v) =>
    normQ(v).includes(n)
  );
};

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
  const [folders, setFolders] = useState<GkFolder[]>([]);
  const [followedArtists, setFollowedArtists] = useState<string[]>([]);
  const [openFolderId, setOpenFolderId] = useState<string | null>(null);
  const [keysOpen, setKeysOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [chordsShown, setChordsShown] = useState(24);
  const [mounted, setMounted] = useState(false);
  const enNames = useEnNames();
  const [theme, setTheme] = useState<"dark"|"light">("dark");
  useEffect(()=>{const th=localStorage.getItem("gk-theme")==="light"?"light":"dark";setTheme(th);document.documentElement.classList.toggle("light",th==="light");},[]);
  const toggleTheme=useCallback(()=>{setTheme(prev=>{const n=prev==="dark"?"light":"dark";localStorage.setItem("gk-theme",n);document.documentElement.classList.toggle("light",n==="light");return n;});},[]);
  useEffect(()=>{/* sliders: wheel scrolls shelf sideways (RTL: down = next) */
    const onWheel=(e:WheelEvent)=>{const shelf=(e.target as HTMLElement).closest?.(".gk-shelf") as HTMLElement|null;
      if(!shelf||shelf.scrollWidth<=shelf.clientWidth)return;
      if(Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;
      const before=shelf.scrollLeft; shelf.scrollLeft-=e.deltaY;
      if(shelf.scrollLeft!==before)e.preventDefault();};
    document.addEventListener("wheel",onWheel,{passive:false});
    return ()=>document.removeEventListener("wheel",onWheel);},[]);
  useEffect(()=>{try{setLikes(JSON.parse(localStorage.getItem("gk-likes")||"[]"));setRecent(JSON.parse(localStorage.getItem("gk-recent")||"[]"));}catch{} setFolders(loadFolders()); setFollowedArtists(loadFollowedArtists());},[]);
  const createFolder=useCallback((name:string)=>{const f:GkFolder={id:newFolderId(),name,songs:[],createdAt:Date.now()};setFolders(prev=>{const n=[f,...prev];saveFolders(n);return n;});return f;},[]);
  const renameFolder=useCallback((id:string,name:string)=>{setFolders(prev=>{const n=prev.map(f=>f.id===id?{...f,name}:f);saveFolders(n);return n;});},[]);
  const deleteFolder=useCallback((id:string)=>{setFolders(prev=>{const n=prev.filter(f=>f.id!==id);saveFolders(n);return n;});setOpenFolderId(cur=>cur===id?null:cur);},[]);
  const toggleSongInFolder=useCallback((folderId:string,slug:string)=>{setFolders(prev=>{const n=prev.map(f=>f.id===folderId?{...f,songs:f.songs.includes(slug)?f.songs.filter(x=>x!==slug):[...f.songs,slug]}:f);saveFolders(n);return n;});},[]);
  const toggleArtist=useCallback((name:string)=>{setFollowedArtists(prev=>{const n=prev.includes(name)?prev.filter(x=>x!==name):[name,...prev];saveFollowedArtists(n);return n;});},[]);
  const toggleLike=useCallback((slug:string)=>{setLikes(prev=>{const n=prev.includes(slug)?prev.filter(x=>x!==slug):[slug,...prev];localStorage.setItem("gk-likes",JSON.stringify(n));return n;});},[]);
  const [toast,setToast]=useState("");
  const showToast=useCallback((m:string)=>{setToast(m);setTimeout(()=>setToast(""),2600);},[]);
  const dropSong=useCallback((slug:string,folderId?:string)=>{
    const song=getSong(slug); if(!song)return;
    if(folderId){ setFolders(prev=>{const n=prev.map(f=>f.id===folderId&&!f.songs.includes(slug)?{...f,songs:[...f.songs,slug]}:f);saveFolders(n);return n;});
      showToast(`«${song.title}» رفت تو پوشه ✓`); }
    else { setLikes(prev=>{if(prev.includes(slug))return prev;const n=[slug,...prev];localStorage.setItem("gk-likes",JSON.stringify(n));return n;});
      showToast(`«${song.title}» به کتابخانه‌ت اضافه شد ✓`); }
  },[showToast]);
  const dropArtist=useCallback((name:string)=>{
    setFollowedArtists(prev=>{if(prev.includes(name))return prev;const n=[name,...prev];saveFollowedArtists(n);return n;});
    showToast(`${name} به کتابخانه‌ت اضافه شد ✓`);
  },[showToast]);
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
      } else if (h === "#/account") { v = "/account";
      } else if (h === "#/chords") { v = "/chords";
      } else if (h === "#/upload") { v = "/upload";
      } else if (h === "#/blog" || h === "#/artists") {
        /* artists are indexed inside the blog now — old links land there */
        v = "/blog";
      }
      setView(v); setMounted(true);
      /* any explicit navigation is an exit from the analyzer flow —
         view links AND home anchors (#top/#archive/#bot…) alike;
         previously the results view trapped the user with no way back */
      if (v || ["#top", "#featured", "#archive", "#bot", "#about"].includes(h)) {
        xhrRef.current?.abort();
        setPhase("idle");
        setResult(null);
        setError("");
      }
      if (!v && h.startsWith("#") && h.length > 1 && !h.startsWith("#/")) {
        requestAnimationFrame(() =>
          document.getElementById(h.slice(1))?.scrollIntoView({ behavior: "smooth" })
        );
      }
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  useEffect(() => {
    if (view) window.scrollTo({ top: 0 });
    document.title = view?.startsWith("song:")
      ? `${getSong(view.slice(5))?.title ?? ""} — آکورد | Guitar King`
      : view === "/search"
        ? "جستجو | Guitar King"
        : view === "/account"
          ? "پنل کاربری | Guitar King"
        : view === "/library"
          ? "کتابخانه‌ی تو | Guitar King"
          : view === "/chords"
            ? "همه‌ی آکوردها | Guitar King"
            : view === "/upload"
              ? "آپلود آهنگ | Guitar King"
          : view === "/blog" || view?.startsWith("post:")
            ? "وبلاگ | Guitar King"
            : "Guitar King | پادشاه اکوردها";
  }, [view]);

  /* ── scroll reveal ──
     First-load bug: sections rendered after localStorage/dynamic chunks
     arrived were never observed, so .rv stayed opacity:0 until the user
     navigated away and back. Observe DOM mutations too, reveal anything
     already in view immediately, and never leave content hidden. */
  useEffect(() => {
    if (phase !== "idle") return;
    const reveal = (el: Element) => el.classList.add("on");
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".rv").forEach(reveal);
      return;
    }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); } }),
      { threshold: 0.04, rootMargin: "80px 0px" }
    );
    const scan = () => document.querySelectorAll(".rv:not(.on)").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight + 80 && r.bottom > -80) reveal(el);
      else io.observe(el);
    });
    scan();
    const mo = new MutationObserver(() => requestAnimationFrame(scan));
    mo.observe(document.body, { childList: true, subtree: true });
    const fallback = setTimeout(() => document.querySelectorAll(".rv:not(.on)").forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 1.5) reveal(el);
    }), 900);
    return () => { io.disconnect(); mo.disconnect(); clearTimeout(fallback); };
  }, [phase, view, genre, mounted, likes, recent, folders, followedArtists]);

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
      const typing = !!el.closest("input,textarea,select,[contenteditable]");
      if (e.key === "Escape") {
        if (searchOpen) { setSearchOpen(false); return; }
        if (keysOpen) { setKeysOpen(false); return; }
        if (typing) { (el as HTMLElement).blur(); return; }
        if (window.location.hash.startsWith("#/search")) window.location.hash = "#top";
        return;
      }
      if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
      const inSong = window.location.hash.startsWith("#/song/");
      if (e.key === "?") { e.preventDefault(); setKeysOpen(v => !v); }
      else if (e.key === "/") { e.preventDefault(); setSearchOpen(true); }
      else if (inSong) return; /* song page owns Space/arrows/J/L/M/+/- */
      else if (e.key.toLowerCase() === "t") toggleTheme();
      else if (e.key.toLowerCase() === "h") window.location.hash = "#top";
      else if (e.key.toLowerCase() === "l") window.location.hash = "#/library";
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggleTheme, searchOpen, keysOpen]);

  const featured = getSong(FEATURED_SLUG);
  const filtered = genre === "همه" ? SONGS : SONGS.filter((s) => s.genre === genre);

  return (
    <div className="min-h-screen gk-shell text-foreground lg:p-2 pb-20 lg:pb-2">
     <div className="flex gap-2 items-start">
      {/* ── Spotify-like sidebar (desktop) ── */}
      <aside className="hidden lg:flex w-72 shrink-0 sticky top-2 h-[calc(100vh-1rem)] flex-col gap-2">
        <div className="rounded-2xl gk-surface p-4">
          <a href="#top" className="flex items-center gap-2.5 px-2 py-1">
            <img src="emblem.png" alt="لوگوی گیتار کینگ" className="w-9 h-auto" />
            <span className="font-display font-bold text-lg">Guitar King</span>
          </a>
          <nav className="mt-4 space-y-1 text-[15px]">
            <a className="gk-navitem" href="#top"><HomeIcon className="w-6 h-6" />خانه</a>
            <a className="gk-navitem" href="#/search"><Search className="w-6 h-6" />جستجو</a>
            <a className="gk-navitem" href="#/chords"><Music2 className="w-6 h-6" />آکوردها</a>
            <a className="gk-navitem" href="#/library"><Library className="w-6 h-6" />کتابخانه‌ی تو</a>
            <a className="gk-navitem" href="#/blog"><Sparkles className="w-6 h-6" />وبلاگ</a>
            <a className="gk-navitem" href="#/upload"><Plus className="w-6 h-6" />آپلود آهنگ</a>
            <a className="gk-navitem" href="#/account"><UserRound className="w-6 h-6" />پنل کاربری</a>
          </nav>
        </div>
        <LibrarySidebar
          folders={folders}
          followedArtists={followedArtists}
          likesCount={likes.length}
          libFilter={libFilter}
          onFilter={(f)=>{setLibFilter(f);setOpenFolderId(null);}}
          onOpenFolder={(id)=>{setOpenFolderId(id);setLibFilter("همه");}}
          onOpenArtist={openArtist}
          onCreateFolder={(name)=>{createFolder(name);}}
          onRenameFolder={renameFolder}
          onDeleteFolder={deleteFolder}
          onToggleArtist={toggleArtist}
          onDropSong={dropSong}
          onDropArtist={dropArtist}
        />
        <a href="#/upload"><Button className="gk-btn gk-btn-red w-full gap-1.5"><Music2 className="w-4 h-4" />آپلود آهنگ</Button></a>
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
            <NavLink href="#/chords">آکوردها</NavLink>
            <NavLink href="#/blog">وبلاگ</NavLink>
            <NavLink href="#/upload">آپلود آهنگ</NavLink>
          </nav>
          <div className="ms-auto flex shrink-0 items-center gap-2">
            <button type="button" onClick={()=>setSearchOpen(true)} aria-label="جستجو" className="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-foreground/15 transition hover:text-primary hover:ring-primary/50 md:hidden"><Search className="h-5 w-5"/></button>
            <a href="#/account" aria-label="پنل کاربری" title="پنل کاربری" className="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-foreground/15 transition hover:text-primary hover:ring-primary/50"><UserRound className="h-5 w-5"/></a>
            <button type="button" onClick={()=>setEnNames(!enNames)} aria-pressed={enNames} aria-label={enNames?"اسم‌ها فارسی":"اسم‌ها فینگلیش"} title={enNames?"اسم‌ها فارسی":"اسم‌ها فینگلیش (EN)"} className="flex h-11 items-center gap-1 rounded-full px-3 text-xs font-black ring-1 ring-foreground/15 transition hover:text-primary hover:ring-primary/50"><span className={enNames?"opacity-40":"text-primary"}>فا</span><span className="opacity-30">/</span><span className={enNames?"text-primary":"opacity-40"}>EN</span></button>
            <button type="button" onClick={toggleTheme} aria-label={theme==="dark"?"حالت روشن":"حالت تاریک"} title={theme==="dark"?"حالت روشن":"حالت تاریک"} className="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-foreground/15 transition hover:text-primary hover:ring-primary/50">{theme==="dark"?<Sun className="h-5 w-5"/>:<Moon className="h-5 w-5"/>}</button>
          </div>
        </div>
      </header>

      <a href="#main" className="gk-skip">پرش به محتوا</a>
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {!mounted && <ViewSkeleton />}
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
              key={song.slug}
              song={song}
              liked={likes.includes(song.slug)}
              onLike={() => toggleLike(song.slug)}
              onBack={() => {
                window.location.hash = "#/chords";
              }}
              onPlayDemo={loadDemo}
            />
            <section className="mx-auto max-w-6xl px-4 pb-14">
              <div className="flex items-center justify-between"><h3 className="flex items-center gap-2 text-xl font-black"><ListMusic className="h-6 w-6 text-primary"/>بعدی در صف</h3>
              <button onClick={()=>toggleLike(song.slug)} className={cn("flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ring-1 ring-foreground/15",likes.includes(song.slug)?"text-primary":"text-muted-foreground")}><Heart className={cn("h-5 w-5",likes.includes(song.slug)&&"fill-primary")}/>{likes.includes(song.slug)?"پسندیدی":"بپسند"}</button></div>
              <div className="mt-4 space-y-1">{[...SONGS.filter(x=>x.slug!==song.slug&&x.artist===song.artist),...SONGS.filter(x=>x.slug!==song.slug&&x.artist!==song.artist)].slice(0,5).map(x=><SongRow key={x.slug} song={x} liked={likes.includes(x.slug)} onLike={()=>toggleLike(x.slug)} onOpen={()=>openSong(x.slug)} onOpenArtist={openArtist}/>)}</div><a href="#/chords" className="mt-3 inline-block text-sm font-bold text-primary hover:underline">دیدن همه‌ی آکوردها ←</a>
            </section></div>
          ) : null;
        })()}


        {phase === "idle" && view === "/search" && (
          <section className="gk-view mx-auto max-w-6xl px-4 py-8">
            <h2 className="font-fantasy text-4xl">جستجو</h2>
            <label className="mt-5 flex items-center gap-3 rounded-full bg-foreground/[0.08] px-5 py-3.5 ring-1 ring-foreground/10 focus-within:ring-2 focus-within:ring-primary">
              <Search className="h-6 w-6 shrink-0"/><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="آهنگ، خواننده یا کلید… مثلا Em" className="gk-search-input w-full bg-transparent text-lg outline-none placeholder:text-muted-foreground"/>
            </label>
            <div className="mt-4 flex flex-wrap gap-2">{GENRES.map(g=><button key={g} onClick={()=>setGenre(g as typeof genre)} className={cn("gk-chip",genre===g&&"gk-chip-on")}>{g}</button>)}</div>
            {(()=>{const q=query.trim();const list=SONGS.filter(x=>(genre==="همه"||x.genre===genre)&&matchSong(x,q));return list.length?<><div className="mt-7 space-y-1">{list.slice(0,12).map(song=><SongRow key={song.slug} song={song} liked={likes.includes(song.slug)} onLike={()=>toggleLike(song.slug)} onOpen={()=>openSong(song.slug)} onOpenArtist={openArtist}/>)}</div>{list.length>12&&<p className="mt-3 text-sm text-muted-foreground">{list.length} نتیجه — برای دیدن بقیه جستجو رو دقیق‌تر کن.</p>}</>:<p className="py-16 text-center text-muted-foreground">چیزی پیدا نشد؛ یه اسم دیگه امتحان کن.</p>;})()}
          </section>
        )}
        {phase === "idle" && view === "/account" && (
          <AccountView likes={likes.length} recent={recent.length} folders={folders.length}
            artists={followedArtists.length} folderSongs={folders.reduce((a,f)=>a+f.songs.length,0)} />
        )}
        {phase === "idle" && view === "/library" && (
          <LibraryView
            songs={SONGS}
            likes={likes}
            recent={recent}
            folders={folders}
            followedArtists={followedArtists}
            filter={libFilter}
            setFilter={setLibFilter}
            openFolderId={openFolderId}
            setOpenFolderId={setOpenFolderId}
            onToggleLike={toggleLike}
            onOpenSong={openSong}
            onOpenArtist={openArtist}
            onCreateFolder={createFolder}
            onRenameFolder={renameFolder}
            onDeleteFolder={deleteFolder}
            onToggleSongInFolder={toggleSongInFolder}
            onToggleArtist={toggleArtist}
          />
        )}
        {phase === "idle" && view === "/chords" && (
          <section className="gk-view mx-auto max-w-6xl px-4 py-8" aria-labelledby="chords-h">
            <h1 id="chords-h" className="font-fantasy text-5xl">آکوردها</h1>
            <p className="mt-1 text-muted-foreground">{SONGS.length} آکورد · تازه‌ترین‌ها و همه‌ی آرشیو</p>
            <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="فیلتر سبک">{GENRES.map(g=><button key={g} aria-pressed={genre===g} onClick={()=>setGenre(g)} className={cn("gk-chip",genre===g&&"gk-chip-on")}>{g}</button>)}</div>
            <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4">
              {filtered.slice(0,chordsShown).map((song,i)=><SongCard key={song.slug} song={song} delay={i*0.05} liked={likes.includes(song.slug)} onLike={()=>toggleLike(song.slug)} onOpen={()=>openSong(song.slug)} onOpenArtist={openArtist}/>)}
            </div>
            {filtered.length>chordsShown&&<div className="mt-8 text-center"><button onClick={()=>setChordsShown(n=>n+24)} className="gk-btn gk-btn-red">نمایش بیشتر ({filtered.length-chordsShown} تای دیگه)</button></div>}
            {filtered.length===0&&<p className="py-16 text-center text-muted-foreground">در این سبک هنوز آکوردی منتشر نشده.</p>}
            <h2 className="mt-12 font-fantasy text-4xl">خواننده‌ها</h2>
            <div className="gk-shelf mt-4 flex gap-5 overflow-x-auto pb-2">{groupByArtist(SONGS).map(g=>(
              <button key={g.name} draggable title="بکش و بنداز تو کتابخانه" onDragStart={(e)=>setGkDrag(e,{kind:"artist",name:g.name})} onClick={()=>openArtist(g.name)} className="group w-32 shrink-0 cursor-grab text-center">
                <img src={artistProfile(g.name)?.avatar ?? songPoster(g.songs[0])} alt={`آواتار ${g.name}`} loading="lazy" className="mx-auto h-32 w-32 rounded-full object-cover shadow-2xl transition group-hover:scale-[1.03]"/>
                <span className={(enNames?"font-magazine ":"")+"mt-3 block truncate text-[17px] font-extrabold"}>{enNames?homeArtistEn(g.name):g.name}</span><span className="text-xs text-muted-foreground">خواننده · {g.songs.length} آکورد</span>
              </button>))}</div>
          </section>
        )}
        {phase === "idle" && view === "/upload" && (
          <section className="gk-view mx-auto max-w-3xl px-4 py-10" aria-labelledby="upload-h">
            <p className="gk-overline text-[10px] text-primary">Chord Writer</p>
            <h1 id="upload-h" className="font-fantasy text-5xl">آپلود آهنگ</h1>
            <p className="mt-2 leading-8 text-muted-foreground">آهنگت را بفرست؛ گیتارکینگ گوش می‌دهد، کلید و تمپو را پیدا می‌کند و برگه‌ی آکورد را با زمان‌بندی می‌نویسد.</p>
            <ol className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label="مراحل">
              {["آپلود","در حال فکر کردن","تقریباً آماده‌ست","نوشتن آکوردها","برگه آماده"].map((x,i)=><li key={x} className="flex items-center gap-2"><i className="chord-latin flex h-6 w-6 items-center justify-center rounded-full border border-primary/50 text-[11px] font-black not-italic text-primary">{i+1}</i>{x}</li>)}
            </ol>
            <div className="mt-7 rounded-3xl bg-card p-4 shadow-xl ring-1 ring-foreground/10 sm:p-6">
              <UploadZone onFile={handleFile} disabled={STATIC_DEPLOY} />
              {STATIC_DEPLOY && <div className="mt-4 text-center"><p className="text-sm leading-7 text-muted-foreground">در نسخه‌ی استاتیک GitHub Pages سرور پردازش در دسترس نیست، پس آپلود واقعی اینجا انجام نمی‌شود. نمونه‌ی آماده را ببین تا همه‌ی وضعیت‌ها و برگه را تجربه کنی.</p>
              <Button onClick={loadDemo} className="gk-btn gk-btn-red mt-3">نمایش نمونه‌ی آماده</Button></div>}
            </div>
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
        {mounted && phase === "idle" && !view && (
          <>
            {/* main: featured chord leads, then continue where you left off */}
            <section id="top" className="gk-hero relative overflow-hidden">
              {/* brand: emblem over guitar strings */}
              <div className="relative mx-auto max-w-6xl px-4 pt-8 text-center sm:pt-12">
                <div aria-hidden className="pointer-events-none absolute inset-x-0 top-8 flex flex-col items-stretch gap-[7px] sm:top-12">
                  {[1,1.4,1.8,2.2,2.7,3.2].map((h,i)=>(<span key={i} className="gk-string w-full" style={{height:h}}/>))}
                </div>
                <img src="emblem.png" alt="لوگوی گیتارکینگ" className="relative mx-auto w-14 drop-shadow-[0_10px_24px_oklch(0.545_0.212_26/0.45)] sm:w-20" />
                <h1 className="font-display relative mt-3 text-[1.65rem] font-black leading-tight tracking-[0.14em] sm:text-5xl">GUITAR KING</h1>
                <p className="font-fantasy relative mt-1 text-2xl leading-[1.9] text-primary sm:text-3xl">گیتارکینگ برگشته</p>
              </div>
              {/* featured chord: compact app card, poster beside title */}
              {featured && (
              <div className="mx-auto max-w-6xl px-4 pb-2 pt-5 sm:pt-8">
                <p className="text-xs font-black opacity-70">{new Date().getHours()<12?"صبح بخیر":new Date().getHours()<18?"ظهر بخیر":"عصر بخیر"} · آکورد ویژه‌ی این هفته</p>
                <div className="mt-3 flex items-center gap-4 sm:gap-7">
                  <button draggable onDragStart={(e)=>setGkDrag(e,{kind:"song",slug:featured.slug})} title="بکش و بنداز تو کتابخانه" onClick={()=>openSong(featured.slug)} aria-label={`آکورد ${featured.title}`} className="group relative w-28 shrink-0 cursor-grab sm:w-44 md:w-52">
                    <span aria-hidden className="absolute -inset-x-4 -bottom-5 top-1/3 rounded-full blur-2xl" style={{background:"radial-gradient(60% 60% at 50% 65%, oklch(0.545 0.212 26 / 0.35), transparent 78%)"}}/>
                    <Poster song={featured} className="relative aspect-square w-full rounded-2xl object-cover ring-1 ring-foreground/10 transition group-hover:scale-[1.02] sm:rounded-[1.6rem]"/>
                  </button>
                  <div className="min-w-0 flex-1 py-1">
                    <h2 className={(enNames?"font-magazine italic ":"")+"px-1 text-right text-[1.55rem] font-black leading-tight sm:text-5xl"}>{enNames?homeEn(featured).title:featured.title}</h2>
                    <p className="mt-0.5 text-sm opacity-80 sm:text-lg"><button draggable onDragStart={(e)=>setGkDrag(e,{kind:"artist",name:featured.artist})} onClick={()=>openArtist(featured.artist)} className={(enNames?"font-magazine-artist ":"")+"text-[11px] font-bold transition hover:text-primary hover:underline sm:text-xs"}>{enNames?homeEn(featured).artist:featured.artist}</button> · کلید <b className="chord-latin text-primary">{featured.key}</b>{featured.tempo?<> · <span className="chord-latin">{featured.tempo} BPM</span></>:null}</p>
                    <div className="mt-4 flex flex-wrap gap-2 sm:mt-6 sm:gap-3">
                      <Button onClick={()=>openSong(featured.slug)} className="gk-btn gk-btn-red gap-2"><Play className="h-4 w-4 fill-white"/>باز کردن آکورد</Button>
                      <a href="#/chords"><Button variant="outline" className="gk-btn">همه‌ی آکوردها</Button></a>
                      <a href="#/upload" className="hidden sm:inline"><Button variant="ghost" className="gk-btn">آپلود آهنگ خودت</Button></a>
                    </div>
                  </div>
                </div>
              </div>)}
              {(()=>{const cont=[...recent.map(getSong),...SONGS.filter(x=>likes.includes(x.slug)),...SONGS].filter(Boolean) as SongEntry[];const uniq=[...new Map(cont.map(x=>[x.slug,x])).values()].slice(0,6);return (
              <div className="mx-auto max-w-6xl px-4 pb-8 pt-6">
                <h2 className="text-base font-black">{recent.length?"ادامه بده":"شروع کن"}</h2>
                <div className="mt-2 grid grid-cols-1 gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
                  {uniq.map(song=>(
                    <div key={song.slug} draggable title="بکش و بنداز تو کتابخانه یا پوشه" onDragStart={(e)=>setGkDrag(e,{kind:"song",slug:song.slug})}
                      className="group flex min-h-14 cursor-grab items-center gap-3 rounded-xl border-b border-foreground/[0.08] px-2 py-2 transition duration-200 hover:-translate-y-0.5 hover:bg-foreground/[0.07] hover:shadow-lg active:cursor-grabbing">
                      <button onClick={()=>openSong(song.slug)} aria-label={`آکورد ${song.title}`} className="relative shrink-0">
                        <Poster song={song} className="h-11 w-11 rounded-lg object-cover transition duration-300 group-hover:scale-105"/>
                        <span className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/55 opacity-0 transition group-hover:opacity-100"><Play className="h-5 w-5 fill-white text-white"/></span>
                      </button>
                      <span className="min-w-0 flex-1">
                        <button onClick={()=>openSong(song.slug)} className={(enNames?"font-magazine ":"")+"block max-w-full truncate text-start text-[17px] font-extrabold transition group-hover:text-primary"}>{enNames?homeEn(song).title:song.title}</button>
                        <button draggable onDragStart={(e)=>setGkDrag(e,{kind:"artist",name:song.artist})} onClick={()=>openArtist(song.artist)} className={(enNames?"font-magazine-artist ":"text-xs ")+"block max-w-full truncate text-start text-[10px] font-bold opacity-70 transition hover:text-primary hover:underline"}>{enNames?homeEn(song).artist:song.artist}</button>
                      </span>
                      <span className="chord-latin shrink-0 text-xs font-black text-primary transition group-hover:scale-110">{song.key}</span>
                    </div>))}
                </div>
              </div>);})()}
            </section>
            {recent.length>0&&<Shelf title="اخیرا دیدی" songs={recent.map(getSong).filter(Boolean) as SongEntry[]} likes={likes} onLike={toggleLike} onOpen={openSong} onOpenArtist={openArtist}/>}
            {likes.length>0&&<Shelf title="پسندیده‌های تو" songs={SONGS.filter(x=>likes.includes(x.slug))} likes={likes} onLike={toggleLike} onOpen={openSong} onOpenArtist={openArtist}/>}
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
                        href="#/chords"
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
              {filtered.length === 0 && (
                <p className="py-16 text-center text-muted-foreground">در این سبک هنوز آکوردی منتشر نشده.</p>
              )}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8 mt-9">
                {filtered.slice(0,8).map((song, i) => (
                  <SongCard key={song.slug} song={song} delay={i*0.05} liked={likes.includes(song.slug)} onLike={()=>toggleLike(song.slug)} onOpen={()=>openSong(song.slug)} onOpenArtist={openArtist}/>
                ))}
              </div>
            </section>

            <section className="mx-auto max-w-6xl px-4 pt-16"><h2 className="font-fantasy text-4xl">خواننده‌ها</h2>
              <div className="gk-shelf mt-4 flex gap-5 overflow-x-auto pb-2">{groupByArtist(SONGS).map(g=>(
                <button key={g.name} draggable title="بکش و بنداز تو کتابخانه" onDragStart={(e)=>setGkDrag(e,{kind:"artist",name:g.name})} onClick={()=>openArtist(g.name)} className="group w-32 shrink-0 cursor-grab text-center">
                  <img src={artistProfile(g.name)?.avatar ?? songPoster(g.songs[0])} alt={`آواتار ${g.name}`} loading="lazy" className="mx-auto h-32 w-32 rounded-full object-cover shadow-2xl transition group-hover:scale-[1.03]"/>
                  <span className={(enNames?"font-magazine ":"")+"mt-3 block truncate text-[17px] font-extrabold"}>{enNames?homeArtistEn(g.name):g.name}</span><span className="text-xs text-muted-foreground">خواننده · {g.songs.length} آکورد</span>
                </button>))}</div>
            </section>
            <Ornament />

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

            {/* about */}
            <section id="about" className="max-w-3xl mx-auto px-4 pt-20 text-center rv">
              <h2 className="font-fantasy text-3xl sm:text-4xl">درباره‌ی گیتار کینگ</h2>
              <p className="text-muted-foreground mt-4 leading-8">
                ما برای گیتاریست‌ها اکورد می‌نویسیم. هر آهنگی که منتشر شود، اکوردش را
                با گوشِ گیتارکینگ اینجا پیدا می‌کنی؛ و اگر آهنگ خودت را داری،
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
                    <li><a href="#/chords" className="hover:text-primary transition-colors">آرشیو اکوردها</a></li>
                    <li><a href="#featured" className="hover:text-primary transition-colors">اکورد ویژه</a></li>
                    <li><a href="#/blog" className="hover:text-primary transition-colors">وبلاگ و فهرست خواننده‌ها</a></li>
                    <li><a href="#/upload" className="hover:text-primary transition-colors">آپلود آهنگ</a></li>
                    <li><a href="#about" className="hover:text-primary transition-colors">درباره‌ی ما</a></li>
                  </ul>
                </div>
                <div>
                  <p className="font-bold mb-2.5">سبک‌ها</p>
                  <ul className="space-y-1.5 text-muted-foreground">
                    {GENRES.slice(1).map((g) => (
                      <li key={g}>
                        <a
                          href="#/chords"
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
      {searchOpen && (
        <div role="dialog" aria-modal="true" aria-label="جستجو" className="gk-view fixed inset-0 z-[65] overflow-y-auto bg-background/97 backdrop-blur-xl">
          <div className="mx-auto max-w-2xl px-4 pb-24 pt-5">
            <div className="flex items-center gap-3">
              <label className="flex flex-1 items-center gap-3 rounded-full bg-foreground/[0.08] px-5 py-3.5 ring-1 ring-foreground/10 focus-within:ring-2 focus-within:ring-primary">
                <Search className="h-6 w-6 shrink-0 text-primary"/>
                <input autoFocus value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"){const first=SONGS.find(x=>(genre==="همه"||x.genre===genre)&&matchSong(x,query.trim()));if(first){setSearchOpen(false);openSong(first.slug);}}}} placeholder="آهنگ، خواننده یا کلید… مثلا Em" className="gk-search-input w-full bg-transparent text-lg outline-none placeholder:text-muted-foreground"/>
              </label>
              <button type="button" onClick={()=>setSearchOpen(false)} aria-label="بستن جستجو" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full ring-1 ring-foreground/15"><X className="h-6 w-6"/></button>
            </div>
            <div className="mt-4 flex gap-2 overflow-x-auto gk-shelf pb-1">{GENRES.map(g=><button key={g} onClick={()=>setGenre(g)} className={cn("gk-chip shrink-0",genre===g&&"gk-chip-on")}>{g}</button>)}</div>
            {(()=>{const q=query.trim();const list=SONGS.filter(x=>(genre==="همه"||x.genre===genre)&&matchSong(x,q));return list.length?<><div className="mt-5 space-y-1">{list.slice(0,12).map(song=><SongRow key={song.slug} song={song} liked={likes.includes(song.slug)} onLike={()=>toggleLike(song.slug)} onOpen={()=>{setSearchOpen(false);openSong(song.slug);}} onOpenArtist={(n)=>{setSearchOpen(false);openArtist(n);}}/>)}</div>{list.length>12&&<p className="mt-3 text-sm text-muted-foreground">{list.length} نتیجه — جستجو رو دقیق‌تر کن.</p>}</>:<p className="py-16 text-center text-muted-foreground">چیزی پیدا نشد؛ یه اسم دیگه امتحان کن.</p>;})()}
          </div>
        </div>)}
      {keysOpen && (
        <div role="dialog" aria-modal="true" aria-label="کلیدهای میانبر" className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm" onClick={() => setKeysOpen(false)}>
          <div className="w-full max-w-sm rounded-2xl bg-card p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
            <h3 className="font-black text-lg">کلیدهای میانبر</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[["Space","پخش / توقف"],["← →","۵ ثانیه عقب / جلو"],["↑ ↓","صدا"],["M","بی‌صدا"],["+ −","تغییر گام"],["0","گام اصلی"],["/","جستجو"],["H","خانه"],["L","کتابخانه / ۱۰ ثانیه جلو در برگه"],["T","تم روشن / تاریک"],["?","همین راهنما"],["Esc","بستن"]].map(([k,v]) => (
                <li key={k} className="flex items-center justify-between"><span>{v}</span><span className="gk-kbd">{k}</span></li>
              ))}
            </ul>
          </div>
        </div>
      )}
      {toast&&<div role="status" className="fixed bottom-24 left-1/2 z-[100] -translate-x-1/2 rounded-full bg-primary px-5 py-2.5 font-bold text-primary-foreground shadow-2xl lg:bottom-8">{toast}</div>}
      {/* ── mobile bottom nav (app feel) ── */}
      <nav className="fixed inset-x-0 bottom-0 z-50 grid h-16 grid-cols-5 gk-playerbar backdrop-blur lg:hidden" aria-label="ناوبری اصلی">
        {[{href:"#top",label:"خانه",Icon:HomeIcon},{href:"#/search",label:"جستجو",Icon:Search},{href:"#/chords",label:"آکوردها",Icon:Music2},{href:"#/upload",label:"آپلود",Icon:Plus},{href:"#/library",label:"کتابخانه",Icon:Library}].map(({href,label,Icon})=>(
          <a key={label} href={href} aria-current={((href==="#/chords"&&view==="/chords")||(href==="#/upload"&&view==="/upload")||(href==="#/library"&&view==="/library")||(href==="#top"&&!view))?"page":undefined} className={cn("flex flex-col items-center justify-center gap-0.5 text-[11px] font-bold",((href==="#/search"&&view==="/search")||(href==="#/chords"&&view==="/chords")||(href==="#/upload"&&view==="/upload")||(href==="#/library"&&view==="/library")||(href==="#top"&&!view))?"text-foreground":"text-muted-foreground")}>
            <Icon className="h-6 w-6" />{label}
          </a>
        ))}
      </nav>
    </div>
  );
}

/* ── small components ─────────────────────────────────────────────────── */


function SongRow({song,liked,onLike,onOpen,onOpenArtist}:{song:SongEntry;liked:boolean;onLike:()=>void;onOpen:()=>void;onOpenArtist?:(n:string)=>void}){
  const enMode=useEnNames(); const en=enMode?homeEn(song):null;
  return <div draggable title="بکش و بنداز تو کتابخانه یا پوشه" onDragStart={(e)=>setGkDrag(e,{kind:"song",slug:song.slug})} className="group flex cursor-grab items-center gap-3 rounded-lg p-2 transition hover:bg-foreground/[0.07]">
    <button onClick={onOpen} aria-label={`باز کردن آکورد ${song.title}`} className="relative shrink-0"><Poster song={song} className="h-12 w-12 rounded object-cover"/><span className="absolute inset-0 hidden items-center justify-center bg-black/50 group-hover:flex"><Play className="h-5 w-5 fill-white"/></span></button>
    <span className="min-w-0 flex-1"><button onClick={onOpen} className={(en?"font-magazine text-[17px] ":"")+"block max-w-full truncate text-start font-bold transition hover:text-primary"}>{en?en.title:song.title}</button><button draggable onDragStart={(e)=>setGkDrag(e,{kind:"artist",name:song.artist})} onClick={()=>onOpenArtist?onOpenArtist(song.artist):onOpen()} className={(en?"font-magazine-artist text-[10px] font-bold ":"text-sm ")+"block max-w-full truncate text-start text-muted-foreground transition hover:text-primary hover:underline"}>{en?en.artist:song.artist}</button></span>
    <span className="chord-latin hidden rounded bg-foreground/10 px-2 py-0.5 text-xs font-black text-primary sm:block">{song.key}</span>
    <button onClick={onLike} aria-label={liked?`حذف ${song.title} از پسندیده‌ها`:`پسندیدن ${song.title}`} aria-pressed={liked} className="flex h-11 w-11 items-center justify-center"><Heart className={cn("h-5 w-5",liked?"fill-primary text-primary":"text-muted-foreground opacity-0 group-hover:opacity-100")}/></button>
  </div>;
}
function Shelf({title,songs,likes,onLike,onOpen,more,onOpenArtist}:{title:string;songs:SongEntry[];likes:string[];onLike:(s:string)=>void;onOpen:(s:string)=>void;more?:string;onOpenArtist?:(n:string)=>void}){
  const ref=useRef<HTMLDivElement>(null);
  if(!songs.length)return null;
  const scroll=(dir:number)=>ref.current?.scrollBy({left:dir*ref.current.clientWidth*0.8,behavior:"smooth"});
  return <section className="mx-auto max-w-6xl px-4 pt-9"><div className="flex items-end justify-between"><h2 className="text-2xl font-black hover:underline">{title}</h2><span className="flex items-center gap-2">{more&&<a href={more} className="text-sm font-bold text-muted-foreground hover:underline">دیدن همه</a>}<button type="button" aria-label="اسکرول به راست" onClick={()=>scroll(1)} className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground/[0.07] text-lg transition hover:bg-primary hover:text-primary-foreground">›</button><button type="button" aria-label="اسکرول به چپ" onClick={()=>scroll(-1)} className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground/[0.07] text-lg transition hover:bg-primary hover:text-primary-foreground">‹</button></span></div>
  <div ref={ref} className="gk-shelf -mx-4 mt-3 flex snap-x gap-2 overflow-x-auto px-4 pb-2">{songs.map(song=>(
    <div key={song.slug} className="w-40 shrink-0 snap-start sm:w-44"><SongCard song={song} delay={0} liked={likes.includes(song.slug)} onLike={()=>onLike(song.slug)} onOpen={()=>onOpen(song.slug)} onOpenArtist={onOpenArtist}/></div>))}</div></section>;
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
      src={songPoster(song)}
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
      <div className="relative">
        <div className="grid items-center gap-8 md:grid-cols-[280px_1fr] lg:gap-14">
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
            <div className="relative overflow-hidden rounded-[1.6rem] ring-1 ring-foreground/10 transition-transform duration-500 hover:scale-[1.02]">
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
                {song.source === "bot" ? "شنیده‌ی گیتارکینگ" : "برگه‌ی گیتارکینگ"}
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
            <div className="mt-7 flex flex-wrap items-center gap-3">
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
