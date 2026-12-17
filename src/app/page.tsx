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
import { HomeSkeleton, SongSkeleton, ArtistSkeleton, BlogSkeleton, PostSkeleton, LibrarySkeleton, AccountSkeleton, UploadSkeleton, AnalyzingSkeleton, ChordsSkeleton } from "@/components/gk/skeleton";
const UploadZone = dynamic(() => import("@/components/gk/upload-zone").then(m => m.UploadZone), { ssr: false, loading: () => <UploadSkeleton /> });
const AnalyzingView = dynamic(() => import("@/components/gk/analyzing-view").then(m => m.AnalyzingView), { ssr: false, loading: () => <AnalyzingSkeleton /> });
const ResultsView = dynamic(() => import("@/components/gk/results-view").then(m => m.ResultsView), { ssr: false, loading: () => <ChordsSkeleton /> });
const SongSheet = dynamic(() => import("@/components/gk/song-sheet").then(m => m.SongSheet), { ssr: false, loading: () => <SongSkeleton /> });
import { SongCard } from "@/components/gk/song-card";
import { Ornament } from "@/components/gk/ornament";
const BlogView = dynamic(() => import("@/components/gk/blog-view").then(m => m.BlogView), { ssr: false, loading: () => <BlogSkeleton /> });
const PostView = dynamic(() => import("@/components/gk/blog-view").then(m => m.PostView), { ssr: false, loading: () => <PostSkeleton /> });
const ArtistView = dynamic(() => import("@/components/gk/artists-view").then(m => m.ArtistView), { ssr: false, loading: () => <ArtistSkeleton /> });
const LibraryView = dynamic(() => import("@/components/gk/library-view").then(m => m.LibraryView), { ssr: false, loading: () => <LibrarySkeleton /> });
const AccountView = dynamic(() => import("@/components/gk/account-view").then(m => m.AccountView), { ssr: false, loading: () => <AccountSkeleton /> });
import { LibrarySidebar } from "@/components/gk/library-sidebar";
import { artistProfile, songPoster } from "@/lib/artists";
import {
  loadFolders, saveFolders, loadFollowedArtists, saveFollowedArtists, newFolderId, setGkDrag,
  type GkFolder,
} from "@/lib/library";
import { groupByArtist } from "@/components/gk/artists-view";
import { getPost } from "@/lib/posts";
import { Button } from "@/components/ui/button";
import { SONGS, FEATURED_SLUG, getSong, type SongEntry } from "@/lib/songs";
import { homeEn, homeArtistEn } from "@/lib/home-en";
import { useEnNames, setEnNames } from "@/lib/name-mode";
import { tx, genreEn } from "@/lib/ui-text";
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
  v.toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/آ/g, "ا")
    .replace(/[۰-۹]/g, (c) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(c)))
    .replace(/[\u200c\s'-]+/g, "");
const matchSong = (x: SongEntry, q: string) => {
  const tokens = q.split(/\s+/).map(normQ).filter(Boolean);
  if (!tokens.length) return true;
  const en = homeEn(x);
  const hay = [x.title, x.artist, en.title, en.artist].map(normQ).join(" ");
  return tokens.every((n) => hay.includes(n) || normQ(x.key) === n);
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
  useEffect(()=>{/* shelves: smooth wheel + drag-to-scroll with inertia (Mohammad: نرم‌تر) */
    let raf=0; const targets=new WeakMap<HTMLElement,number>();
    const animate=(shelf:HTMLElement)=>{cancelAnimationFrame(raf);const step=()=>{const t=targets.get(shelf);if(t===undefined)return;const d=t-shelf.scrollLeft;if(Math.abs(d)<0.5){shelf.scrollLeft=t;targets.delete(shelf);return;}shelf.scrollLeft+=d*0.16;raf=requestAnimationFrame(step);};raf=requestAnimationFrame(step);};
    const onWheel=(e:WheelEvent)=>{const shelf=(e.target as HTMLElement).closest?.(".gk-shelf") as HTMLElement|null;
      if(!shelf||shelf.scrollWidth<=shelf.clientWidth)return;
      if(Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;
      const max=shelf.scrollWidth-shelf.clientWidth;
      const cur=targets.get(shelf)??shelf.scrollLeft;
      const next=Math.max(-max,Math.min(max,cur-e.deltaY));
      if(next!==cur){targets.set(shelf,next);animate(shelf);e.preventDefault();}};
    document.addEventListener("wheel",onWheel,{passive:false});
    /* mouse drag (touch keeps native momentum) */
    let drag:{shelf:HTMLElement,x:number,left:number,moved:boolean,vel:number,lastX:number,lastT:number}|null=null;
    const onDown=(e:PointerEvent)=>{if(e.pointerType!=="mouse"||e.button!==0)return;const shelf=(e.target as HTMLElement).closest?.(".gk-shelf") as HTMLElement|null;if(!shelf||shelf.scrollWidth<=shelf.clientWidth)return;targets.delete(shelf);drag={shelf,x:e.clientX,left:shelf.scrollLeft,moved:false,vel:0,lastX:e.clientX,lastT:performance.now()};};
    const onMove=(e:PointerEvent)=>{if(!drag)return;const dx=e.clientX-drag.x;if(Math.abs(dx)>6&&!drag.moved){drag.moved=true;drag.shelf.classList.add("gk-shelf-dragging");}if(!drag.moved)return;const now=performance.now();drag.vel=(e.clientX-drag.lastX)/Math.max(1,now-drag.lastT);drag.lastX=e.clientX;drag.lastT=now;drag.shelf.scrollLeft=drag.left-dx;e.preventDefault();};
    const onUp=()=>{if(!drag)return;const d=drag;drag=null;d.shelf.classList.remove("gk-shelf-dragging");if(!d.moved)return;
      const suppress=(ev:Event)=>{ev.preventDefault();ev.stopPropagation();};document.addEventListener("click",suppress,{capture:true,once:true});setTimeout(()=>document.removeEventListener("click",suppress,true),50);
      /* inertia */
      let v=-d.vel*16;const glide=()=>{if(Math.abs(v)<0.4)return;d.shelf.scrollLeft+=v;v*=0.94;raf=requestAnimationFrame(glide);};cancelAnimationFrame(raf);raf=requestAnimationFrame(glide);};
    document.addEventListener("pointerdown",onDown);document.addEventListener("pointermove",onMove,{passive:false});document.addEventListener("pointerup",onUp);document.addEventListener("pointercancel",onUp);
    return ()=>{document.removeEventListener("wheel",onWheel);document.removeEventListener("pointerdown",onDown);document.removeEventListener("pointermove",onMove);document.removeEventListener("pointerup",onUp);document.removeEventListener("pointercancel",onUp);cancelAnimationFrame(raf);};},[]);
  useEffect(()=>{const arr=(k:string)=>{try{const v=JSON.parse(localStorage.getItem(k)||"[]");return Array.isArray(v)?v.filter((x):x is string=>typeof x==="string"):[];}catch{return[];}};setLikes(arr("gk-likes"));setRecent(arr("gk-recent"));setFolders(loadFolders());setFollowedArtists(loadFollowedArtists());},[]);
  const createFolder=useCallback((name:string)=>{const f:GkFolder={id:newFolderId(),name,songs:[],createdAt:Date.now()};setFolders(prev=>{const n=[f,...prev];saveFolders(n);return n;});return f;},[]);
  const renameFolder=useCallback((id:string,name:string)=>{setFolders(prev=>{const n=prev.map(f=>f.id===id?{...f,name}:f);saveFolders(n);return n;});},[]);
  const deleteFolder=useCallback((id:string)=>{setFolders(prev=>{const n=prev.filter(f=>f.id!==id);saveFolders(n);return n;});setOpenFolderId(cur=>cur===id?null:cur);},[]);
  const toggleSongInFolder=useCallback((folderId:string,slug:string)=>{setFolders(prev=>{const n=prev.map(f=>f.id===folderId?{...f,songs:f.songs.includes(slug)?f.songs.filter(x=>x!==slug):[...f.songs,slug]}:f);saveFolders(n);return n;});},[]);
  const toggleArtist=useCallback((name:string)=>{setFollowedArtists(prev=>{const n=prev.includes(name)?prev.filter(x=>x!==name):[name,...prev];saveFollowedArtists(n);return n;});},[]);
  const toggleLike=useCallback((slug:string)=>{setLikes(prev=>{const n=prev.includes(slug)?prev.filter(x=>x!==slug):[slug,...prev];localStorage.setItem("gk-likes",JSON.stringify(n));return n;});},[]);
  const [toast,setToast]=useState("");
  const toastTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
  const showToast=useCallback((m:string)=>{setToast(m);if(toastTimer.current)clearTimeout(toastTimer.current);toastTimer.current=setTimeout(()=>setToast(""),2600);},[]);
  const dropSong=useCallback((slug:string,folderId?:string)=>{
    const song=getSong(slug); if(!song)return;
    if(folderId){ setFolders(prev=>{const n=prev.map(f=>f.id===folderId&&!f.songs.includes(slug)?{...f,songs:[...f.songs,slug]}:f);saveFolders(n);return n;});
      showToast(tx(enNames,`«${song.title}» رفت تو پوشه ✓`,`“${homeEn(song).title}” added to the folder ✓`)); }
    else { setLikes(prev=>{if(prev.includes(slug))return prev;const n=[slug,...prev];localStorage.setItem("gk-likes",JSON.stringify(n));return n;});
      showToast(tx(enNames,`«${song.title}» به کتابخانه‌ت اضافه شد ✓`,`“${homeEn(song).title}” added to your library ✓`)); }
  },[showToast,enNames]);
  const dropArtist=useCallback((name:string)=>{
    setFollowedArtists(prev=>{if(prev.includes(name))return prev;const n=[name,...prev];saveFollowedArtists(n);return n;});
    showToast(tx(enNames,`${name} به کتابخانه‌ت اضافه شد ✓`,`${homeArtistEn(name)} added to your library ✓`));
  },[showToast,enNames]);
  const xhrRef = useRef<XMLHttpRequest | null>(null);

  /* dropping a file outside the zone must not open it / lose the app */
  useEffect(() => {
    const pd = (e: DragEvent) => e.preventDefault();
    window.addEventListener("dragover", pd);
    window.addEventListener("drop", pd);
    return () => { window.removeEventListener("dragover", pd); window.removeEventListener("drop", pd); };
  }, []);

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
        let name = m[1];
        try { name = decodeURIComponent(m[1]); } catch { /* malformed % escape: keep raw, no match */ }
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
      if (h === "#main") { setMounted(true); return; }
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
    /* EN mode is a full LTR UI (Mohammad: every term English) — without
       this, headings/menus stayed right-aligned RTL in EN. Persian
       lyric/blog-body containers pin dir="rtl" themselves. */
    document.documentElement.dir = enNames ? "ltr" : "rtl";
    document.documentElement.lang = enNames ? "en" : "fa";
    if (view) window.scrollTo({ top: 0 });
    document.title = view?.startsWith("song:")
      ? (()=>{const sg=getSong(view.slice(5));return sg?`${enNames?homeEn(sg).artist:sg.artist} / ${enNames?homeEn(sg).title:sg.title} — ${tx(enNames,"آکورد","Chords")} | Guitar King`:"Guitar King";})()
      : view === "/search"
        ? tx(enNames,"جستجو | Guitar King","Search | Guitar King")
        : view === "/account"
          ? tx(enNames,"پنل کاربری | Guitar King","Your account | Guitar King")
        : view === "/library"
          ? tx(enNames,"کتابخانه‌ی تو | Guitar King","Your library | Guitar King")
          : view === "/chords"
            ? tx(enNames,"همه‌ی آکوردها | Guitar King","All chords | Guitar King")
            : view === "/upload"
              ? tx(enNames,"آپلود آهنگ | Guitar King","Upload a song | Guitar King")
          : view === "/blog" || view?.startsWith("post:")
            ? tx(enNames,"وبلاگ | Guitar King","Blog | Guitar King")
            : tx(enNames,"Guitar King | پادشاه اکوردها","Guitar King | King of Chords");
  }, [view, enNames]);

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

    xhrRef.current?.abort();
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
        if (xhr.status >= 200 && xhr.status < 300 && data.ok && Array.isArray(data.sections) && Array.isArray(data.chordSeconds) && data.key) {
          setResult(data as AnalysisResult);
          setPhase("done");
        } else {
          setError(typeof data.error === "string" ? data.error : tx(enNames,"پردازش ناموفق بود.","Processing failed."));
          setPhase("error");
        }
      } catch {
        setError(tx(enNames,"پاسخ نامعتبر از سرور.","Invalid response from the server."));
        setPhase("error");
      }
    });
    xhr.addEventListener("error", () => {
      setError(tx(enNames,"ارتباط با سرور برقرار نشد.","Could not reach the server."));
      setPhase("error");
    });
    xhr.addEventListener("timeout", () => {
      setError(tx(enNames,"پردازش بیش از حد طول کشید.","Processing took too long."));
      setPhase("error");
    });
    xhr.open("POST", "/api/analyze");
    xhr.send(form);
  }, [enNames]);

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
            <img src="emblem.svg" alt={tx(enNames,"لوگوی گیتار کینگ","Guitar King logo")} className="w-9 h-auto" />
            <span className="font-display font-bold text-lg">Guitar King</span>
          </a>
          <nav className="mt-4 space-y-1 text-[15px]">
            <a className="gk-navitem" href="#top"><HomeIcon className="w-6 h-6" />{tx(enNames,"خانه","Home")}</a>
            <a className="gk-navitem" href="#/search"><Search className="w-6 h-6" />{tx(enNames,"جستجو","Search")}</a>
            <a className="gk-navitem" href="#/chords"><Music2 className="w-6 h-6" />{tx(enNames,"آکوردها","Chords")}</a>
            <a className="gk-navitem" href="#/library"><Library className="w-6 h-6" />{tx(enNames,"کتابخانه‌ی تو","Your library")}</a>
            <a className="gk-navitem" href="#/blog"><Sparkles className="w-6 h-6" />{tx(enNames,"وبلاگ","Blog")}</a>
            <a className="gk-navitem" href="#/upload"><Plus className="w-6 h-6" />{tx(enNames,"آپلود آهنگ","Upload a song")}</a>
            <a className="gk-navitem" href="#/account"><UserRound className="w-6 h-6" />{tx(enNames,"پنل کاربری","Your account")}</a>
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
        <a href="#/upload"><Button className="gk-btn gk-btn-red w-full gap-1.5"><Music2 className="w-4 h-4" />{tx(enNames,"آپلود آهنگ","Upload a song")}</Button></a>
      </aside>
      <div className="flex-1 min-w-0 gk-panel overflow-hidden">
      {/* ── header (mobile / app bar) ── */}
      <header className="sticky top-0 z-40 gk-surface-blur backdrop-blur-md lg:rounded-t-2xl">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5 shrink-0">
            { }
            <img src="emblem.svg" alt={tx(enNames,"لوگوی گیتار کینگ","Guitar King logo")} className="w-8 h-auto" />
            <span className="font-display font-bold text-lg tracking-wide">
              Guitar King
            </span>
          </a>
          <a href="#/search" className="hidden md:flex flex-1 max-w-md items-center gap-2 rounded-full bg-foreground/[0.07] px-4 py-2.5 text-sm text-muted-foreground ring-1 ring-foreground/10 transition hover:bg-foreground/[0.11] hover:text-foreground"><Search className="h-5 w-5"/>{tx(enNames,"دنبال چه آکوردی می‌گردی؟","What chord are you looking for?")}</a>
          <nav className="hidden xl:flex items-center gap-6 text-sm font-medium">
            <NavLink href="#top">{tx(enNames,"خانه","Home")}</NavLink>
            <NavLink href="#/chords">{tx(enNames,"آکوردها","Chords")}</NavLink>
            <NavLink href="#/blog">{tx(enNames,"وبلاگ","Blog")}</NavLink>
            <NavLink href="#/upload">{tx(enNames,"آپلود آهنگ","Upload a song")}</NavLink>
          </nav>
          <div className="ms-auto flex shrink-0 items-center gap-2">
            <a href="#/account" aria-label={tx(enNames,"پنل کاربری","Your account")} title={tx(enNames,"پنل کاربری","Your account")} className="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-foreground/15 transition hover:text-primary hover:ring-primary/50"><UserRound className="h-5 w-5"/></a>
            <button type="button" onClick={()=>setEnNames(!enNames)} aria-pressed={enNames} aria-label={enNames?"Names in Persian":"اسم‌ها فینگلیش"} title={enNames?"Names in Persian":"اسم‌ها فینگلیش (EN)"} className="flex h-11 min-w-11 items-center justify-center rounded-full px-3 text-xs font-black ring-1 ring-foreground/15 transition hover:text-primary hover:ring-primary/50"><span className="text-primary">{enNames?"EN":"فا"}</span></button>
            <button type="button" onClick={toggleTheme} aria-label={theme==="dark"?tx(enNames,"حالت روشن","Light mode"):tx(enNames,"حالت تاریک","Dark mode")} title={theme==="dark"?tx(enNames,"حالت روشن","Light mode"):tx(enNames,"حالت تاریک","Dark mode")} className="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-foreground/15 transition hover:text-primary hover:ring-primary/50">{theme==="dark"?<Sun className="h-5 w-5"/>:<Moon className="h-5 w-5"/>}</button>
          </div>
        </div>
      </header>

      <a href="#main" className="gk-skip">{tx(enNames,"پرش به محتوا","Skip to content")}</a>
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {!mounted && <HomeSkeleton />}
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
              <h2 className="text-lg font-extrabold mb-2">{tx(enNames,"تحلیل ناموفق بود","Analysis failed")}</h2>
              <p className="text-sm text-muted-foreground mb-6 leading-7">{error}</p>
              <div className="flex justify-center gap-2">
                {file && (
                  <Button onClick={() => startUpload(file)}>{tx(enNames,"تلاش دوباره","Try again")}</Button>
                )}
                <Button variant="outline" onClick={reset}>
                  {tx(enNames,"انتخاب فایل دیگر","Choose another file")}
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
              <div className="flex items-center justify-between"><h3 className="flex items-center gap-2 text-xl font-black"><ListMusic className="h-6 w-6 text-primary"/>{tx(enNames,"بعدی در صف","Up next")}</h3>
              <button onClick={()=>toggleLike(song.slug)} className={cn("flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ring-1 ring-foreground/15",likes.includes(song.slug)?"text-primary":"text-muted-foreground")}><Heart className={cn("h-5 w-5",likes.includes(song.slug)&&"fill-primary")}/>{likes.includes(song.slug)?tx(enNames,"پسندیدی","Liked"):tx(enNames,"بپسند","Like")}</button></div>
              <div className="mt-4 space-y-1">{[...SONGS.filter(x=>x.slug!==song.slug&&x.artist===song.artist),...SONGS.filter(x=>x.slug!==song.slug&&x.artist!==song.artist)].slice(0,5).map(x=><SongRow key={x.slug} song={x} liked={likes.includes(x.slug)} onLike={()=>toggleLike(x.slug)} onOpen={()=>openSong(x.slug)} onOpenArtist={openArtist}/>)}</div><a href="#/chords" className="mt-3 inline-block text-sm font-bold text-primary hover:underline">{tx(enNames,"دیدن همه‌ی آکوردها ←","See all chords →")}</a>
            </section></div>
          ) : null;
        })()}


        {phase === "idle" && view === "/search" && (
          <section className="gk-view mx-auto max-w-6xl px-4 py-8">
            <h2 className="font-fantasy text-4xl">{tx(enNames,"جستجو","Search")}</h2>
            <label className="mt-5 flex items-center gap-3 rounded-full bg-foreground/[0.08] px-5 py-3.5 ring-1 ring-foreground/10 focus-within:ring-2 focus-within:ring-primary">
              <Search className="h-6 w-6 shrink-0"/><input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder={tx(enNames,"آهنگ، خواننده یا کلید… مثلا Em","Song, artist or key… e.g. Em")} className="gk-search-input w-full bg-transparent text-lg outline-none placeholder:text-muted-foreground"/>
            </label>
            <div className="mt-4 flex flex-wrap gap-2">{GENRES.map(g=><button key={g} onClick={()=>setGenre(g as typeof genre)} className={cn("gk-chip",genre===g&&"gk-chip-on")}>{enNames?genreEn(g):g}</button>)}</div>
            {(()=>{const q=query.trim();const list=SONGS.filter(x=>(genre==="همه"||x.genre===genre)&&matchSong(x,q));return list.length?<><div className="mt-7 space-y-1">{list.slice(0,12).map(song=><SongRow key={song.slug} song={song} liked={likes.includes(song.slug)} onLike={()=>toggleLike(song.slug)} onOpen={()=>openSong(song.slug)} onOpenArtist={openArtist}/>)}</div>{list.length>12&&<p className="mt-3 text-sm text-muted-foreground">{tx(enNames,`${list.length} نتیجه — برای دیدن بقیه جستجو رو دقیق‌تر کن.`,`${list.length} results — refine your search to see the rest.`)}</p>}</>:<p className="py-16 text-center text-muted-foreground">{tx(enNames,"چیزی پیدا نشد؛ یه اسم دیگه امتحان کن.","Nothing found; try another name.")}</p>;})()}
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
            <h1 id="chords-h" className="font-fantasy text-5xl">{tx(enNames,"آکوردها","Chords")}</h1>
            <p className="mt-1 text-muted-foreground">{tx(enNames,`${SONGS.length} آکورد · تازه‌ترین‌ها و همه‌ی آرشیو`,`${SONGS.length} chord(s) · the latest and the full archive`)}</p>
            <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label={tx(enNames,"فیلتر سبک","Genre filter")}>{GENRES.map(g=><button key={g} aria-pressed={genre===g} onClick={()=>setGenre(g)} className={cn("gk-chip",genre===g&&"gk-chip-on")}>{enNames?genreEn(g):g}</button>)}</div>
            <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4">
              {filtered.slice(0,chordsShown).map((song,i)=><SongCard key={song.slug} song={song} delay={i*0.05} liked={likes.includes(song.slug)} onLike={()=>toggleLike(song.slug)} onOpen={()=>openSong(song.slug)} onOpenArtist={openArtist}/>)}
            </div>
            {filtered.length>chordsShown&&<div className="mt-8 text-center"><button onClick={()=>setChordsShown(n=>n+24)} className="gk-btn gk-btn-red">{tx(enNames,`نمایش بیشتر (${filtered.length-chordsShown} تای دیگه)`,`Show more (${filtered.length-chordsShown} more)`)}</button></div>}
            {filtered.length===0&&<p className="py-16 text-center text-muted-foreground">{tx(enNames,"در این سبک هنوز آکوردی منتشر نشده.","No chords published in this genre yet.")}</p>}
            <h2 className="mt-12 font-fantasy text-4xl">{tx(enNames,"خواننده‌ها","Artists")}</h2>
            <div className="gk-shelf mt-4 flex gap-5 overflow-x-auto pb-2">{groupByArtist(SONGS).map(g=>(
              <button key={g.name} draggable title={tx(enNames,"بکش و بنداز تو کتابخانه","Drag into your library")} onDragStart={(e)=>setGkDrag(e,{kind:"artist",name:g.name})} onClick={()=>openArtist(g.name)} className="group w-32 shrink-0 cursor-grab text-center">
                <img src={artistProfile(g.name)?.avatar ?? songPoster(g.songs[0])} alt={tx(enNames,`آواتار ${g.name}`,`${homeArtistEn(g.name)} avatar`)} loading="lazy" className="mx-auto h-32 w-32 rounded-full object-cover shadow-2xl transition group-hover:scale-[1.03]"/>
                <span dir={enNames?"ltr":undefined} className={(enNames?"font-magazine ":"")+"mt-3 block w-full truncate text-center text-[17px] font-extrabold"}>{enNames?homeArtistEn(g.name):g.name}</span><span dir={enNames?"ltr":undefined} className="block w-full text-center text-xs text-muted-foreground">{tx(enNames,`خواننده · ${g.songs.length} آکورد`,`Artist · ${g.songs.length} chord(s)`)}</span>
              </button>))}</div>
          </section>
        )}
        {phase === "idle" && view === "/upload" && (
          <section className="gk-view mx-auto max-w-3xl px-4 py-10" aria-labelledby="upload-h">
            <p className="gk-overline text-[10px] text-primary">Chord Writer</p>
            <h1 id="upload-h" className="font-fantasy text-5xl">{tx(enNames,"آپلود آهنگ","Upload a song")}</h1>
            <p className="mt-2 leading-8 text-muted-foreground">{tx(enNames,"آهنگت را بفرست؛ گیتارکینگ گوش می‌دهد، کلید و تمپو را پیدا می‌کند و برگه‌ی آکورد را با زمان‌بندی می‌نویسد.","Send your song; Guitar King listens, finds the key and tempo, and writes the chord sheet with timing.")}</p>
            <ol className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label={tx(enNames,"مراحل","Steps")}>
              {[tx(enNames,"آپلود","Upload"),tx(enNames,"در حال فکر کردن","Thinking"),tx(enNames,"تقریباً آماده‌ست","Almost ready"),tx(enNames,"نوشتن آکوردها","Writing chords"),tx(enNames,"برگه آماده","Sheet ready")].map((x,i)=><li key={x} className="flex items-center gap-2"><i className="chord-latin flex h-6 w-6 items-center justify-center rounded-full border border-primary/50 text-[11px] font-black not-italic text-primary">{i+1}</i>{x}</li>)}
            </ol>
            <div className="mt-7 rounded-3xl bg-card p-4 shadow-xl ring-1 ring-foreground/10 sm:p-6">
              <UploadZone onFile={handleFile} disabled={STATIC_DEPLOY} />
              {STATIC_DEPLOY && <div className="mt-4 text-center"><p className="text-sm leading-7 text-muted-foreground">{tx(enNames,"در نسخه‌ی استاتیک GitHub Pages سرور پردازش در دسترس نیست، پس آپلود واقعی اینجا انجام نمی‌شود. نمونه‌ی آماده را ببین تا همه‌ی وضعیت‌ها و برگه را تجربه کنی.","On the static GitHub Pages build the processing server is unavailable, so real uploads do not run here. Open the ready sample to see every state and the sheet.")}</p>
              <Button onClick={loadDemo} className="gk-btn gk-btn-red mt-3">{tx(enNames,"نمایش نمونه‌ی آماده","Show the ready sample")}</Button></div>}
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
                <img src="emblem.svg" alt={tx(enNames,"لوگوی گیتارکینگ","Guitar King logo")} className="relative mx-auto w-14 drop-shadow-[0_10px_24px_oklch(0.545_0.212_26/0.45)] sm:w-20" />
                <h1 className="font-display relative mt-3 text-[1.65rem] font-black leading-tight tracking-[0.14em] sm:text-5xl">GUITAR KING</h1>
                <p className="font-fantasy relative mt-1 text-2xl leading-[1.9] text-primary sm:text-3xl">{tx(enNames,"گیتارکینگ برگشته","Guitar King is back")}</p>
              </div>
              {/* featured chord: compact app card, poster beside title */}
              {featured && (
              <div className="mx-auto max-w-6xl px-4 pb-2 pt-5 sm:pt-8">
                <p className="text-xs font-black opacity-70">{new Date().getHours()<12?tx(enNames,"صبح بخیر","Good morning"):new Date().getHours()<18?tx(enNames,"ظهر بخیر","Good afternoon"):tx(enNames,"عصر بخیر","Good evening")} · {tx(enNames,"آکورد ویژه‌ی این هفته","This week's featured chord")}</p>
                <div className="mt-3 flex items-center gap-4 sm:gap-7">
                  <button draggable onDragStart={(e)=>setGkDrag(e,{kind:"song",slug:featured.slug})} title={tx(enNames,"بکش و بنداز تو کتابخانه","Drag into your library")} onClick={()=>openSong(featured.slug)} aria-label={tx(enNames,`آکورد ${featured.title}`,`${homeEn(featured).title} chord(s)`)} className="group relative w-28 shrink-0 cursor-grab sm:w-44 md:w-52">
                    <span aria-hidden className="absolute -inset-x-4 -bottom-5 top-1/3 rounded-full blur-2xl" style={{background:"radial-gradient(60% 60% at 50% 65%, oklch(0.545 0.212 26 / 0.35), transparent 78%)"}}/>
                    <Poster song={featured} className="relative aspect-square w-full rounded-2xl object-cover ring-1 ring-foreground/10 transition group-hover:scale-[1.02] sm:rounded-[1.6rem]"/>
                  </button>
                  <div className="min-w-0 flex-1 py-1">
                    <p className="px-1"><button draggable onDragStart={(e)=>setGkDrag(e,{kind:"artist",name:featured.artist})} onClick={()=>openArtist(featured.artist)} className={(enNames?"font-magazine-artist ":"")+"text-[11px] font-black uppercase tracking-[0.22em] opacity-75 transition hover:text-primary hover:underline sm:text-xs"}>{enNames?homeEn(featured).artist:featured.artist}</button></p>
                    <h2 className={(enNames?"font-magazine italic ":"")+"px-1 text-start text-[1.55rem] font-black leading-tight sm:text-5xl"}>{enNames?homeEn(featured).title:featured.title}</h2>
                    <p className="mt-1 px-1 text-sm opacity-80">{tx(enNames,"کلید","Key")} <b className="chord-latin text-primary">{featured.key}</b>{featured.tempo?<> · <span className="chord-latin">{featured.tempo} BPM</span></>:null}</p>
                    <div className="mt-4 flex flex-wrap gap-2 sm:mt-6 sm:gap-3">
                      <Button onClick={()=>openSong(featured.slug)} className="gk-btn gk-btn-red gap-2"><Play className="h-4 w-4 fill-current"/>{tx(enNames,"باز کردن آکورد","Open chords")}</Button>
                      <a href="#/chords"><Button variant="outline" className="gk-btn">{tx(enNames,"همه‌ی آکوردها","All chords")}</Button></a>
                      <a href="#/upload" className="hidden sm:inline"><Button variant="ghost" className="gk-btn">{tx(enNames,"آپلود آهنگ خودت","Upload your song")}</Button></a>
                    </div>
                  </div>
                </div>
              </div>)}
              {(()=>{const cont=[...recent.map(getSong),...SONGS.filter(x=>likes.includes(x.slug)),...SONGS].filter(Boolean) as SongEntry[];const uniq=[...new Map(cont.map(x=>[x.slug,x])).values()].slice(0,6);return (
              <div className="mx-auto max-w-6xl px-4 pb-8 pt-6">
                <h2 className="text-base font-black">{recent.length?tx(enNames,"ادامه بده","Continue"):tx(enNames,"شروع کن","Start")}</h2>
                <div className="mt-2 grid grid-cols-1 gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
                  {uniq.map(song=>(
                    <div key={song.slug} draggable title={tx(enNames,"بکش و بنداز تو کتابخانه یا پوشه","Drag into your library or a folder")} onDragStart={(e)=>setGkDrag(e,{kind:"song",slug:song.slug})}
                      className="group flex min-h-14 cursor-grab items-center gap-3 rounded-xl border-b border-foreground/[0.08] px-2 py-2 transition duration-200 hover:-translate-y-0.5 hover:bg-foreground/[0.07] hover:shadow-lg active:cursor-grabbing">
                      <button onClick={()=>openSong(song.slug)} aria-label={tx(enNames,`آکورد ${song.title}`,`${homeEn(song).title} chord(s)`)} className="relative shrink-0">
                        <Poster song={song} className="h-11 w-11 rounded-lg object-cover transition duration-300 group-hover:scale-105"/>
                        <span className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/55 opacity-0 transition group-hover:opacity-100"><Play className="h-5 w-5 fill-white text-white"/></span>
                      </button>
                      <span className="min-w-0 flex-1">
                        <button draggable onDragStart={(e)=>setGkDrag(e,{kind:"artist",name:song.artist})} onClick={()=>openArtist(song.artist)} className={(enNames?"font-magazine-artist ":"text-xs ")+"block max-w-full truncate text-start text-[10px] font-bold opacity-70 transition hover:text-primary hover:underline"}>{enNames?homeEn(song).artist:song.artist}</button>
                        <button onClick={()=>openSong(song.slug)} className={(enNames?"font-magazine ":"")+"block max-w-full truncate text-start text-[17px] font-extrabold transition group-hover:text-primary"}>{enNames?homeEn(song).title:song.title}</button>
                      </span>
                      <span className="chord-latin shrink-0 text-xs font-black text-primary transition group-hover:scale-110">{song.key}</span>
                    </div>))}
                </div>
              </div>);})()}
            </section>
            {recent.length>0&&<Shelf title={tx(enNames,"اخیرا دیدی","Recently viewed")} songs={recent.map(getSong).filter(Boolean) as SongEntry[]} likes={likes} onLike={toggleLike} onOpen={openSong} onOpenArtist={openArtist}/>}
            {likes.length>0&&<Shelf title={tx(enNames,"پسندیده‌های تو","Your liked songs")} songs={SONGS.filter(x=>likes.includes(x.slug))} likes={likes} onLike={toggleLike} onOpen={openSong} onOpenArtist={openArtist}/>}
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
                        {tx(enNames,"تازه‌ترین آکوردها","Latest chords")}
                      </h2>
                      <a
                        href="#/chords"
                        className="mt-2 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-primary"
                      >
                        {tx(enNames,"دیدن همه‌ی آکوردها","See all chords")}
                        <span aria-hidden>{enNames?"→":"←"}</span>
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
                        ? "gk-glass-on -translate-y-0.5"
                        : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-primary hover:-translate-y-0.5"
                    )}
                  >
                    {enNames?genreEn(g):g}
                  </button>
                ))}
              </div>
              {filtered.length === 0 && (
                <p className="py-16 text-center text-muted-foreground">{tx(enNames,"در این سبک هنوز آکوردی منتشر نشده.","No chords published in this genre yet.")}</p>
              )}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8 mt-9">
                {filtered.slice(0,8).map((song, i) => (
                  <SongCard key={song.slug} song={song} delay={i*0.05} liked={likes.includes(song.slug)} onLike={()=>toggleLike(song.slug)} onOpen={()=>openSong(song.slug)} onOpenArtist={openArtist}/>
                ))}
              </div>
            </section>

            <section className="mx-auto max-w-6xl px-4 pt-16"><h2 className="font-fantasy text-4xl">{tx(enNames,"خواننده‌ها","Artists")}</h2>
              <div className="gk-shelf mt-4 flex gap-5 overflow-x-auto pb-2">{groupByArtist(SONGS).map(g=>(
                <button key={g.name} draggable title={tx(enNames,"بکش و بنداز تو کتابخانه","Drag into your library")} onDragStart={(e)=>setGkDrag(e,{kind:"artist",name:g.name})} onClick={()=>openArtist(g.name)} className="group w-32 shrink-0 cursor-grab text-center">
                  <img src={artistProfile(g.name)?.avatar ?? songPoster(g.songs[0])} alt={tx(enNames,`آواتار ${g.name}`,`${homeArtistEn(g.name)} avatar`)} loading="lazy" className="mx-auto h-32 w-32 rounded-full object-cover shadow-2xl transition group-hover:scale-[1.03]"/>
                  <span dir={enNames?"ltr":undefined} className={(enNames?"font-magazine ":"")+"mt-3 block w-full truncate text-center text-[17px] font-extrabold"}>{enNames?homeArtistEn(g.name):g.name}</span><span dir={enNames?"ltr":undefined} className="block w-full text-center text-xs text-muted-foreground">{tx(enNames,`خواننده · ${g.songs.length} آکورد`,`Artist · ${g.songs.length} chord(s)`)}</span>
                </button>))}</div>
            </section>
            <Ornament />

            {/* bot */}
            <section id="bot" className="max-w-6xl mx-auto px-4 pt-20">
              <div className="relative overflow-hidden rounded-3xl bg-card text-card-foreground ring-1 ring-primary/25 shadow-[0_0_60px_-18px_oklch(0.545_0.212_26/0.55)] p-7 sm:p-12 rv">
                <i aria-hidden className="absolute -right-24 -top-28 w-80 h-80 rounded-full border border-primary/20 pointer-events-none" />
                <i aria-hidden className="absolute -left-16 -bottom-20 w-56 h-56 rounded-full border border-dashed border-primary/25 pointer-events-none" />
                <div className="grid lg:grid-cols-2 gap-10 items-center relative">
                  <div>
                    <h2 className="font-fantasy text-3xl sm:text-4xl flex items-center gap-3">
                      <Bot className="w-8 h-8" aria-hidden />
                      {tx(enNames,"آهنگ خودت را بفرست","Send your own song")}
                    </h2>
                    <p className="mt-3 leading-8 text-muted-foreground">
                      {tx(enNames,"گیتارکینگ آهنگ تو را می‌شنود و برگه‌ی اکورد کامل با کلید و تمپو تحویل می‌دهد — همه‌چیز آنلاین و در چند دقیقه.","Guitar King hears your song and delivers a complete chord sheet with key and tempo — all online, in a few minutes.")}
                    </p>
                    <div className="flex flex-wrap gap-x-7 gap-y-3 mt-6 text-sm">
                      {[tx(enNames,"فایل را آپلود کن","Upload the file"), tx(enNames,"گیتارکینگ گوش می‌دهد","Guitar King listens"), tx(enNames,"برگه‌ی اکورد آماده","Chord sheet ready")].map(
                        (s, i) => (
                          <span key={s} className="inline-flex items-center gap-2">
                            <i className="chord-latin w-6 h-6 rounded-full border border-primary/60 text-primary flex items-center justify-center text-[11px] font-black">
                              {i + 1}
                            </i>
                            {s}
                          </span>
                        )
                      )}
                    </div>
                    <div className="mt-7 rounded-xl bg-foreground/[0.05] border border-foreground/10 p-4 flex items-center gap-3 flex-wrap">
                      <span className="w-10 h-10 rounded-lg bg-primary/15 text-primary flex items-center justify-center shrink-0">
                        <Music2 className="w-5 h-5" aria-hidden />
                      </span>
                      <span className="text-sm leading-6 flex-1 min-w-40">
                        {tx(enNames,"نمونه‌ی آماده: امین قباد — «کو بهشتمون»","Ready sample: Amin Ghobad — “Koo Beheshtemoon”")}
                        <span className="block text-xs text-muted-foreground">
                          {tx(enNames,"تحلیل کامل شده توسط گیتارکینگ؛ بدون آپلود ببین و پخش کن","Fully analyzed by Guitar King; view and play it without uploading")}
                        </span>
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={loadDemo}
                        className="gk-btn gk-btn-red rounded-full"
                      >
                        {tx(enNames,"نمایش آکوردها","Show chords")}
                      </Button>
                    </div>
                  </div>
                  <div className="bg-card text-card-foreground rounded-2xl p-4 sm:p-5 shadow-2xl shadow-black/25">
                    <UploadZone onFile={handleFile} disabled={STATIC_DEPLOY} />
                    {STATIC_DEPLOY && (
                      <p className="text-xs text-muted-foreground text-center leading-6 mt-3">
                        {tx(enNames,"در نسخه‌ی استاتیک (GitHub Pages) پردازش اکوردنویس سروری در دسترس نیست؛ نمونه‌ی آماده را ببین یا برگه‌ی آکورد آهنگ‌ها را از آرشیو باز کن.","On the static build (GitHub Pages) server chord-writing is unavailable; open the ready sample or a song chord sheet from the archive.")}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* about */}
            <section id="about" className="max-w-3xl mx-auto px-4 pt-20 text-center rv">
              <h2 className="font-fantasy text-3xl sm:text-4xl">{tx(enNames,"درباره‌ی گیتار کینگ","About Guitar King")}</h2>
              <p className="text-muted-foreground mt-4 leading-8">
                {tx(enNames,"ما برای گیتاریست‌ها اکورد می‌نویسیم. هر آهنگی که منتشر شود، اکوردش را با گوشِ گیتارکینگ اینجا پیدا می‌کنی؛ و اگر آهنگ خودت را داری، گیتارکینگ برایت می‌نویسد. ساده، سریع و همیشه رایگان.","We write chords for guitarists. For every song released, you will find its chords here by Guitar King's ear; and if you have your own song, Guitar King writes them for you. Simple, fast and always free.")}
              </p>
            </section>

            {/* footer */}
            <footer className="mt-20 border-t bg-secondary/50">
              <div className="max-w-6xl mx-auto px-4 py-10 grid sm:grid-cols-3 gap-8 text-sm">
                <div>
                  <span className="flex items-center gap-2.5">
                    { }
                    <img src="emblem.svg" alt="" className="w-7 h-auto" aria-hidden />
                    <b className="font-display text-base tracking-wide">Guitar King</b>
                  </span>
                  <p className="text-muted-foreground mt-3 leading-7">
                    {tx(enNames,"مرجع اکورد آهنگ‌ها و اکوردنویس آنلاین برای جامعه‌ی گیتاریست‌های ایرانی.","Song chords and an online chord writer for the Iranian guitarist community.")}
                  </p>
                </div>
                <div>
                  <p className="font-bold mb-2.5">{tx(enNames,"بخش‌ها","Sections")}</p>
                  <ul className="space-y-1.5 text-muted-foreground">
                    <li><a href="#/chords" className="hover:text-primary transition-colors">{tx(enNames,"آرشیو اکوردها","Chord archive")}</a></li>
                    <li><a href="#/blog" className="hover:text-primary transition-colors">{tx(enNames,"وبلاگ و فهرست خواننده‌ها","Blog & artist index")}</a></li>
                    <li><a href="#/upload" className="hover:text-primary transition-colors">{tx(enNames,"آپلود آهنگ","Upload a song")}</a></li>
                    <li><a href="#about" className="hover:text-primary transition-colors">{tx(enNames,"درباره‌ی ما","About us")}</a></li>
                  </ul>
                </div>
                <div>
                  <p className="font-bold mb-2.5">{tx(enNames,"سبک‌ها","Genres")}</p>
                  <ul className="space-y-1.5 text-muted-foreground">
                    {GENRES.slice(1).map((g) => (
                      <li key={g}>
                        <a
                          href="#/chords"
                          onClick={() => setGenre(g as (typeof GENRES)[number])}
                          className="hover:text-primary transition-colors"
                        >
                          {tx(enNames,`اکوردهای ${g}`,`${genreEn(g)} chord(s)`)}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div
                aria-hidden
                className="font-display font-black text-center text-[13vw] leading-[1.15] pb-4 select-none text-transparent overflow-hidden [-webkit-text-stroke:1.2px_oklch(0.72_0.1_62/0.35)]"
              >
                Guitar King
              </div>
              <div className="border-t">
                <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
                  <p className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-primary" aria-hidden />
                    {tx(enNames,"حقوق آهنگ‌ها و پوسترها متعلق به صاحبان آن‌هاست.","Song and poster rights belong to their owners.")}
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
        <div role="dialog" aria-modal="true" aria-label={tx(enNames,"جستجو","Search")} className="gk-view fixed inset-0 z-[65] overflow-y-auto bg-background/97 backdrop-blur-xl">
          <div className="mx-auto max-w-2xl px-4 pb-24 pt-5">
            <div className="flex items-center gap-3">
              <label className="flex flex-1 items-center gap-3 rounded-full bg-foreground/[0.08] px-5 py-3.5 ring-1 ring-foreground/10 focus-within:ring-2 focus-within:ring-primary">
                <Search className="h-6 w-6 shrink-0 text-primary"/>
                <input autoFocus value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"){const first=SONGS.find(x=>(genre==="همه"||x.genre===genre)&&matchSong(x,query.trim()));if(first){setSearchOpen(false);openSong(first.slug);}}}} placeholder={tx(enNames,"آهنگ، خواننده یا کلید… مثلا Em","Song, artist or key… e.g. Em")} className="gk-search-input w-full bg-transparent text-lg outline-none placeholder:text-muted-foreground"/>
              </label>
              <button type="button" onClick={()=>setSearchOpen(false)} aria-label={tx(enNames,"بستن جستجو","Close search")} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full ring-1 ring-foreground/15"><X className="h-6 w-6"/></button>
            </div>
            <div className="mt-4 flex gap-2 overflow-x-auto gk-shelf pb-1">{GENRES.map(g=><button key={g} onClick={()=>setGenre(g)} className={cn("gk-chip shrink-0",genre===g&&"gk-chip-on")}>{enNames?genreEn(g):g}</button>)}</div>
            {(()=>{const q=query.trim();const list=SONGS.filter(x=>(genre==="همه"||x.genre===genre)&&matchSong(x,q));return list.length?<><div className="mt-5 space-y-1">{list.slice(0,12).map(song=><SongRow key={song.slug} song={song} liked={likes.includes(song.slug)} onLike={()=>toggleLike(song.slug)} onOpen={()=>{setSearchOpen(false);openSong(song.slug);}} onOpenArtist={(n)=>{setSearchOpen(false);openArtist(n);}}/>)}</div>{list.length>12&&<p className="mt-3 text-sm text-muted-foreground">{tx(enNames,`${list.length} نتیجه — جستجو رو دقیق‌تر کن.`,`${list.length} results — refine your search.`)}</p>}</>:<p className="py-16 text-center text-muted-foreground">{tx(enNames,"چیزی پیدا نشد؛ یه اسم دیگه امتحان کن.","Nothing found; try another name.")}</p>;})()}
          </div>
        </div>)}
      {keysOpen && (
        <div role="dialog" aria-modal="true" aria-label={tx(enNames,"کلیدهای میانبر","Keyboard shortcuts")} className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm" onClick={() => setKeysOpen(false)}>
          <div className="w-full max-w-sm rounded-2xl bg-card p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
            <h3 className="font-black text-lg">{tx(enNames,"کلیدهای میانبر","Keyboard shortcuts")}</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[["Space",tx(enNames,"پخش / توقف","Play / pause")],["← →",tx(enNames,"۵ ثانیه عقب / جلو","5 seconds back / forward")],["↑ ↓",tx(enNames,"صدا","Volume")],["M",tx(enNames,"بی‌صدا","Mute")],["+ −",tx(enNames,"تغییر گام","Transpose")],["0",tx(enNames,"گام اصلی","Original key")],["/",tx(enNames,"جستجو","Search")],["H",tx(enNames,"خانه","Home")],["L",tx(enNames,"کتابخانه / ۱۰ ثانیه جلو در برگه","Library / 10 seconds forward on the sheet")],["T",tx(enNames,"تم روشن / تاریک","Light / dark theme")],["?",tx(enNames,"همین راهنما","This guide")],["Esc",tx(enNames,"بستن","Close")]].map(([k,v]) => (
                <li key={k} className="flex items-center justify-between"><span>{v}</span><span className="gk-kbd">{k}</span></li>
              ))}
            </ul>
          </div>
        </div>
      )}
      {toast&&<div role="status" className="fixed bottom-24 left-1/2 z-[100] -translate-x-1/2 gk-glass rounded-full px-5 py-2.5 font-bold shadow-2xl lg:bottom-8">{toast}</div>}
      {/* ── mobile bottom nav (app feel) ── */}
      <nav className="fixed inset-x-0 bottom-0 z-50 grid h-16 grid-cols-5 gk-playerbar backdrop-blur lg:hidden" aria-label={tx(enNames,"ناوبری اصلی","Main navigation")}>
        {[{href:"#top",label:"خانه",labelEn:"Home",Icon:HomeIcon},{href:"#/search",label:"جستجو",labelEn:"Search",Icon:Search},{href:"#/chords",label:"آکوردها",labelEn:"Chords",Icon:Music2},{href:"#/upload",label:"آپلود",labelEn:"Upload",Icon:Plus},{href:"#/library",label:"کتابخانه",labelEn:"Library",Icon:Library}].map(({href,label,labelEn,Icon})=>(
          <a key={label} href={href} aria-current={((href==="#/chords"&&view==="/chords")||(href==="#/upload"&&view==="/upload")||(href==="#/library"&&view==="/library")||(href==="#top"&&!view))?"page":undefined} className={cn("flex flex-col items-center justify-center gap-0.5 text-[11px] font-bold",((href==="#/search"&&view==="/search")||(href==="#/chords"&&view==="/chords")||(href==="#/upload"&&view==="/upload")||(href==="#/library"&&view==="/library")||(href==="#top"&&!view))?"text-foreground":"text-muted-foreground")}>
            <Icon className="h-6 w-6" />{enNames?labelEn:label}
          </a>
        ))}
      </nav>
    </div>
  );
}

/* ── small components ─────────────────────────────────────────────────── */


function SongRow({song,liked,onLike,onOpen,onOpenArtist}:{song:SongEntry;liked:boolean;onLike:()=>void;onOpen:()=>void;onOpenArtist?:(n:string)=>void}){
  const enMode=useEnNames(); const en=enMode?homeEn(song):null;
  return <div draggable title={tx(enMode,"بکش و بنداز تو کتابخانه یا پوشه","Drag into your library or a folder")} onDragStart={(e)=>setGkDrag(e,{kind:"song",slug:song.slug})} className="group flex cursor-grab items-center gap-3 rounded-lg p-2 transition hover:bg-foreground/[0.07]">
    <button onClick={onOpen} aria-label={tx(enMode,`باز کردن آکورد ${song.title}`,`Open ${homeEn(song).title} chord(s)`)} className="relative shrink-0"><Poster song={song} className="h-12 w-12 rounded object-cover"/><span className="absolute inset-0 hidden items-center justify-center bg-black/50 group-hover:flex"><Play className="h-5 w-5 fill-white"/></span></button>
    <span className="min-w-0 flex-1"><button draggable onDragStart={(e)=>setGkDrag(e,{kind:"artist",name:song.artist})} onClick={()=>onOpenArtist?onOpenArtist(song.artist):onOpen()} className={(en?"font-magazine-artist text-[10px] font-bold ":"text-xs font-bold ")+"block max-w-full truncate text-start text-muted-foreground transition hover:text-primary hover:underline"}>{en?en.artist:song.artist}</button><button onClick={onOpen} className={(en?"font-magazine text-[17px] ":"")+"block max-w-full truncate text-start font-bold leading-6 transition hover:text-primary"}>{en?en.title:song.title}</button></span>
    <span className="chord-latin hidden rounded bg-foreground/10 px-2 py-0.5 text-xs font-black text-primary sm:block">{song.key}</span>
    <button onClick={onLike} aria-label={liked?tx(enMode,`حذف ${song.title} از پسندیده‌ها`,`Remove ${homeEn(song).title} from liked songs`):tx(enMode,`پسندیدن ${song.title}`,`Like ${homeEn(song).title}`)} aria-pressed={liked} className="flex h-11 w-11 items-center justify-center"><Heart className={cn("h-5 w-5",liked?"fill-primary text-primary":"text-muted-foreground opacity-0 group-hover:opacity-100")}/></button>
  </div>;
}
function Shelf({title,songs,likes,onLike,onOpen,more,onOpenArtist}:{title:string;songs:SongEntry[];likes:string[];onLike:(s:string)=>void;onOpen:(s:string)=>void;more?:string;onOpenArtist?:(n:string)=>void}){
  const enMode=useEnNames();
  const ref=useRef<HTMLDivElement>(null);
  if(!songs.length)return null;
  const scroll=(dir:number)=>ref.current?.scrollBy({left:dir*ref.current.clientWidth*0.8,behavior:"smooth"});
  return <section className="mx-auto max-w-6xl px-4 pt-9"><div className="flex items-end justify-between"><h2 className="text-2xl font-black hover:underline">{title}</h2><span className="flex items-center gap-2">{more&&<a href={more} className="text-sm font-bold text-muted-foreground hover:underline">{tx(enMode,"دیدن همه","See all")}</a>}<button type="button" aria-label={tx(enMode,"اسکرول به راست","Scroll right")} onClick={()=>scroll(1)} className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground/[0.07] text-lg transition hover:bg-foreground/15">›</button><button type="button" aria-label={tx(enMode,"اسکرول به چپ","Scroll left")} onClick={()=>scroll(-1)} className="flex h-9 w-9 items-center justify-center rounded-full bg-foreground/[0.07] text-lg transition hover:bg-foreground/15">‹</button></span></div>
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
  const enMode = useEnNames();
  const [err, setErr] = useState(false);
  if (err) {
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-gradient-to-br from-primary to-[oklch(0.32_0.13_25)]",
          className
        )}
        role="img"
        aria-label={tx(enMode,`پوستر ${song.title}`,`${homeEn(song).title} poster`)}
      >
        <span className="font-fantasy text-5xl text-white/95">{song.title.slice(0, 1)}</span>
      </div>
    );
  }
  return (
     
    <img
      src={songPoster(song)}
      alt={tx(enMode,`پوستر ${song.title} — ${song.artist}`,`${homeEn(song).title} poster — ${homeEn(song).artist}`)}
      loading="lazy"
      onError={() => setErr(true)}
      className={className}
    />
  );
}

function FeaturedCard({ song, onOpen }: { song: SongEntry; onOpen: () => void }) {
  const enMode = useEnNames();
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
              {tx(enMode,"ویژه","Featured")}
            </span>
          </div>

          <div>
            <p className="gk-overline text-[10px] text-primary">Chord of the Week</p>
            <h3 className="font-fantasy text-3xl sm:text-[40px] leading-[1.9] mt-1">
              {enMode?homeEn(song).title:song.title}
            </h3>

            {/* meta chips */}
            <div className="flex flex-wrap items-center gap-2 mt-3 text-xs">
              <span className="rounded-full bg-primary/10 text-primary font-bold px-3 py-1.5">
                {enMode?homeEn(song).artist:song.artist}
              </span>
              <span className="rounded-full border border-border bg-card px-3 py-1.5 text-muted-foreground">
                {tx(enMode,"کلید","Key")} <b className="chord-latin text-primary">{key}</b>
              </span>
              {song.tempo && (
                <span className="rounded-full border border-border bg-card px-3 py-1.5 text-muted-foreground">
                  {tx(enMode,"تمپو","Tempo")} <b className="chord-latin">{song.tempo}</b>
                </span>
              )}
              <span className="rounded-full border border-border bg-card px-3 py-1.5 text-muted-foreground">
                {song.source === "bot" ? tx(enMode,"شنیده‌ی گیتارکینگ","Heard by Guitar King") : tx(enMode,"برگه‌ی گیتارکینگ","Guitar King sheet")}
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
                  aria-label={tx(enMode,"گام پایین","Transpose down")}
                  onClick={() => setSemi((s) => Math.max(s - 1, -6))}
                >
                  −
                </Button>
                <span className="chord-latin font-black text-primary w-14 text-center">{key}</span>
                <Button
                  size="icon"
                  variant="ghost"
                  className="w-8 h-8 rounded-full hover:bg-primary/10 hover:text-primary"
                  aria-label={tx(enMode,"گام بالا","Transpose up")}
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
                  {tx(enMode,"بازگشت به گام اصلی","Back to original key")}
                </button>
              )}
              <Button size="sm" className="gk-btn gk-btn-red ms-auto px-6" onClick={onOpen}>
                {tx(enMode,"دیدن برگه‌ی کامل","See the full sheet")}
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
