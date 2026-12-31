"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Loader2,
  Music2,
  Home as HomeIcon,
  Library,
  Play,
  Search,
  Heart,
  ListMusic,
  Sparkles,
  Gauge,
  PenLine,
  UserRound,
  Sun,
  Moon,
  MonitorSmartphone,
  TriangleAlert,
  X,
  LayoutGrid,
  ChevronLeft,
  Info,
  Shield,
  Mail,
  Send,
} from "lucide-react";
import type { AnalysisResult } from "@/lib/types";
import dynamic from "next/dynamic";
import { HomeSkeleton, SongSkeleton, ArtistSkeleton, BlogSkeleton, PostSkeleton, LibrarySkeleton, AccountSkeleton, AnalyzingSkeleton, ChordsSkeleton, SearchSkeleton, StateSkeleton, TunerSkeleton, WriterSkeleton, StatsSkeleton, SourcesSkeleton } from "@/components/gk/skeleton";
import { StatePage, EmptyState, type StateKind } from "@/components/gk/state-view";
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
const TunerView = dynamic(() => import("@/components/gk/tuner-view").then(m => m.TunerView), { ssr: false, loading: () => <TunerSkeleton /> });
const WriterView = dynamic(() => import("@/components/gk/writer-view").then(m => m.WriterView), { ssr: false, loading: () => <WriterSkeleton /> });
const StatsView = dynamic(() => import("@/components/gk/stats-view").then(m => m.StatsView), { ssr: false, loading: () => <StatsSkeleton /> });
const SourcesView = dynamic(() => import("@/components/gk/sources-view").then(m => m.SourcesView), { ssr: false, loading: () => <SourcesSkeleton /> });
/* gk-v167 perf: player + desktop library sidebar are not needed for
   first paint/LCP on mobile; split them out of the initial bundle.
   They still mount automatically right after hydration. */
const LibrarySidebar = dynamic(() => import("@/components/gk/library-sidebar").then(m => m.LibrarySidebar), { ssr: false });
const MiniPlayer = dynamic(() => import("@/components/gk/mini-player").then(m => m.MiniPlayer), { ssr: false });
const MergedHomeButton = dynamic(() => import("@/components/gk/mini-player").then(m => m.MergedHomeButton), { ssr: false });
const MergedSeekBar = dynamic(() => import("@/components/gk/mini-player").then(m => m.MergedSeekBar), { ssr: false });
import { setPlayerDockMode, usePlayerDockMode } from "@/lib/player-dock";
import { usePlayerHasSong, usePlayerLongPaused } from "@/lib/player-store";
import { artistProfile, songPoster } from "@/lib/artists";
import {
  loadFolders, saveFolders, loadFollowedArtists, saveFollowedArtists, newFolderId, setGkDrag, getGkDrag, isGkDrag, installGkTouchDrag,
  type GkFolder, type GkDragPayload,
} from "@/lib/library";
import { groupByArtist } from "@/lib/artist-groups";
import { artistsOfSong, primaryArtist } from "@/lib/artist-credits";
import { getPost } from "@/lib/posts";
import { Button } from "@/components/ui/button";
import type { SongMeta } from "@/lib/songs-meta";
import { HOME_SONGS, HOME_ARTISTS, FEATURED_SLUG, FEATURED_ARTIST_COUNTS } from "@/lib/home-meta";
import { resolveSlug } from "@/lib/slug-aliases";
import { songPath, slugForPath } from "@/lib/song-paths";
import { gkGo, goSong, goArtist, songUrl, artistUrl } from "@/lib/nav";
import { ARTIST_PROFILES } from "@/lib/artists";
import { featuredForWeek, type FeaturedPick } from "@/lib/featured";
import type { SongEntry } from "@/lib/songs";
import { homeEn, homeArtistEn, setFullEnNames } from "@/lib/home-en";
import { useEnNames, setEnNames } from "@/lib/name-mode";
import { useMobileWallpaper, setMobileWallpaper } from "@/lib/wallpaper-mode";
import { tx, genreEn } from "@/lib/ui-text";
import { cn } from "@/lib/utils";

const DEMO_NAME = "Amin Ghobad - Koo Beheshtemoon.mp3";
const DEMO_URL = "demo/koo-beheshtemoon.mp3";

/* canonical URL of a static path; alias paths point at their real page.
   Related-song links live in the prerender HTML/footer only — no plain
   visible related section under the song page (Mohammad 2026-12-26). */
const canonicalPath = (pn: string) => {
  const genre = pn.match(/^\/genre\/([\w-]+)\/$/);
  if (genre) return `/category/${genre[1] === "fusion" ? "traditional" : genre[1]}/`;
  if (pn === "/chords/") return "/songs/";
  return /^\/(songs(\/page\/\d+)?|artists|categories|category\/[\w-]+|sources|about|contact|privacy|blog|tuner|search|library)\/$/.test(pn) ? pn : "/";
};

/* Internal clean-URL links navigate in-app (no full reload, player
   keeps playing); modified clicks keep native new-tab behaviour. */
const spa = (url: string) => (e: React.MouseEvent) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  e.preventDefault(); gkGo(url);
};

/* GitHub Pages (static) build: no server behind /api/analyze.
   NEXT_PUBLIC_STATIC is set only by `bun run build:pages`. */
const STATIC_DEPLOY = process.env.NEXT_PUBLIC_STATIC === "1";

type Phase = "idle" | "uploading" | "analyzing" | "done" | "error";
const GENRES = ["همه", "رپ", "پاپ", "سنتی، تلفیقی", "راک", "فولک"] as const;
/* gk-v168 perf: initial bundle carries only the home subset; the full
   820-song catalogue chunk loads after first paint (idle / first
   search-or-view interaction) and swaps in via loadCatalog(). */
let SONGS: SongMeta[] = HOME_SONGS;
let catalogLoaded = false;
let catalogPromise: Promise<void> | null = null;
const getSong = (slug: string) => SONGS.find((s) => s.slug === resolveSlug(slug));


/** search match: Persian/Arabic letters, ZWNJ and English names all count */
const normQ = (v: string) =>
  v.toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/آ/g, "ا")
    .replace(/[۰-۹]/g, (c) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(c)))
    .replace(/[\u200c\s'-]+/g, "");
const skelQ = (v: string) => normQ(v).replace(/[aeiou]/g, "");
const matchSong = (x: SongMeta, q: string) => {
  const tokens = q.split(/\s+/).map(normQ).filter(Boolean);
  if (!tokens.length) return true;
  const en = homeEn(x);
  const hay = [x.title, x.artist, ...artistsOfSong(x), en.title, en.artist, x.slug].map(normQ).join(" ");
  const haySkel = [en.title, en.artist, x.slug].map(skelQ).join(" ");
  return tokens.every(
    (n) => hay.includes(n) || normQ(x.key) === n ||
      (/^[a-z]{5,}$/.test(n) && skelQ(n).length >= 3 && haySkel.includes(skelQ(n)))
  );
};

/* ── singer search (Mohammad 2026-12-18): searching a singer's name —
   Persian, English or Finglish — returns the singer's own profile
   first, not only their songs. Finglish spellings vary (Shadmehr /
   Shadmhr), so long Latin tokens also match on a consonant skeleton. */
let ARTIST_GROUPS = groupByArtist(SONGS);
let ARTISTS_BY_COUNT = HOME_ARTISTS.map(([name, count, rep]) => {
  const song = HOME_SONGS.find((s) => s.slug === rep) ?? HOME_SONGS[0];
  return { name, songs: Array.from({ length: count }, () => song), keys: [song.key] };
});
const skel = (v: string) => normQ(v).replace(/[aeiou]/g, "");
const matchArtist = (name: string, q: string) => {
  const tokens = q.split(/\s+/).map(normQ).filter(Boolean);
  if (!tokens.length) return false;
  const prof = artistProfile(name);
  const hay = [name, homeArtistEn(name), prof?.slug ?? ""].map(normQ).join(" ");
  const haySkel = skel(homeArtistEn(name)) + " " + skel(prof?.slug ?? "");
  return tokens.every(
    (n) => hay.includes(n) || (/^[a-z]{5,}$/.test(n) && skel(n).length >= 3 && haySkel.includes(skel(n)))
  );
};
const artistResults = (q: string, genreFilter: string) => {
  const nq = normQ(q);
  return ARTIST_GROUPS.filter(
    (g) => matchArtist(g.name, q) && (genreFilter === "همه" || g.songs.some((x) => x.genre === genreFilter))
  ).sort((a, b) => {
    const rank = (g: (typeof ARTIST_GROUPS)[number]) =>
      normQ(g.name) === nq || normQ(homeArtistEn(g.name)) === nq ? 0
      : normQ(g.name).startsWith(nq) || normQ(homeArtistEn(g.name)).startsWith(nq) ? 1 : 2;
    return rank(a) - rank(b) || b.songs.length - a.songs.length;
  }).slice(0, 8);
};

/* chords-page categories (Mohammad 2026-12-18): the archive is almost
   all «پاپ», so genre alone made the page one flat list. Categories mix
   genre, key family, difficulty and the GuitareMan credit — each with
   its real count, in the site's glass-pill look. */
const CHORD_CATS: { id: string; fa: string; en: string; test: (s: SongMeta) => boolean }[] = [
  { id: "all", fa: "همه‌ی آکوردها", en: "All chords", test: () => true },
  { id: "new", fa: "تازه‌ها", en: "New", test: (s) => !!s.isNew },
  { id: "pop", fa: "پاپ", en: "Pop", test: (s) => s.genre === "پاپ" },
  { id: "folk", fa: "فولک", en: "Folk", test: (s) => s.genre === "فولک" },
  { id: "rock", fa: "راک", en: "Rock", test: (s) => s.genre === "راک" },
  { id: "traditional", fa: "سنتی، تلفیقی", en: "Traditional / Fusion", test: (s) => s.genre.includes("سنتی") },
  { id: "minor", fa: "گام مینور", en: "Minor keys", test: (s) => /m$/.test(s.key) },
  { id: "major", fa: "گام ماژور", en: "Major keys", test: (s) => !/m$/.test(s.key) },
  { id: "hard", fa: "سخت‌ترها", en: "Harder ones", test: (s) => s.difficulty === "سخت" },
  { id: "guitareman", fa: "آرشیو گیتارمن", en: "GuitareMan archive", test: (s) => s.credit?.name === "گیتارمن" },
];

/* Home has a clean URL (Mohammad 2026-12-19: «#top چیه تو آدرس؟»):
   no fragment at all — gitarking.ir/ — instead of gitarking.ir/#top.
   All views use clean History-API paths (/song/…, /library/); legacy
   #/… links are canonicalised to the clean path on arrival (gk-v142). pushState does not fire
   hashchange, so dispatch it for the router/analytics listeners. */
function goHomeClean() {
  if (window.location.hash || window.location.pathname !== "/") {
    window.history.pushState(null, "", "/");
    window.dispatchEvent(new Event("hashchange"));
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}


/* Yektanet placement. Two root causes kept it empty live (gk-v72..v77):
   1) The container only mounts after hydration + the font gate, i.e.
      AFTER the head rg.complete.js already scanned the DOM once, and
      SPA remounts are never rescanned. So on mount, if still empty,
      re-execute the rg script now that the div exists.
   2) The wrapper was h-0/overflow-hidden until filled — a zero-height
      hidden slot the ad script can treat as unavailable (chicken-and-
      egg). Keep it visible with a small reserved height while waiting,
      then collapse only after a grace period with no fill, so no empty
      black space remains if there is genuinely no ad. */
function YektanetAd({ id, className = "" }: { id: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [filled, setFilled] = useState(false);
  const [gaveUp, setGaveUp] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const check = () => setFilled(el.childNodes.length > 0);
    check();
    const mo = new MutationObserver(check);
    mo.observe(el, { childList: true, subtree: true });
    const rescan = window.setTimeout(() => {
      if (el.childNodes.length > 0) return;
      const r = new Date();
      const s = document.createElement("script");
      s.async = true;
      s.src = "https://cdn.yektanet.com/rg_woebegone/scripts_v3/GKPLKj7T/rg.complete.js?v=" +
        r.getFullYear().toString() + "0" + r.getMonth() + "0" + r.getDate() + "0" + r.getHours();
      document.head.appendChild(s);
    }, 600);
    const collapse = window.setTimeout(() => {
      if (el.childNodes.length === 0) setGaveUp(true);
    }, 10000);
    return () => { mo.disconnect(); window.clearTimeout(rescan); window.clearTimeout(collapse); };
  }, [id]);
  if (gaveUp && !filled) return null;
  return (
    <div role="complementary" aria-label="تبلیغات" className={(filled ? "my-10 " : "my-10 min-h-[90px] ") + className}>
      <div id={id} ref={ref} />
    </div>
  );
}

export default function Home() {
  const [phase, setPhase] = useState<Phase>("idle");
  /* پنل نویسندگی عمومی نیست: لینکش فقط برای مدیر/نویسنده تأییدشده */
  const [writerAccess, setWriterAccess] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  /* merged mini-player: nav top edge = seek bar, Home = play/pause */
  const dockMode = usePlayerDockMode();
  const mergedPlayer = dockMode === "merged";
  /* gk-v154: paused 60s -> Home icon returns to its slot (playing
     always keeps pause/play there); swipe-up on the nav still
     brings the player back either way (nav handlers below key off
     mergedPlayer, untouched). */
  const longPaused = usePlayerLongPaused();
  const playerHasSong = usePlayerHasSong();
  const navSwipeRef = useRef<{ y: number; t: number } | null>(null);
  const navSuppressClickRef = useRef(false);
  /* Stats are never public (Mohammad): /stats/ renders only for a
     server-verified admin; everyone else gets the not-found page. */
  const [isAdmin, setIsAdmin] = useState(false);
  useEffect(() => {
    /* gk-v167 perf: writer-db is admin-only; load it off the initial
       bundle. Role still comes only from server /auth/me (deduped);
       nothing forgeable in localStorage is trusted for writer UI. */
    let live = true;
    let check: (() => void) | undefined;
    import("@/lib/writer-db").then(({ cloudWriter, hasWriterAccess, verifyCloudWriter }) => {
      if (!live) return;
      check = () => { setWriterAccess(hasWriterAccess()); setIsAdmin(hasWriterAccess() && cloudWriter()?.role === "admin"); };
      check();
      if (localStorage.getItem("gk-token")) verifyCloudWriter().then(check).catch(() => {});
      window.addEventListener("hashchange", check);
      window.addEventListener("focus", check);
      window.addEventListener("storage", check);
      window.addEventListener("gk-writer-change", check);
    }).catch(() => {});
    return () => { live = false; if (check) { window.removeEventListener("hashchange", check); window.removeEventListener("focus", check); window.removeEventListener("storage", check); window.removeEventListener("gk-writer-change", check); } };
  }, []);
  const [uploadPct, setUploadPct] = useState(0);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");
  const [audioUrl, setAudioUrl] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [view, setView] = useState<string | null>(null);
  const [offline, setOffline] = useState(false);
  useEffect(() => { const sync = () => setOffline(!navigator.onLine); sync(); window.addEventListener("online", sync); window.addEventListener("offline", sync); return () => { window.removeEventListener("online", sync); window.removeEventListener("offline", sync); }; }, []);
  /* full song entry (lyrics/chords) loads lazily — the initial bundle
     only carries the lightweight catalog index (songs-meta) */
  const [fullSong, setFullSong] = useState<SongEntry | null>(null);
  useEffect(() => {
    if (!view?.startsWith("song:")) return;
    const slug = view.slice(5);
    if (fullSong?.slug === slug) return;
    let live = true;
    import("@/lib/songs").then((m) => { try { sessionStorage.removeItem("gk-chunk-retry"); } catch {} if (live) setFullSong(m.getSong(slug) ?? null); }).catch(() => { if (!live) return; if (document.querySelectorAll("audio").length && [...document.querySelectorAll("audio")].some(a=>!a.paused&&!a.ended)) return; try { const last = Number(sessionStorage.getItem("gk-chunk-retry") || 0); if (Date.now() - last < 20_000) return; sessionStorage.setItem("gk-chunk-retry", String(Date.now())); } catch {} const u = new URL(location.href); u.searchParams.set("gk-reload", String(Date.now())); location.replace(u.toString()); });
    return () => { live = false; };
  }, [view, fullSong?.slug]);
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
  const [chordsCat, setChordsCat] = useState("all");
  const [artistsExpanded, setArtistsExpanded] = useState(false);
  const [searchShown, setSearchShown] = useState(12);
  const [mounted, setMounted] = useState(false);
  /* Tab stacks (Mohammad 2026-12-25): each bottom-nav tab remembers
     the last page opened inside it. Open a chord from Home, go to
     Search, tap Home -> the chord is still there; tap Home again
     while already in the Home stack -> root Home. Same for every
     tab (Search/Tuner/Library/More, desktop sidebar too). */
  type GkTab = "home"|"search"|"tuner"|"library"|"more"|"chords"|"blog"|"account";
  const TAB_ROOT: Record<GkTab,string> = {home:"/",search:"/search/",tuner:"/tuner/",library:"/library/",more:"",chords:"/chords/",blog:"/blog/",account:"/account/"};
  const [activeTab,setActiveTab]=useState<GkTab>("home");
  const activeTabRef=useRef<GkTab>("home");
  const tabUrlRef=useRef<Partial<Record<GkTab,string>>>({});
  const tabScrollRef=useRef<Record<string,number>>({});
  const restoreScrollRef=useRef<number|null>(null);
  const setTab=(t:GkTab)=>{activeTabRef.current=t;setActiveTab(t);};
  const currentUrl=()=>window.location.pathname+window.location.search+window.location.hash;
  const navigateUrl=(url:string)=>{
    if(url===currentUrl())return;
    window.history.pushState(null,"",url);
    window.dispatchEvent(new Event("hashchange"));
  };
  const goTab=(t:GkTab)=>{
    setMoreOpen(false);
    const root=TAB_ROOT[t];
    if(t==="more"){
      if(activeTabRef.current==="more"&&tabUrlRef.current.more&&currentUrl()!==tabUrlRef.current.more){navigateUrl(tabUrlRef.current.more);return;}
      if(activeTabRef.current!=="more"&&tabUrlRef.current.more){setTab("more");restoreScrollRef.current=tabScrollRef.current[tabUrlRef.current.more]??0;navigateUrl(tabUrlRef.current.more);return;}
      setTab("more");setMoreOpen(true);return;
    }
    if(activeTabRef.current===t){
      /* second tap on the same tab: back to its root, fresh */
      tabUrlRef.current[t]=root;
      if(t==="home"){goHomeClean();}
      else if(t==="search"){setQuery("");setGenre("همه");setSearchShown(12);navigateUrl(root);}
      else if(t==="library"){setLibFilter("همه");setOpenFolderId(null);navigateUrl(root);}
      else if(t==="chords"){setGenre("همه");setChordsShown(24);setChordsCat("all");navigateUrl(root);}
      else navigateUrl(root);
      window.scrollTo({top:0,behavior:"smooth"});
      return;
    }
    setTab(t);
    const saved=tabUrlRef.current[t];
    if(saved&&saved!==currentUrl()){restoreScrollRef.current=tabScrollRef.current[saved]??0;navigateUrl(saved);}
    else if(!saved){navigateUrl(root);}
  };
  const onTabClick=(t:GkTab)=>(e:React.MouseEvent)=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();goTab(t);};

  /* Font gate (Mohammad 2026-12-19): the exact previous skeleton
     display stays until every webfont the UI uses has actually
     loaded, so page text never paints in a fallback font and then
     swaps. Only the timing changed: the shell (sidebar + header)
     renders complete from the first paint as before, and the shaped
     skeleton sits inside <main> where it always did — no full-page
     overlay hiding the sidebar. The gate lifts only when all faces
     below + document.fonts.ready settle; an 8s ceiling keeps a dead
     font CDN from trapping the site on the skeleton forever. */
  const [fontsReady, setFontsReady] = useState(false);
  useEffect(() => {
    let live = true;
    const reveal = () => { if (live) setFontsReady(true); };
    const ceiling = setTimeout(reveal, 900);
    if (!document.fonts?.load) { reveal(); return () => { live = false; clearTimeout(ceiling); }; }
    const fa = "گیتارکینگ آکورد ۱۲۳";
    const en = "GuitarKing Chords 123";
    /* Critical faces only (Lighthouse 2026-12-25: 671KB fonts, 13
       requests): other weights/families load on demand via swap. */
    /* gk-v168: gate only on Vazirmatn (body/hero). Gulzar/Cinzel are
       decorative; they swap in when ready instead of holding LCP. */
    const specs: Array<[string, string]> = [400, 900].map(
      (w): [string, string] => [`${w} 16px Vazirmatn`, fa]
    );
    void en;
    /* font CSS is render-blocking (layout.tsx), so every @font-face
       is already registered when this runs — no stylesheet race to
       wait out. Load each face explicitly; the gate lifts only
       after all of them settle, every load the same way. */
    Promise.allSettled(specs.map(([spec, text]) => document.fonts.load(spec, text)))
      .then(reveal, reveal);
    return () => { live = false; clearTimeout(ceiling); };
  }, []);
  /* gk-v170 perf: below-hero home sections (liked shelf, archive grid,
     artists, ad, footer) mount at idle, not in the first render long
     task. Placeholder reserves height so no CLS; content/features same. */
  const [belowReady, setBelowReady] = useState(false);
  useEffect(() => {
    if (!mounted || view || belowReady) return;
    let idle = 0;
    const go = () => setBelowReady(true);
    const timer = setTimeout(go, 900);
    if ("requestIdleCallback" in window) idle = window.requestIdleCallback(go, { timeout: 900 });
    const onScroll = () => { if (window.scrollY > 240) go(); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { clearTimeout(timer); if (idle) window.cancelIdleCallback(idle); window.removeEventListener("scroll", onScroll); };
  }, [mounted, view, belowReady]);
  const [, setCatalogTick] = useState(0);
  useEffect(() => {
    const loadCatalog = () => {
      if (catalogLoaded || catalogPromise) return;
      catalogPromise = import("@/lib/songs-meta").then((m) => {
        SONGS = m.SONGS_META;
        ARTIST_GROUPS = groupByArtist(SONGS);
        ARTISTS_BY_COUNT = [...ARTIST_GROUPS].sort(
          (a, b) => b.songs.length - a.songs.length || a.name.localeCompare(b.name, "fa")
        );
        setFullEnNames(m.EN_NAMES);
        catalogLoaded = true;
        setCatalogTick((t) => t + 1);
      }).catch(() => { catalogPromise = null; });
    };
    /* any non-home view or open search needs the full catalogue now */
    if (view || searchOpen) { loadCatalog(); return; }
    let idle = 0; const timer = setTimeout(loadCatalog, 1800);
    if ("requestIdleCallback" in window) idle = window.requestIdleCallback(loadCatalog, { timeout: 1800 });
    return () => { clearTimeout(timer); if (idle) window.cancelIdleCallback(idle); };
  }, [view, searchOpen]);
  const enNames = useEnNames();
  /* The static pages ship their content as real HTML (#gk-prerender,
     scripts/generate-seo.ts). Remove it only once the live view has its
     own heading, so a slow or failed chunk never leaves an empty page.
     Directory pages (/songs/ /artists/ /categories/ /category/* /blog/)
     too: the plain prerender list must not stay visible below the app
     UI once it has rendered (Mohammad 2026-12-26). */
  const prerenderUrl = useRef<string | null>(null);
  useEffect(() => {
    const el = document.getElementById("gk-prerender");
    const main = document.getElementById("main");
    if (!el || !main || !mounted) return; /* gk-v135: do not wait for font gate — prerender H1 + app H1 coexisted (duplicate H1 audit) */
    const url = window.location.pathname + window.location.hash;
    prerenderUrl.current ??= url;
    if (url !== prerenderUrl.current) { el.remove(); return; }
    const handOver = () => {
      if (!main.querySelector("h1")) return false;
      el.remove();
      return true;
    };
    if (handOver()) return;
    const mo = new MutationObserver(() => { if (handOver()) mo.disconnect(); });
    mo.observe(main, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, [view, mounted]);
  const mobileWallpaper = useMobileWallpaper();
  /* gk-v184: three-state theme (Mohammad 2026-12-31). Pref auto|light|dark;
     auto follows the phone, explicit light stays TRUE light even when the
     phone is in dark mode (only-light color-scheme + narrowed meta stop
     Android algorithmic darkening greying it), explicit dark stays dark.
     Existing saved light/dark keep meaning; unset/invalid = auto. */
  const [theme, setTheme] = useState<"auto"|"dark"|"light">("auto");
  const [resolvedTheme, setResolvedTheme] = useState<"dark"|"light">("dark");
  const applyTheme=useCallback((pref:"auto"|"dark"|"light")=>{
    const sysDark=typeof window!=="undefined"&&window.matchMedia("(prefers-color-scheme: dark)").matches;
    const resolved=pref==="auto"?(sysDark?"dark":"light"):pref;
    setTheme(pref); setResolvedTheme(resolved);
    const de=document.documentElement;
    de.dataset.gkTheme=pref; de.dataset.gkResolvedTheme=resolved;
    de.classList.toggle("light",resolved==="light");
    de.style.colorScheme="only "+resolved;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content",resolved==="light"?"#fbfaf8":"#620a0b");
    document.querySelector('meta[name="color-scheme"]')?.setAttribute("content",pref==="auto"?"light dark":"only "+resolved);
    return resolved;
  },[]);
  useEffect(()=>{
    const saved=localStorage.getItem("gk-theme");
    applyTheme(saved==="light"||saved==="dark"||saved==="auto"?saved:"auto");
    const mq=window.matchMedia("(prefers-color-scheme: dark)");
    const onSys=()=>{const s=localStorage.getItem("gk-theme");if(s!=="light"&&s!=="dark")applyTheme("auto");};
    mq.addEventListener?.("change",onSys);
    return ()=>mq.removeEventListener?.("change",onSys);
  },[applyTheme]);
  const setThemePref=useCallback((pref:"auto"|"dark"|"light")=>{
    localStorage.setItem("gk-theme",pref); applyTheme(pref);
  },[applyTheme]);
  /* header/keyboard toggle cycles auto -> light -> dark -> auto */
  const toggleTheme=useCallback(()=>{
    setThemePref(theme==="auto"?"light":theme==="light"?"dark":"auto");
  },[theme,setThemePref]);
  /* header sits over the singer wallpaper only near the top of song/artist
     pages; once scrolled past it, the surface behind is the theme page.
     Track that so the WHOLE header (logo, search, nav, buttons) flips
     together — white-on-light / dark-on-wallpaper both unreadable
     (Mohammad 2026-12-25 screenshots). */
  const [headerOnWall,setHeaderOnWall]=useState(false);
  useEffect(()=>{
    const sync=()=>{
      if(moreOpen){setHeaderOnWall(false);return;} // More page bg is the theme surface (gk-v154)
      const isSong=view?.startsWith("song:"), isArtist=view?.startsWith("artist:");
      if(!isSong&&!isArtist){setHeaderOnWall(false);return;}
      const desktop=window.innerWidth>=1024;
      /* Artist hero is ALWAYS a dark wallpaper/gradient (the mobile
         wallpaper setting only hides the SONG page wallpaper), so the
         header over it must be white even on mobile with that setting
         off — otherwise logo/icons are dark-on-dark (Mohammad
         2026-12-25 artist screenshot). Song page: only when its
         wallpaper is actually shown. */
      if(isSong&&!desktop&&!mobileWallpaper){setHeaderOnWall(false);return;}
      const wallH=isArtist?Math.max(window.innerHeight*0.96,740):Math.max(window.innerHeight*0.64,560);
      setHeaderOnWall(window.scrollY<wallH-300);
    };
    sync();window.addEventListener("scroll",sync,{passive:true});window.addEventListener("resize",sync);
    return ()=>{window.removeEventListener("scroll",sync);window.removeEventListener("resize",sync);};
  },[view,mobileWallpaper,moreOpen]);
  useEffect(()=>{/* shelves: wheel + drag + buttons, logical position so RTL/LTR both work */
    const rafs=new WeakMap<HTMLElement,number>(); const targets=new WeakMap<HTMLElement,number>();
    const sign=(el:HTMLElement)=>getComputedStyle(el).direction==="rtl"?-1:1;
    const maxPos=(el:HTMLElement)=>Math.max(0,el.scrollWidth-el.clientWidth);
    const pos=(el:HTMLElement)=>el.scrollLeft*sign(el);
    const setPos=(el:HTMLElement,v:number)=>{el.scrollLeft=Math.max(0,Math.min(maxPos(el),v))*sign(el);};
    const stop=(el:HTMLElement)=>{const r=rafs.get(el);if(r)cancelAnimationFrame(r);rafs.delete(el);targets.delete(el);el.classList.remove("gk-shelf-animating");};
    const animate=(el:HTMLElement)=>{if(rafs.has(el))return;el.classList.add("gk-shelf-animating");
      const step=()=>{const t=targets.get(el);if(t===undefined){rafs.delete(el);el.classList.remove("gk-shelf-animating");return;}
        const cur=pos(el),d=t-cur;
        if(Math.abs(d)<0.6){setPos(el,t);targets.delete(el);rafs.delete(el);el.classList.remove("gk-shelf-animating");return;}
        setPos(el,cur+d*0.24);rafs.set(el,requestAnimationFrame(step));};
      rafs.set(el,requestAnimationFrame(step));};
    const goTo=(el:HTMLElement,v:number)=>{targets.set(el,Math.max(0,Math.min(maxPos(el),v)));animate(el);};
    const onGo=(e:Event)=>{const d=(e as CustomEvent).detail as {el:HTMLElement,delta:number};if(d?.el)goTo(d.el,(targets.get(d.el)??pos(d.el))+d.delta);};
    document.addEventListener("gk-shelf-go",onGo);
    const onWheel=(e:WheelEvent)=>{const shelf=(e.target as HTMLElement).closest?.(".gk-shelf") as HTMLElement|null;
      if(!shelf||maxPos(shelf)<=0)return;
      const unit=e.deltaMode===1?33:e.deltaMode===2?shelf.clientWidth:1;
      const dx=e.deltaX*unit, dy=e.deltaY*unit;
      /* vertical wheel always scrolls the page; only a horizontal wheel moves the shelf */
      if(Math.abs(dx)<=Math.abs(dy))return;
      const delta=dx;
      if(!delta)return;
      const cur=targets.get(shelf)??pos(shelf);
      const next=Math.max(0,Math.min(maxPos(shelf),cur+delta));
      if(next===cur)return; /* at an end: let the page scroll */
      e.preventDefault();goTo(shelf,next);};
    document.addEventListener("wheel",onWheel,{passive:false});
    let drag:{shelf:HTMLElement,x:number,start:number,moved:boolean,vel:number,lastX:number,lastT:number}|null=null;
    const onDown=(e:PointerEvent)=>{if(e.pointerType!=="mouse"||e.button!==0)return;const shelf=(e.target as HTMLElement).closest?.(".gk-shelf") as HTMLElement|null;if(!shelf||maxPos(shelf)<=0)return;stop(shelf);drag={shelf,x:e.clientX,start:pos(shelf),moved:false,vel:0,lastX:e.clientX,lastT:performance.now()};};
    const onMove=(e:PointerEvent)=>{if(!drag)return;const dx=e.clientX-drag.x;if(Math.abs(dx)>6&&!drag.moved){drag.moved=true;drag.shelf.classList.add("gk-shelf-dragging");}if(!drag.moved)return;const now=performance.now();drag.vel=(e.clientX-drag.lastX)/Math.max(1,now-drag.lastT);drag.lastX=e.clientX;drag.lastT=now;setPos(drag.shelf,drag.start-dx*sign(drag.shelf));e.preventDefault();};
    const onUp=()=>{if(!drag)return;const d=drag;drag=null;d.shelf.classList.remove("gk-shelf-dragging");if(!d.moved)return;
      const suppress=(ev:Event)=>{ev.preventDefault();ev.stopPropagation();};document.addEventListener("click",suppress,{capture:true,once:true});setTimeout(()=>document.removeEventListener("click",suppress,true),50);
      let v=-d.vel*16*sign(d.shelf);const glide=()=>{if(Math.abs(v)<0.4){rafs.delete(d.shelf);return;}setPos(d.shelf,pos(d.shelf)+v);v*=0.94;rafs.set(d.shelf,requestAnimationFrame(glide));};
      if(Math.abs(v)>=0.4)rafs.set(d.shelf,requestAnimationFrame(glide));};
    document.addEventListener("pointerdown",onDown);document.addEventListener("pointermove",onMove,{passive:false});document.addEventListener("pointerup",onUp);document.addEventListener("pointercancel",onUp);
    return ()=>{document.removeEventListener("gk-shelf-go",onGo);document.removeEventListener("wheel",onWheel);document.removeEventListener("pointerdown",onDown);document.removeEventListener("pointermove",onMove);document.removeEventListener("pointerup",onUp);document.removeEventListener("pointercancel",onUp);};},[]);
  useEffect(()=>{const arr=(k:string)=>{try{const v=JSON.parse(localStorage.getItem(k)||"[]");return Array.isArray(v)?v.filter((x):x is string=>typeof x==="string"):[];}catch{return[];}};setLikes([...new Set(arr("gk-likes").map(resolveSlug))]);setRecent([...new Set(arr("gk-recent").map(resolveSlug))]);setFolders(loadFolders());setFollowedArtists(loadFollowedArtists());},[]);
  const createFolder=useCallback((name:string)=>{const f:GkFolder={id:newFolderId(),name,songs:[],createdAt:Date.now()};setFolders(prev=>{const n=[f,...prev];saveFolders(n);return n;});return f;},[]);
  const renameFolder=useCallback((id:string,name:string)=>{setFolders(prev=>{const n=prev.map(f=>f.id===id?{...f,name}:f);saveFolders(n);return n;});},[]);
  const deleteFolder=useCallback((id:string)=>{setFolders(prev=>{const n=prev.filter(f=>f.id!==id);saveFolders(n);return n;});setOpenFolderId(cur=>cur===id?null:cur);},[]);
  const toggleSongInFolder=useCallback((folderId:string,slug:string)=>{setFolders(prev=>{const n=prev.map(f=>f.id===folderId?{...f,songs:f.songs.includes(slug)?f.songs.filter(x=>x!==slug):[...f.songs,slug]}:f);saveFolders(n);return n;});},[]);
  const toggleArtist=useCallback((name:string)=>{setFollowedArtists(prev=>{const n=prev.includes(name)?prev.filter(x=>x!==name):[name,...prev];saveFollowedArtists(n);return n;});},[]);
  const toggleLike=useCallback((slug:string)=>{setLikes(prev=>{const n=prev.includes(slug)?prev.filter(x=>x!==slug):[slug,...prev];try{localStorage.setItem("gk-likes",JSON.stringify(n));}catch{}return n;});},[]);
  /* cross-tab sync: a like/folder change in another tab must not be
     overwritten by this tab's stale state */
  useEffect(()=>{const onStorage=(e:StorageEvent)=>{const arr=(v:string|null)=>{try{const a=JSON.parse(v||"[]");return Array.isArray(a)?a.filter((x):x is string=>typeof x==="string"):[];}catch{return[];}};
    if(e.key==="gk-likes")setLikes([...new Set(arr(e.newValue).map(resolveSlug))]);
    else if(e.key==="gk-recent")setRecent([...new Set(arr(e.newValue).map(resolveSlug))]);
    else if(e.key==="gk-folders")setFolders(loadFolders());
    else if(e.key==="gk-followed-artists")setFollowedArtists(loadFollowedArtists());};
    window.addEventListener("storage",onStorage);return ()=>window.removeEventListener("storage",onStorage);},[]);
  /* search + chords state lives in the URL (refresh/share/back) */
  useEffect(()=>{if(!mounted)return;
    if(view==="/search"){const sp=new URLSearchParams();if(query.trim())sp.set("q",query.trim());
      const gSlug:Record<string,string>={"پاپ":"pop","فولک":"folk","راک":"rock","سنتی، تلفیقی":"traditional"};
      if(genre!=="همه"&&gSlug[genre])sp.set("genre",gSlug[genre]);
      const next="/search/"+(sp.toString()?"?"+sp.toString():"");
      if(window.location.pathname+window.location.search!==next)window.history.replaceState(null,"",next);}
    else if(view==="/chords"&&window.location.pathname.startsWith("/chords")){
      const next="/chords/"+(chordsCat!=="all"?"?cat="+chordsCat:"");
      if(window.location.pathname+window.location.search!==next)window.history.replaceState(null,"",next);}
  },[mounted,view,query,genre,chordsCat]);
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
  const followArtist=useCallback((name:string)=>{
    const was=followedArtists.includes(name);
    toggleArtist(name);
    showToast(was
      ? tx(enNames,`${name} از کتابخانه‌ت حذف شد`,`${homeArtistEn(name)} removed from your library`)
      : tx(enNames,`${name} به کتابخانه‌ت اضافه شد ✓`,`${homeArtistEn(name)} added to your library ✓`));
  },[followedArtists,toggleArtist,showToast,enNames]);
  /* gk-v171 mobile drag-to-library (Mohammad): drop on the bottom-nav
     Library item opens a chooser — Favorite / folder / new folder.
     Folders hold songs; an artist drop = follow (favorite), folders
     are song-only in the data model. */
  const [dropChoice,setDropChoice]=useState<GkDragPayload|null>(null);
  const [dropFolderName,setDropFolderName]=useState("");
  useEffect(()=>installGkTouchDrag((p)=>{setDropFolderName("");setDropChoice(p);}),[]);
  const xhrRef = useRef<XMLHttpRequest | null>(null);

  /* dropping a file outside the zone must not open it / lose the app */
  useEffect(() => {
    const pd = (e: DragEvent) => e.preventDefault();
    window.addEventListener("dragover", pd);
    window.addEventListener("drop", pd);
    return () => { window.removeEventListener("dragover", pd); window.removeEventListener("drop", pd); };
  }, []);

  /* ── clean-path view switching; legacy #/… canonicalised ── */
  useEffect(() => {
    const onScroll=()=>{tabScrollRef.current[currentUrl()]=window.scrollY;};
    window.addEventListener("scroll",onScroll,{passive:true});
    return ()=>window.removeEventListener("scroll",onScroll);
  },[]);
  useEffect(() => { if(mounted) tabUrlRef.current[activeTabRef.current]=currentUrl(); },[view,mounted]);
  useEffect(() => {
    const apply = () => {
      let h = window.location.hash;
      /* bare hash anchors clicked from a clean /song/…/ or /artist/…/
         page would otherwise leave /song/<a>/<t>/#/chords in the URL */
      if (h.startsWith("#/") && window.location.pathname !== "/")
        window.history.replaceState(null, "", "/" + h);
      if (h === "#main" && /^\/(song|artist)\//.test(window.location.pathname)) h = "";
      setSearchOpen(false); setMoreOpen(false); setKeysOpen(false);
      /* Clean canonical paths (SEO): /song/<artist>/<title>/ and
         /artist/<slug>/ are final URLs — the static page at that
         path IS the app shell with unique title/meta/canonical. */
      const pn = window.location.pathname;
      let pm: RegExpMatchArray | null;
      if (!h && (pm = pn.match(/^\/song\/([\w-]+(?:\/[\w-]+)?)\/?$/))) {
        const resolved = pm[1].includes("/") ? (slugForPath(pm[1]) ?? "") : resolveSlug(pm[1]);
        if (resolved && getSong(resolved)) {
          if (songPath(resolved) !== pm[1]) window.history.replaceState(null, "", `/song/${songPath(resolved)}/${window.location.search}`);
          setView(`song:${resolved}`); setMounted(true); return;
        }
        setView("/notfound:song"); setMounted(true); return;
      }
      if (!h && (pm = pn.match(/^\/artist\/([\w-]+)\/?$/))) {
        const name = Object.keys(ARTIST_PROFILES).find((n) => ARTIST_PROFILES[n].slug === pm![1]);
        if (name && groupByArtist(SONGS).some((g) => g.name === name)) { setView(`artist:${name}`); setMounted(true); return; }
        setView("/notfound:artist"); setMounted(true); return;
      }
      if (!h && (pm = pn.match(/^\/category\/([\w-]+)\/?$/))) {
        const cat = pm[1] === "fusion" ? "traditional" : pm[1];
        if (CHORD_CATS.some((c) => c.id === cat)) setChordsCat(cat);
        setView("/chords"); setMounted(true); return;
      }
      if (!h && /^\/(songs|categories)(\/|$)/.test(pn)) { setView("/chords"); setMounted(true); return; }
      if (!h && /^\/(blog|artists)\/?$/.test(pn)) { setView("/blog"); setMounted(true); return; }
      if (!h && (pm = pn.match(/^\/blog\/([\w-]+)\/?$/))) { setView(getPost(pm[1]) ? `post:${pm[1]}` : "/notfound:post"); setMounted(true); return; }
      if (!h && (pm = pn.match(/^\/(tuner|chords|search|library|account|writer|stats)\/?$/))) {
        const sp = new URLSearchParams(window.location.search);
        if (pm[1] === "search") { setQuery(sp.get("q") ?? "");
          const gFa: Record<string,string> = { pop: "پاپ", folk: "فولک", rock: "راک", traditional: "سنتی، تلفیقی" };
          const g = gFa[sp.get("genre") ?? ""] ?? sp.get("genre") ?? "همه";
          setGenre((GENRES as readonly string[]).includes(g) ? (g as (typeof GENRES)[number]) : "همه"); }
        if (pm[1] === "chords") { const cat = sp.get("cat"); setChordsCat(cat && CHORD_CATS.some((c) => c.id === cat) ? cat : "all"); }
        setView(`/${pm[1]}`); setMounted(true); return; }
      if (!h && (pm = pn.match(/^\/genre\/([\w-]+)\/?$/))) {
        const cat = pm[1] === "fusion" ? "traditional" : pm[1];
        if (CHORD_CATS.some((c) => c.id === cat)) setChordsCat(cat);
        setView("/chords"); setMounted(true); return;
      }
      if (!h && /^\/(sources|about|contact|privacy)\/?$/.test(pn)) { setView("/" + pn.replace(/\//g, "")); setMounted(true); return; }
      if (!h && pn !== "/" && pn !== "/index.html" && /^\/[\w\-/]+\/?$/.test(pn)) { setView("/notfound:page"); setMounted(true); return; }
      /* legacy home links (/#top) land on the clean home URL */
      const wasTop = h === "#top";
      if (wasTop) {
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
        h = "";
      }
      /* Legacy #/… inbound links: rewrite to the clean path first,
         then fall through to the clean-path parser on re-entry. */
      if (h.startsWith("#/")) {
        const legacy = h.slice(1);
        const clean = legacy.startsWith("/post/") ? "/blog/" + legacy.slice(6).replace(/\/?$/, "/")
          : legacy === "/guitareman" ? "/blog/guitareman/"
          : legacy === "/artists" || legacy.startsWith("/artists?") ? "/blog/"
          : legacy.replace(/^\/(search|tuner|library|chords|blog|account|writer|sources|about|contact|privacy|stats)(\?|$)/, "/$1/$2");
        if (!clean.startsWith("/song/") && !clean.startsWith("/artist/")) {
          window.history.replaceState(null, "", clean);
          h = "";
          apply();
          return;
        }
      }
      let v: string | null = null;
      let m: RegExpMatchArray | null;
      if ((m = h.match(/^#\/song\/([\w-]+(?:\/[\w-]+)?)(\?.*)?$/))) {
        /* hierarchical song/<artist>/<title>; legacy single-segment
           slugs (title-artist and opaque archive codes) canonicalise */
        const resolved = m[1].includes("/") ? (slugForPath(m[1]) ?? "") : resolveSlug(m[1]);
        if (resolved && getSong(resolved) && songPath(resolved) !== m[1]) {
          window.history.replaceState(null, "", `/song/${songPath(resolved)}/${(m[2] ?? "").replace("?", "?")}`);
          h = window.location.hash;
        }
        if (resolved && getSong(resolved)) window.history.replaceState(null, "", `/song/${songPath(resolved)}/${m[2] ?? ""}`);
        v = resolved && getSong(resolved) ? `song:${resolved}` : "/notfound:song";
      } else if ((m = h.match(/^#\/post\/([\w-]+)$/))) {
        v = getPost(m[1]) ? `post:${m[1]}` : "/notfound:post";
      } else if ((m = h.match(/^#\/artist\/(.+)$/))) {
        let name = m[1];
        try { name = decodeURIComponent(m[1]); } catch { /* malformed % escape: keep raw, no match */ }
        /* old combined-credit artist links land on the first singer */
        const resolved = primaryArtist(name);
        if (resolved !== name)
          window.history.replaceState(null, "", artistUrl(resolved));
        if (groupByArtist(SONGS).some((g) => g.name === resolved)) window.history.replaceState(null, "", artistUrl(resolved));
        v = groupByArtist(SONGS).some((g) => g.name === resolved)
          ? `artist:${resolved}`
          : "/notfound:artist";
      } else if (h === "#/search" || h.startsWith("#/search?")) { v = "/search";
        const sp = new URLSearchParams(h.includes("?") ? h.slice(h.indexOf("?") + 1) : "");
        setQuery(sp.get("q") ?? "");
        const gFa: Record<string,string> = { pop: "پاپ", folk: "فولک", rock: "راک", traditional: "سنتی، تلفیقی" };
        const g = gFa[sp.get("genre") ?? ""] ?? sp.get("genre") ?? "همه";
        setGenre((GENRES as readonly string[]).includes(g) ? (g as (typeof GENRES)[number]) : "همه");
      } else if (h === "#/library" || h.startsWith("#/library?")) { v = "/library";
      } else if (h === "#/account" || h.startsWith("#/account?")) { v = "/account";
      } else if (h === "#/chords" || h.startsWith("#/chords?")) { v = "/chords";
        const cat = new URLSearchParams(h.includes("?") ? h.slice(h.indexOf("?") + 1) : "").get("cat");
        setChordsCat(cat && CHORD_CATS.some((c) => c.id === cat) ? cat : "all");
      } else if (h === "#/tuner" || h.startsWith("#/tuner?")) { v = "/tuner";
      } else if (h === "#/writer" || h.startsWith("#/writer?")) { v = "/writer";
      } else if (h === "#/stats" || h.startsWith("#/stats?")) { v = "/stats";
      } else if (h === "#/sources" || h.startsWith("#/sources?")) { v = "/sources";
      } else if (/^#\/(about|contact|privacy)(\?.*)?$/.test(h)) { v = h.slice(1).split("?")[0];
      } else if (h === "#/upload") { v = "/notfound:page"; /* upload temporarily removed (Mohammad 2026-12-18) */
      } else if (h === "#/guitareman") { v = "post:guitareman";
      } else if (h === "#/blog" || h.startsWith("#/blog?") || h === "#/artists" || h.startsWith("#/artists?")) {
        /* artists are indexed inside the blog now — old links land there */
        v = "/blog";
      } else if (h.startsWith("#/")) {
        v = "/notfound:page";
      }
      if (h === "#main") { setMounted(true); return; }
      setView(v); setMounted(true);
      /* any explicit navigation is an exit from the analyzer flow —
         view links AND home anchors (#archive/#bot…) alike;
         previously the results view trapped the user with no way back */
      if (v || wasTop || ["#featured", "#archive", "#bot", "#about"].includes(h)) {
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
    { const h0=window.location.hash || "#"+window.location.pathname.replace(/\/$/,"");
      const t0:GkTab = h0.startsWith("#/search")?"search":h0==="#/tuner"?"tuner":h0==="#/library"?"library":h0.startsWith("#/chords")?"chords":h0.startsWith("#/blog")||h0.startsWith("#/post/")?"blog":h0==="#/account"?"account":"home";
      setTab(t0); tabUrlRef.current[t0]=currentUrl(); }
    apply();
    window.addEventListener("hashchange", apply);
    window.addEventListener("popstate", apply);
    return () => { window.removeEventListener("hashchange", apply); window.removeEventListener("popstate", apply); };
  }, []);

  useEffect(() => {
    /* EN mode is a full LTR UI (Mohammad: every term English) — without
       this, headings/menus stayed right-aligned RTL in EN. Persian
       lyric/blog-body containers pin dir="rtl" themselves. */
    document.documentElement.dir = enNames ? "ltr" : "rtl";
    document.documentElement.lang = enNames ? "en" : "fa";
    document.documentElement.classList.remove("gk-prelang"); (window as unknown as { __gkAppReady?: boolean }).__gkAppReady = true; window.dispatchEvent(new Event("gk-app-ready"));
    if (view) { const rs=restoreScrollRef.current; restoreScrollRef.current=null;
      if(rs!==null){ requestAnimationFrame(()=>window.scrollTo({top:rs})); setTimeout(()=>window.scrollTo({top:rs}),350); }
      else window.scrollTo({ top: 0 }); }
    /* Keep the static page's specific title after hydration (SEO):
       song/artist titles match scripts/generate-seo.ts exactly in FA,
       instead of reverting to the generic home title. view===null is
       the pre-router mount: never stamp the generic title over the
       static song/artist title the shell shipped with. Next's head
       management also re-applies the layout metadata title during
       hydration, so re-assert the desired title whenever it changes
       underneath us (observer below) — that was the live bug where
       clean song URLs ended up with the generic home title. */
    /* Static SEO list pages keep their unique generate-seo title after
       hydration (audit 2026-12-24: categories, songs, artists,
       category and sources pages all rendered the generic chords/home
       title). view===null is home OR pre-router mount: preserve the
       shipped title then, but still run dedupe below — home rendered
       two og:url tags because this effect used to return early. */
    const pn0 = window.location.pathname;
    const staticTitle = window.location.hash ? null
      : pn0 === "/categories/" ? "دسته‌بندی آکوردها بر اساس ژانر | گیتارکینگ"
      : pn0 === "/artists/" ? "فهرست خواننده‌ها و آکوردهایشان | گیتارکینگ"
      : pn0 === "/sources/" ? "منابع و حقوق | گیتارکینگ"
      : pn0 === "/about/" ? "درباره‌ی گیتارکینگ | گیتارکینگ"
      : pn0 === "/contact/" ? "تماس با گیتارکینگ | گیتارکینگ"
      : pn0 === "/privacy/" ? "حریم خصوصی | گیتارکینگ"
      : pn0 === "/tuner/" ? "تیونر آنلاین گیتار؛ کوک گیتار با میکروفون | گیتارکینگ"
      : pn0 === "/blog/" ? "وبلاگ گیتارکینگ؛ آموزش گیتار و آکورد"
      : view?.startsWith("post:") && getPost(view.slice(5)) ? `${getPost(view.slice(5))!.title} | گیتارکینگ`
      : /^\/songs\/$/.test(pn0) ? "فهرست آکورد آهنگ‌های فارسی | گیتارکینگ"
      : /^\/songs\/page\/(\d+)\/$/.test(pn0) ? `فهرست آکورد آهنگ‌های فارسی — صفحه ${pn0.match(/(\d+)/)![1]} | گیتارکینگ`
      : /^\/category\/([\w-]+)\/$/.test(pn0) ? `آکورد آهنگ‌های ${({pop:"پاپ",folk:"فولک",rock:"راک",traditional:"سنتی",fusion:"تلفیقی"} as Record<string,string>)[pn0.split("/")[2]] ?? ""} | گیتارکینگ`
      : null;
    const desiredTitle = view === null ? document.title
      : staticTitle && !enNames ? staticTitle
      : view?.startsWith("song:")
      ? (()=>{const sg=getSong(view.slice(5));return sg?(enNames?`${homeEn(sg).title} chords by ${homeEn(sg).artist} | GuitarKing`:`آکورد آهنگ ${sg.title} از ${sg.artist} | گیتارکینگ`):"GuitarKing";})()
      : view?.startsWith("artist:")
        ? (enNames?`${homeArtistEn(view.slice(7))} chords | GuitarKing`:`آکوردهای ${view.slice(7)} | گیتارکینگ`)
      : view === "/search"
        ? tx(enNames,"جستجو | GuitarKing","Search | GuitarKing")
        : view === "/account"
          ? tx(enNames,"پنل کاربری | GuitarKing","Your account | GuitarKing")
        : view === "/library"
          ? tx(enNames,"کتابخانه‌ی تو | GuitarKing","Your library | GuitarKing")
          : view === "/chords"
            ? tx(enNames,"همه‌ی آکوردها | GuitarKing","All chords | GuitarKing")
          : view === "/tuner"
            ? tx(enNames,"کوک گیتار | GuitarKing","Guitar Tuner | GuitarKing")
          : view === "/writer"
            ? tx(enNames,"پنل نویسندگی | GuitarKing","Writer panel | GuitarKing")
          : view === "/stats"
            ? tx(enNames,"آمار بازدید | GuitarKing","Visit statistics | GuitarKing")
            : view === "/upload"
              ? tx(enNames,"آپلود آهنگ | GuitarKing","Upload a song | GuitarKing")
            : view?.startsWith("/notfound")
              ? tx(enNames,"پیدا نشد | GuitarKing","Not found | GuitarKing")
          : view === "/about"
            ? tx(enNames,"درباره‌ی گیتارکینگ | گیتارکینگ","About | GuitarKing")
          : view === "/contact"
            ? tx(enNames,"تماس با گیتارکینگ | گیتارکینگ","Contact | GuitarKing")
          : view === "/privacy"
            ? tx(enNames,"حریم خصوصی | گیتارکینگ","Privacy | GuitarKing")
          : view === "/blog" || view?.startsWith("post:")
            ? tx(enNames,"وبلاگ | GuitarKing","Blog | GuitarKing")
            : tx(enNames,"گیتارکینگ | آکورد گیتار آهنگ‌های فارسی — GuitarKing","GuitarKing | Persian Guitar Chords");
    /* Same Next head reconciliation also drops the static page's
       self-referencing canonical (Search Console live test
       2026-12-24: rendered canonical = None on clean song URLs,
       while initial HTML was correct). Re-assert canonical +
       og:url/og:title for the current view, exactly like title. */
    const desiredCanonical = view === null
      ? (document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href ?? "https://gitarking.ir/")
      : "https://gitarking.ir" + (
      view?.startsWith("song:") ? songUrl(view.slice(5))
      : view?.startsWith("artist:") ? artistUrl(view.slice(7))
      : view?.startsWith("post:") ? `/blog/${view.slice(5)}/`
      : canonicalPath(window.location.pathname));
    const applyTitle = () => {
      if (document.title !== desiredTitle) document.title = desiredTitle;
      /* Hydration appends a SECOND set of layout metadata (home
         canonical/og/description) beside the static page's own —
         rendered DOM had two conflicting canonicals and Google
         ignored both (live test canonical=None, 2026-12-24).
         Keep exactly one of each: the first (static page's), with
         the desired value; drop every duplicate React re-adds. */
      const dedupe = <T extends Element>(sel: string) => {
        const els = [...document.querySelectorAll<T>(sel)];
        els.slice(1).forEach((e) => e.remove());
        return els[0];
      };
      let link = dedupe<HTMLLinkElement>('link[rel="canonical"]');
      if (!link) { link = document.createElement("link"); link.rel = "canonical"; document.head.appendChild(link); }
      if (link.href !== desiredCanonical) link.href = desiredCanonical;
      const ogUrl = dedupe<HTMLMetaElement>('meta[property="og:url"]');
      if (ogUrl && ogUrl.content !== desiredCanonical) ogUrl.content = desiredCanonical;
      const ogTitle = dedupe<HTMLMetaElement>('meta[property="og:title"]');
      if (ogTitle && ogTitle.content !== desiredTitle) ogTitle.content = desiredTitle;
      dedupe<HTMLMetaElement>('meta[name="description"]');
      /* Library/search ship a static noindex robots meta, then
         hydration appends the layout's index,follow beside it —
         two conflicting robots tags. Keep exactly one of each,
         with the value for the current view (SPA-navigating away
         from library/search restores index,follow). */
      const noindex = view === "/library" || view === "/search";
      const robots = dedupe<HTMLMetaElement>('meta[name="robots"]');
      const robotsVal = noindex ? "noindex, follow" : "index, follow";
      /* Guarded: assigning the SAME content still fires the head
         MutationObserver below, which re-runs applyTitle, which
         assigns again — an infinite microtask loop that froze the
         main thread on gk-v131 (site stuck loading). */
      if (robots && robots.content !== robotsVal) robots.content = robotsVal;
      const googlebot = dedupe<HTMLMetaElement>('meta[name="googlebot"]');
      const googlebotVal = noindex ? "noindex, follow" : "index, follow, max-image-preview:large, max-snippet:-1";
      if (googlebot && googlebot.content !== googlebotVal) googlebot.content = googlebotVal;
    };
    applyTitle();
    const raf = requestAnimationFrame(applyTitle);
    const timers = [setTimeout(applyTitle, 300), setTimeout(applyTitle, 1200)];
    const mo = new MutationObserver(applyTitle);
    mo.observe(document.head, { childList: true, subtree: true, attributes: true, attributeFilter: ["href", "content"] });
    return () => { cancelAnimationFrame(raf); timers.forEach(clearTimeout); mo.disconnect(); };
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
    const scan = (root: ParentNode = document) => root.querySelectorAll(".rv:not(.on)").forEach((el) => io.observe(el));
    scan();
    const mo = new MutationObserver((muts) => {
      for (const m of muts) for (const n of m.addedNodes) {
        if (!(n instanceof Element)) continue;
        if (n.classList.contains("rv") && !n.classList.contains("on")) io.observe(n);
        if (n.querySelector?.(".rv")) scan(n);
      }
    });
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
    /* gk-v167 perf: demo analysis JSON loads only on demand. */
    import("@/data/demo-song.json").then((m) => {
      setResult(m.default as unknown as AnalysisResult);
      setPhase("done");
    }).catch(() => setError("demo"));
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
    goSong(slug);
  }, []);

  const openPost = useCallback((slug: string) => {
    gkGo(`/blog/${slug}/`);
  }, []);

  const openArtist = useCallback((name: string) => {
    goArtist(name);
  }, []);

  const openGenre = useCallback((g: string) => {
    setGenre((GENRES as readonly string[]).includes(g) ? (g as (typeof GENRES)[number]) : "همه");
    setChordsCat(g === "پاپ" ? "pop" : g === "فولک" ? "folk" : g === "راک" ? "rock" : "all");
    setChordsShown(24);
    gkGo("/chords/");
  }, []);

  const openKey = useCallback((key: string) => {
    setGenre("همه"); setQuery(key); setSearchShown(12);
    gkGo("/search/");
  }, []);

  const openLibrary = useCallback((filter: string) => {
    setLibFilter(filter); setOpenFolderId(null);
    gkGo("/library/");
  }, []);

  const goHome = useCallback(() => { goTab("home"); }, []);
  const onHomeClick = useCallback((e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    goTab("home");
  }, []);

  const goBlog = useCallback(() => {
    gkGo("/blog/");
  }, []);

  const goArtists = useCallback(() => {
    /* the artists index lives inside the blog now */
    gkGo("/blog/");
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement;
      const typing = !!el.closest("input,textarea,select,[contenteditable]");
      if (e.key === "Escape") {
        if (dropChoice) { setDropChoice(null); return; }
        if (keysOpen) { setKeysOpen(false); return; }
        if (searchOpen) { setSearchOpen(false); return; }
        if (moreOpen) { setMoreOpen(false); return; }
        if (typing) { (el as HTMLElement).blur(); return; }
        if (window.location.pathname.startsWith("/search")) goHomeClean();
        return;
      }
      if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
      const inSong = window.location.pathname.startsWith("/song/");
      if (e.key === "?") { e.preventDefault(); setKeysOpen(v => !v); }
      else if (e.key === "/") { e.preventDefault(); setSearchOpen(true); }
      else if (inSong) return; /* song page owns Space/arrows/J/L/M/+/- */
      else if (e.key.toLowerCase() === "t") toggleTheme();
      else if (e.key.toLowerCase() === "h") goHomeClean();
      else if (e.key.toLowerCase() === "l") gkGo("/library/");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggleTheme, searchOpen, keysOpen, moreOpen, dropChoice]);

  /* weekly top song: popular pick from chords published this Persian week
     (src/lib/featured.ts). Computed after mount so the static prerender
     never freezes one week's pick; the old hardcoded song is only the
     first-paint fallback. */
  const [featuredPick, setFeaturedPick] = useState<FeaturedPick | null>(null);
  useEffect(() => { setFeaturedPick(featuredForWeek(SONGS, new Date(), catalogLoaded ? undefined : FEATURED_ARTIST_COUNTS)); }, []);
  const featured = featuredPick?.song ?? getSong(FEATURED_SLUG);
  const byNewest = (list: SongMeta[]) => [...list].sort((a, b) => (b.publishedAt ?? "").localeCompare(a.publishedAt ?? ""));
  const filtered = byNewest(genre === "همه" ? SONGS : SONGS.filter((s) => s.genre === genre));
  const continueSongs = [...new Map([...recent.map(getSong), ...SONGS.filter((x) => likes.includes(x.slug))]
    .filter(Boolean).map((x) => [(x as SongMeta).slug, x as SongMeta])).values()]
    .filter((x) => x.slug !== featured?.slug).slice(0, 6);

  /* skeleton shown while webfonts load — shaped like the page being
     opened, same ghosts the dynamic views use */
  const fontGateSkeleton = view?.startsWith("song:") ? <SongSkeleton />
    : view?.startsWith("artist:") ? <ArtistSkeleton />
    : view?.startsWith("post:") ? <PostSkeleton />
    : view === "/account" ? <AccountSkeleton />
    : view === "/tuner" ? <TunerSkeleton />
    : view === "/library" ? <LibrarySkeleton />
    : view === "/blog" ? <BlogSkeleton />
    : view === "/writer" ? <WriterSkeleton />
    : view === "/stats" ? <StatsSkeleton />
    : view === "/sources" ? <SourcesSkeleton />
    : view === "/search" ? <SearchSkeleton />
    : view?.startsWith("/notfound") ? <StateSkeleton />
    : view === "/chords" ? <ChordsSkeleton />
    : <HomeSkeleton />;

  return (
    <div className="min-h-[100dvh] gk-shell text-foreground lg:p-2">
      <a href="#main" className="gk-skip">{tx(enNames,"پرش به محتوا","Skip to content")}</a>
     <div className="flex gap-2 items-start">
      {/* ── Spotify-like sidebar (desktop) ── */}
      <aside className="hidden lg:flex w-72 shrink-0 sticky top-2 h-[calc(100vh-1rem)] flex-col gap-2">
        <div className="rounded-2xl gk-surface p-4">
          <a href="/" onClick={onHomeClick} className="flex items-center gap-2.5 px-2 py-1">
            <img src="/emblem.svg" alt={tx(enNames,"لوگوی گیتار کینگ","Guitar King logo")} width={36} height={40} className="w-9 h-auto" />
            <span className="font-display font-bold text-lg">Guitar King</span>
          </a>
          <nav className="mt-4 space-y-1 text-[15px]">
            <a className="gk-navitem" href="/" onClick={onHomeClick}><HomeIcon className="w-6 h-6" />{tx(enNames,"خانه","Home")}</a>
            <a className="gk-navitem" href="/search/" onClick={onTabClick("search")}><Search className="w-6 h-6" />{tx(enNames,"جستجو","Search")}</a>
            <a className="gk-navitem" href="/chords/" onClick={onTabClick("chords")}><Music2 className="w-6 h-6" />{tx(enNames,"آکوردها","Chords")}</a>
            <a className="gk-navitem" href="/library/" onClick={onTabClick("library")}><Library className="w-6 h-6" />{tx(enNames,"کتابخانه‌ی تو","Your library")}</a>
            <a className="gk-navitem" href="/tuner/" onClick={onTabClick("tuner")}><Gauge className="w-6 h-6" />{tx(enNames,"کوک گیتار","Tuner")}</a>
            <a className="gk-navitem" href="/blog/" onClick={onTabClick("blog")}><Sparkles className="w-6 h-6" />{tx(enNames,"وبلاگ","Blog")}</a>
            {writerAccess && <a className="gk-navitem" href="/writer/"><PenLine className="w-6 h-6" />{tx(enNames,"پنل نویسندگی","Writer panel")}</a>}
            <a className="gk-navitem" href="/account/" onClick={onTabClick("account")}><UserRound className="w-6 h-6" />{tx(enNames,"پنل کاربری","Your account")}</a>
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
      </aside>
      <div className="relative isolate flex min-h-[100dvh] flex-1 flex-col min-w-0 gk-panel overflow-clip lg:min-h-[calc(100dvh-1rem)]">
      {/* ambient page backdrop extends behind the transparent header on
          every page without its own wallpaper (home hero / song / artist
          paint theirs), so no black strip sits above any page —
          Mohammad 2026-12-18 */}
      {!view?.startsWith("song:") && !view?.startsWith("artist:") && view && (
        <div aria-hidden className="gk-ambient pointer-events-none absolute inset-x-0 top-0 -z-10 h-[440px]" />
      )}
      {/* ── header (mobile / app bar) ── */}
      {/* smart header contrast (Mohammad 2026-12-25): white only when a
          dark surface is really behind it — dark theme, desktop singer
          wallpaper, or mobile wallpaper switched on. Light theme with
          wallpaper hidden gets dark icons/logo, always readable. */}
      <header className={"sticky top-0 z-40 bg-transparent backdrop-blur-md lg:backdrop-blur-xl lg:rounded-t-2xl transition-colors duration-300 " + (headerOnWall ? "text-white" : "text-foreground")}
        style={headerOnWall ? ({ "--foreground": "oklch(0.96 0.004 85)", "--muted-foreground": "oklch(0.88 0.008 85)" } as React.CSSProperties) : undefined}>
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <a href="/" onClick={onHomeClick} className="flex items-center gap-2.5 shrink-0">
            { }
            <img src="/emblem.svg" alt={tx(enNames,"لوگوی گیتار کینگ","Guitar King logo")} width={32} height={35} className="w-8 h-auto" style={(theme === "light" && !headerOnWall) ? { filter: "brightness(.38) saturate(1.6)" } : undefined} />
            <span className="font-display font-bold text-lg tracking-wide">
              Guitar King
            </span>
          </a>
          <a href="/search/" onClick={onTabClick("search")} className="hidden md:flex flex-1 max-w-md items-center gap-2 rounded-full bg-foreground/[0.07] px-4 py-2.5 text-sm text-muted-foreground ring-1 ring-foreground/10 transition hover:bg-foreground/[0.11] hover:text-foreground"><Search className="h-5 w-5"/>{tx(enNames,"دنبال چه آکوردی می‌گردی؟","What chord are you looking for?")}</a>
          <nav className="hidden xl:flex items-center gap-6 text-sm font-medium">
            <NavLink href="/chords/" onClick={onTabClick("chords")}>{tx(enNames,"آکوردها","Chords")}</NavLink>
            <NavLink href="/blog/" onClick={onTabClick("blog")}>{tx(enNames,"وبلاگ","Blog")}</NavLink>
            <NavLink href="/contact/" onClick={spa("/contact/")}>{tx(enNames,"تماس","Contact")}</NavLink>
          </nav>
          <div className="ms-auto flex shrink-0 items-center gap-2">
            <a href="/account/" aria-label={tx(enNames,"پنل کاربری","Your account")} title={tx(enNames,"پنل کاربری","Your account")} className="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-foreground/15 transition hover:text-primary hover:ring-primary/50"><UserRound className="h-5 w-5"/></a>
            <button type="button" onClick={()=>setEnNames(!enNames)} aria-pressed={enNames} aria-label={enNames?"Names in Persian":"اسم‌ها فینگلیش"} title={enNames?"Names in Persian":"اسم‌ها فینگلیش (EN)"} className="flex h-11 min-w-11 items-center justify-center rounded-full px-3 text-xs font-black text-current ring-1 ring-foreground/15 transition hover:ring-foreground/30"><span className="text-current">{enNames?"EN":"فا"}</span></button>
            <a href="https://t.me/gitarking_ir" target="_blank" rel="noopener noreferrer" aria-label={tx(enNames,"کانال تلگرام گیتارکینگ","GuitarKing on Telegram")} title={tx(enNames,"کانال تلگرام گیتارکینگ","GuitarKing on Telegram")} className="flex h-11 w-11 items-center justify-center rounded-full bg-foreground/[0.05] ring-1 ring-foreground/[0.15] backdrop-blur-md shadow-[inset_0_1px_0_color-mix(in_oklab,var(--foreground)_12%,transparent),0_0_24px_-12px_oklch(0.545_0.212_26/.6)] transition hover:text-primary hover:ring-primary/50"><svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 -translate-x-px translate-y-px" aria-hidden="true"><path d="M21.9 4.4 18.8 19c-.23 1.03-.85 1.28-1.72.8l-4.76-3.51-2.3 2.21c-.25.26-.47.47-.96.47l.35-4.96 9.03-8.16c.39-.35-.09-.54-.61-.2L7.68 12.68 2.87 11.18c-1.05-.33-1.07-1.05.22-1.55l18.8-7.25c.87-.32 1.63.2 1.01 2.02Z"/></svg></a>
            <button type="button" onClick={toggleTheme} aria-label={tx(enNames,"ظاهر: ","Appearance: ")+(theme==="auto"?tx(enNames,"خودکار","Auto"):theme==="light"?tx(enNames,"روشن","Light"):tx(enNames,"تاریک","Dark"))} title={tx(enNames,"ظاهر: ","Appearance: ")+(theme==="auto"?tx(enNames,"خودکار","Auto"):theme==="light"?tx(enNames,"روشن","Light"):tx(enNames,"تاریک","Dark"))} className="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-foreground/15 transition hover:text-primary hover:ring-primary/50">{theme==="auto"?<MonitorSmartphone className="h-5 w-5"/>:resolvedTheme==="dark"?<Moon className="h-5 w-5"/>:<Sun className="h-5 w-5"/>}</button>
          </div>
        </div>
      </header>

      {/* sticky mini-player: appears on Play, stays under the header
          while scrolling and across pages */}
      <MiniPlayer currentSlug={view?.startsWith("song:") ? view.slice(5) : null} />

      <main id="main" tabIndex={-1} className="flex flex-1 flex-col pb-16 outline-none lg:pb-0">
        {(!mounted || (!fontsReady && (view || phase !== "idle"))) && fontGateSkeleton}{mounted && !view && (<section className="sr-only" aria-label="درباره گیتارکینگ"><h1>گیتارکینگ — آکورد گیتار آهنگ‌های فارسی</h1><p>گیتارکینگ آرشیو آماده‌ی آکورد گیتار آهنگ‌های فارسی است؛ برای هر آهنگ متن ترانه و آکوردها روی کلمه‌ی درست نوشته شده تا هنگام نواختن و خواندن، جای تغییر آکورد را دقیق ببینی. آکورد هر آهنگ را می‌توانی با تغییر گام به کلید دلخواه ببری، با پخش همزمان آهنگ دنبال کنی و برگه‌ی آکورد را برای چاپ یا تمرین ذخیره کنی. در آرشیو گیتارکینگ آکورد صدها آهنگ پاپ و سنتی فارسی از خواننده‌های گوناگون هست و تازه‌ترین آکوردها هر هفته اضافه می‌شوند. اگر دنبال آکورد یک آهنگ خاص هستی، اسم آهنگ یا خواننده را جستجو کن؛ اسم‌ها را فارسی، انگلیسی یا فینگلیش هم می‌توانی بنویسی. صفحه‌ی هر خواننده همه‌ی آکوردهای او را یکجا نشان می‌دهد و با دنبال کردنش از آکوردهای تازه‌اش جا نمی‌مانی. گیتارکینگ آپلودر فایل صوتی نیست و برای استفاده از آکوردها نیازی به فرستادن فایل نداری؛ همه‌ی آکوردها آماده، رایگان و بدون ثبت‌نام در دسترس‌اند. برای کوک کردن گیتار هم تیونر آنلاین گیتارکینگ هست تا پیش از نواختن، سیم‌ها را دقیق کوک کنی.</p><h2>آکورد یک آهنگ را چطور پیدا کنم؟</h2><p>اسم آهنگ یا خواننده را در جستجوی گیتارکینگ بنویس؛ فارسی، انگلیسی و فینگلیش هر سه کار می‌کنند. صفحه‌ی هر خواننده هم همه‌ی آکوردهای او را یکجا دارد.</p><h2>تغییر گام (ترنسپوز) چطور کار می‌کند؟</h2><p>در صفحه‌ی هر آهنگ با دکمه‌های تغییر گام، همه‌ی آکوردها را نیم‌پرده به نیم‌پرده بالا یا پایین ببر تا با صدایت جور شود؛ یک قدم یعنی یک نیم‌پرده، یعنی یک فرت.</p><h2>گیتارم را چطور کوک کنم؟</h2><p>تیونر آنلاین گیتارکینگ با میکروفون گوشی یا کامپیوتر هر شش سیم را دقیق کوک می‌کند؛ پیش از نواختن هر آهنگ اول کوک کن.</p><h2>استفاده از گیتارکینگ رایگان است؟</h2><p>بله، همه‌ی آکوردها رایگان و بدون ثبت‌نام در دسترس‌اند و برگه‌ی آکورد هر آهنگ را می‌توانی برای چاپ و تمرین ذخیره کنی.</p><p>آخرین به‌روزرسانی: <time dateTime="2026-12-25">۴ دی ۱۴۰۵</time></p><nav><a href="/chords/">همه‌ی آکوردها</a><a href="/tuner/">کوک گیتار</a><a href="/about/" onClick={spa("/about/")}>درباره‌ی گیتارکینگ</a><a href="/contact/" onClick={spa("/contact/")}>تماس با ما</a><a href="/privacy/" onClick={spa("/privacy/")}>حریم خصوصی</a><a href="https://t.me/gitarking_ir">کانال تلگرام گیتارکینگ</a></nav></section>)}
        {/* ── analyzer states (replace page content) ── */}
        {fontsReady && (phase === "uploading" || phase === "analyzing") && (
          <div className="py-14">
            <AnalyzingView
              fileName={fileName}
              uploadPct={uploadPct}
              phase={phase}
              onCancel={cancel}
            />
          </div>
        )}

        {fontsReady && phase === "done" && result && (
          <div className="py-10">
            <ResultsView
              result={result}
              audioUrl={audioUrl}
              fileName={fileName}
              onReset={reset}
            />
          </div>
        )}

        {fontsReady && phase === "error" && (
          <div className="w-full max-w-xl mx-auto px-4">
            <div className="text-center">
              <EmptyState icon={TriangleAlert} title={tx(enNames,"تحلیل ناموفق بود","Analysis failed")} body={error} />
              <div className="flex justify-center gap-2 -mt-6 pb-14">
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
        {fontsReady && phase === "idle" && view?.startsWith("song:") && (() => {
          const meta = getSong(view.slice(5));
          const song = fullSong?.slug === view.slice(5) ? fullSong : null;
          return !meta ? <StatePage kind="song" en={enNames} onHome={onHomeClick} /> : !song ? <SongSkeleton /> : (<div className="gk-view">
            <SongSheet
              key={song.slug}
              song={song}
              liked={likes.includes(song.slug)}
              onLike={() => toggleLike(song.slug)}
              onBack={() => {
                setGenre("همه"); setChordsShown(24); setChordsCat("all");
                gkGo("/chords/");
              }}
              onOpenGenre={openGenre}
              onPlayDemo={loadDemo}
            />
            <YektanetAd key={"native-"+song.slug} id="pos-article-display-125062" className="mx-auto w-full max-w-6xl px-4" />
            <section className="mx-auto w-full max-w-6xl px-4 pb-14">
              <div className="flex items-center justify-between"><h3 className="flex items-center gap-2 text-xl font-black"><ListMusic className="h-6 w-6 text-primary"/>{tx(enNames,"بعدی در صف","Up next")}</h3>
              <button type="button" onClick={()=>toggleLike(song.slug)} aria-pressed={likes.includes(song.slug)} aria-label={likes.includes(song.slug)?tx(enNames,`حذف ${song.title} از پسندیده‌ها`,`Remove ${homeEn(song).title} from liked songs`):tx(enNames,`پسندیدن ${song.title}`,`Like ${homeEn(song).title}`)} className={cn("flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ring-1 ring-foreground/15",likes.includes(song.slug)?"text-primary":"text-muted-foreground")}><Heart className={cn("h-5 w-5",likes.includes(song.slug)&&"fill-primary")}/>{likes.includes(song.slug)?tx(enNames,"پسندیدی","Liked"):tx(enNames,"بپسند","Like")}</button></div>
              <div className="mt-4 space-y-1">{[...SONGS.filter(x=>x.slug!==song.slug&&artistsOfSong(x).some(a=>artistsOfSong(song).includes(a))),...SONGS.filter(x=>x.slug!==song.slug&&!artistsOfSong(x).some(a=>artistsOfSong(song).includes(a)))].slice(0,5).map(x=><SongRow key={x.slug} song={x} liked={likes.includes(x.slug)} onLike={()=>toggleLike(x.slug)} onOpen={()=>openSong(x.slug)} onOpenArtist={openArtist}/>)}</div><a href="/chords/" className="mt-3 inline-block text-sm font-bold text-primary hover:underline">{tx(enNames,"دیدن همه‌ی آکوردها ←","See all chords →")}</a>
            </section>
            <YektanetAd key={"banner-"+song.slug} id="pos-banner-display-22222" className="mx-auto w-full max-w-[300px] px-0" />
            </div>
          );
        })()}


        {fontsReady && phase === "idle" && view === "/search" && (
          <section className="gk-view mx-auto w-full max-w-6xl px-4 py-8">
            <h2 className="font-fantasy text-4xl">{tx(enNames,"جستجو","Search")}</h2>
            <label className="mt-5 flex items-center gap-3 rounded-full bg-foreground/[0.08] px-5 py-3.5 ring-1 ring-foreground/10 focus-within:ring-2 focus-within:ring-primary">
              <Search className="h-6 w-6 shrink-0"/><input autoFocus aria-label={tx(enNames,"جستجوی آهنگ، خواننده یا کلید","Search song, artist or key")} value={query} onChange={e=>{setQuery(e.target.value);setSearchShown(12);}} placeholder={tx(enNames,"آهنگ، خواننده یا کلید… مثلا Em","Song, artist or key… e.g. Em")} className="gk-search-input w-full min-w-0 bg-transparent text-lg outline-none placeholder:text-muted-foreground"/>
            </label>
            <div className="gk-shelf -mx-4 mt-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1" role="group" aria-label={tx(enNames,"فیلتر سبک","Genre filter")}>{GENRES.map(g=><button key={g} type="button" aria-pressed={genre===g} onClick={()=>setGenre(g as typeof genre)} className={cn("gk-chip shrink-0 whitespace-nowrap",genre===g&&"gk-chip-on")}>{enNames?genreEn(g):g}</button>)}</div>
            {(()=>{const q=query.trim();const list=SONGS.filter(x=>(genre==="همه"||x.genre===genre)&&matchSong(x,q));const singers=q?artistResults(q,genre):[];return (list.length||singers.length)?<>
              {singers.length>0&&<div className="mt-7"><h3 className="font-fantasy text-2xl">{tx(enNames,"خواننده‌ها","Singers")}</h3><div className="mt-2 grid gap-1 sm:grid-cols-2">{singers.map(g=><ArtistRow key={g.name} name={g.name} count={g.songs.length} poster={songPoster(g.songs[0])} onOpen={()=>openArtist(g.name)}/>)}</div></div>}
              {list.length>0&&<><h3 className="mt-7 font-fantasy text-2xl">{tx(enNames,"آهنگ‌ها","Songs")}</h3><div className="mt-2 space-y-1">{list.slice(0,searchShown).map(song=><SongRow key={song.slug} song={song} liked={likes.includes(song.slug)} onLike={()=>toggleLike(song.slug)} onOpen={()=>openSong(song.slug)} onOpenArtist={openArtist}/>)}</div>{list.length>searchShown&&<div className="mt-5 text-center"><button type="button" onClick={()=>setSearchShown(n=>n+24)} className="gk-btn gk-btn-red px-6 py-2.5 text-sm font-bold">{tx(enNames,`نمایش بیشتر (${list.length-searchShown} تای دیگه)`,`Show more (${list.length-searchShown} more)`)}</button></div>}</>}
            </>:<EmptyState title={tx(enNames,"چیزی پیدا نشد","Nothing found")} body={tx(enNames,"یه اسم دیگه امتحان کن؛ فینگلیش هم می‌تونی بنویسی.","Try another name — Finglish works too.")} />;})()}
            {!query.trim()&&<div className="mt-9"><h3 className="font-fantasy text-2xl">{tx(enNames,"خواننده‌های پرآکورد","Most-chorded singers")}</h3><div className="gk-shelf -mx-4 mt-3 flex gap-5 overflow-x-auto px-4 pb-2">{ARTISTS_BY_COUNT.slice(0,24).map(g=><ArtistOrb key={g.name} name={g.name} count={g.songs.length} poster={songPoster(g.songs[0])} onOpen={()=>openArtist(g.name)}/>)}</div></div>}
          </section>
        )}
        {fontsReady && phase === "idle" && view === "/tuner" && (
          <TunerView en={enNames} />
        )}
        {fontsReady && phase === "idle" && view === "/writer" && (
          <WriterView />
        )}
        {fontsReady && phase === "idle" && view === "/stats" && (
          isAdmin ? <StatsView /> : <StatePage kind="page" en={enNames} onHome={onHomeClick} />
        )}
        {fontsReady && phase === "idle" && (view === "/about" || view === "/contact" || view === "/privacy") && (
          <TrustView kind={view.slice(1) as "about" | "contact" | "privacy"} en={enNames} />
        )}

        {fontsReady && phase === "idle" && view === "/sources" && (
          <SourcesView />
        )}
        {fontsReady && phase === "idle" && view === "/account" && (
          <AccountView likes={likes.length} recent={recent.length} folders={folders.length}
            artists={followedArtists.length} folderSongs={folders.reduce((a,f)=>a+f.songs.length,0)} onOpenLibrary={openLibrary} />
        )}
        {fontsReady && phase === "idle" && view === "/library" && (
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
        {fontsReady && phase === "idle" && view === "/chords" && (() => {
          const cat = CHORD_CATS.find((c) => c.id === chordsCat) ?? CHORD_CATS[0];
          const catSongs = SONGS.filter(cat.test);
          return (
          <section className="gk-view mx-auto w-full max-w-6xl px-4 py-8" aria-labelledby="chords-h">
            {/* header: overline + Nastaliq title + red hairline, like home */}
            <p className="gk-overline text-[10px] text-[var(--gold)]">Chord Archive</p>
            <h1 id="chords-h" className="font-fantasy mt-1 text-5xl leading-[1.9]">{tx(enNames,"آکوردها","Chords")}</h1>
            <p className="text-muted-foreground">{tx(enNames,`${SONGS.length} آکورد از ${ARTIST_GROUPS.length} خواننده · از خواننده یا دسته شروع کن`,`${SONGS.length} chords by ${ARTIST_GROUPS.length} singers · start from a singer or a category`)}</p>
            <div className="gk-rule mt-4" aria-hidden />

            {/* singers first (Mohammad 2026-12-18): most-chorded first,
                the top three a touch larger so the row is not one flat
                strip; expandable to the full singer grid */}
            <div className="mt-8 flex items-end justify-between gap-4">
              <h2 className="font-fantasy text-3xl leading-[1.9]">{tx(enNames,"خواننده‌ها","Singers")}</h2>
              <button type="button" aria-expanded={artistsExpanded} onClick={()=>setArtistsExpanded(v=>!v)} className="shrink-0 text-sm font-bold text-muted-foreground transition hover:text-primary hover:underline">{artistsExpanded?tx(enNames,"بستن فهرست","Close list"):tx(enNames,`همه‌ی ${ARTIST_GROUPS.length} خواننده`,`All ${ARTIST_GROUPS.length} singers`)}</button>
            </div>
            {!artistsExpanded && (
              <div className="gk-shelf -mx-4 mt-1 flex items-start gap-5 overflow-x-auto px-4 pb-2 pt-2">
                {ARTISTS_BY_COUNT.slice(0,30).map((g,i)=><ArtistOrb key={g.name} name={g.name} count={g.songs.length} poster={songPoster(g.songs[0])} big={i<3} onOpen={()=>openArtist(g.name)}/>)}
              </div>
            )}
            {artistsExpanded && (
              <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-3 lg:grid-cols-4">
                {ARTISTS_BY_COUNT.map(g=><ArtistRow key={g.name} name={g.name} count={g.songs.length} poster={songPoster(g.songs[0])} onOpen={()=>openArtist(g.name)}/>)}
              </div>
            )}

            {/* categories: glass pills with real counts, one scrollable
                shelf on mobile, wrapped on desktop */}
            <h2 className="mt-10 font-fantasy text-3xl leading-[1.9]">{tx(enNames,"دسته‌ها","Categories")}</h2>
            <div className="gk-shelf -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0" role="group" aria-label={tx(enNames,"دسته‌بندی آکوردها","Chord categories")}>
              {CHORD_CATS.map(c=>{const n=SONGS.filter(c.test).length;return (
                <button key={c.id} type="button" aria-pressed={chordsCat===c.id} onClick={()=>{setChordsCat(c.id);setChordsShown(24);}} className={cn("gk-chip flex shrink-0 items-center gap-2",chordsCat===c.id&&"gk-chip-on")}>
                  {enNames?c.en:c.fa}<span className={cn("chord-latin rounded-full px-2 py-0.5 text-[11px] font-black",chordsCat===c.id?"bg-primary/20 text-primary":"bg-foreground/[0.08] text-muted-foreground")}>{n}</span>
                </button>);})}
            </div>

            {/* latest shelf only on the full archive, so the page opens
                with movement instead of one uniform grid */}
            {chordsCat==="all" && (
              <>
                <h2 className="mt-10 font-fantasy text-3xl leading-[1.9]">{tx(enNames,"تازه‌ترین‌ها","Latest")}</h2>
                <div className="gk-shelf -mx-4 mt-3 flex gap-4 overflow-x-auto px-4 pb-2">
                  {byNewest(SONGS).slice(0,12).map(song=>(
                    <div key={song.slug} className="w-40 shrink-0 sm:w-44"><SongCard song={song} delay={0} liked={likes.includes(song.slug)} onLike={()=>toggleLike(song.slug)} onOpen={()=>openSong(song.slug)} onOpenArtist={openArtist}/></div>))}
                </div>
              </>
            )}

            <div className="mt-10 flex items-end justify-between gap-4">
              <h2 className="font-fantasy text-3xl leading-[1.9]">{enNames?cat.en:cat.fa}</h2>
              <span className="shrink-0 text-sm text-muted-foreground">{tx(enNames,`${catSongs.length} آکورد`,`${catSongs.length} chords`)}</span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4">
              {catSongs.slice(0,chordsShown).map((song,i)=><SongCard key={song.slug} song={song} delay={Math.min(i,8)*0.05} liked={likes.includes(song.slug)} onLike={()=>toggleLike(song.slug)} onOpen={()=>openSong(song.slug)} onOpenArtist={openArtist}/>)}
            </div>
            {catSongs.length>chordsShown&&<div className="mt-8 text-center"><button onClick={()=>setChordsShown(n=>n+24)} className="gk-btn gk-btn-red px-6 py-2.5 text-sm font-bold">{tx(enNames,`نمایش بیشتر (${catSongs.length-chordsShown} تای دیگه)`,`Show more (${catSongs.length-chordsShown} more)`)}</button></div>}
            {catSongs.length===0&&<EmptyState icon={Music2} title={tx(enNames,"در این دسته هنوز آکوردی نیست","No chords in this category yet")} body={tx(enNames,"دسته‌ی دیگه‌ای رو ببین؛ تازه‌ها زود میان اینجا.","Browse another category — new sheets land here soon.")} action={{label:tx(enNames,"همه‌ی آکوردها","All chords"),onClick:()=>{setChordsCat("all");setChordsShown(24);}}} />}
          </section>
          );
        })()}
        {/* ── blog views ── */}
        {fontsReady && phase === "idle" && view === "/blog" && (
          <BlogView onOpen={openPost} onOpenSong={openSong} onBack={goHome} />
        )}
        {fontsReady && phase === "idle" && view?.startsWith("post:") && (() => {
          const post = getPost(view.slice(5));
          return post ? <PostView post={post} onBack={goBlog} /> : <StatePage kind="post" en={enNames} onHome={onHomeClick} />;
        })()}

        {/* ── artist views (opened from the blog index) ── */}
        {fontsReady && phase === "idle" && view?.startsWith("artist:") && (() => {
          const name = decodeURIComponent(view.slice(7));
          const group = groupByArtist(SONGS).find((g) => g.name === name);
          return group ? (
            <ArtistView group={group} onOpenSong={openSong} onBack={goArtists} onOpenKey={openKey} followed={followedArtists.includes(group.name)} onToggleFollow={followArtist} likes={likes} onLike={toggleLike} />
          ) : <StatePage kind="artist" en={enNames} onHome={onHomeClick} />;
        })()}

        {fontsReady && phase === "idle" && view?.startsWith("/notfound") && (
          <StatePage kind={((view.split(":")[1] || "page") as StateKind)} en={enNames} onHome={onHomeClick} />
        )}

        {/* ── home ── */}
        {mounted && phase === "idle" && !view && (
          <>
            {/* main: featured chord leads, then continue where you left off */}
            <section id="top" className="gk-hero relative -mt-16 overflow-hidden">
              {/* brand: emblem over guitar strings */}
              <div className="relative mx-auto max-w-6xl px-4 pt-24 text-center sm:pt-28">
                <div aria-hidden className="pointer-events-none absolute inset-x-0 top-24 flex flex-col items-stretch gap-[7px] sm:top-28">
                  {[1,1.4,1.8,2.2,2.7,3.2].map((h,i)=>(<span key={i} className="gk-string w-full" style={{height:h}}/>))}
                </div>
                <img src="/emblem.svg" alt={tx(enNames,"لوگوی گیتارکینگ","Guitar King logo")} width={80} height={88} fetchPriority="high" className="relative mx-auto w-14 drop-shadow-[0_10px_24px_oklch(0.545_0.212_26/0.45)] sm:w-20" />
                <p aria-hidden className="font-display relative mt-3 text-[1.65rem] font-black leading-tight tracking-[0.14em] sm:text-5xl">GUITAR KING</p>
                <p className={enNames?"font-display relative -mt-1.5 text-lg font-bold leading-tight tracking-[0.22em] text-primary sm:-mt-2 sm:text-2xl":"font-fantasy relative mt-1 text-2xl leading-[1.9] text-primary sm:text-3xl"}>{tx(enNames,"گیتارکینگ برگشته","Guitar King is back")}</p>
              </div>
              {/* featured chord: compact app card, poster beside title */}
              {featured && (
              <div className="mx-auto max-w-6xl px-4 pb-2 pt-5 sm:pt-8">
                <p className="text-xs font-black opacity-70">{new Date().getHours()<12?tx(enNames,"صبح بخیر","Good morning"):new Date().getHours()<18?tx(enNames,"ظهر بخیر","Good afternoon"):tx(enNames,"عصر بخیر","Good evening")} · {featuredPick&&!featuredPick.isCurrentWeek?tx(enNames,"تازه‌ترین آهنگ‌ها","Latest songs"):tx(enNames,"آهنگ برتر هفته","This week's top song")}</p>
                <div className="mt-3 flex items-center gap-4 sm:gap-7">
                  <a href={songUrl(featured.slug)} draggable data-gk-drag={JSON.stringify({kind:"song",slug:featured.slug})} onDragStart={(e)=>setGkDrag(e,{kind:"song",slug:featured.slug})} title={tx(enNames,"بکش و بنداز تو کتابخانه","Drag into your library")} onClick={(e)=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();openSong(featured.slug);}} aria-label={tx(enNames,`آکورد ${featured.title}`,`${homeEn(featured).title} chords`)} className="group relative mt-4 block w-28 shrink-0 cursor-grab self-end sm:mt-0 sm:w-44 md:w-52">
                    <span aria-hidden className="absolute -inset-x-4 -bottom-5 top-1/3 rounded-full blur-2xl" style={{background:"radial-gradient(60% 60% at 50% 65%, oklch(0.545 0.212 26 / 0.35), transparent 78%)"}}/>
                    <Poster song={featured} eager className="relative aspect-square w-full rounded-2xl object-cover ring-1 ring-foreground/10 transition group-hover:scale-[1.02] sm:rounded-[1.6rem]"/>
                  </a>
                  <div className="min-w-0 flex-1 py-1">
                    <p className="px-1"><button draggable data-gk-drag={JSON.stringify({kind:"artist",name:primaryArtist(featured.artist)})} onDragStart={(e)=>setGkDrag(e,{kind:"artist",name:primaryArtist(featured.artist)})} onClick={()=>openArtist(featured.artist)} className={(enNames?"font-magazine-artist ":"")+"-my-2 inline-block py-2 text-[11px] font-black uppercase tracking-[0.22em] opacity-75 transition hover:text-primary hover:underline sm:text-xs"}>{enNames?homeEn(featured).artist:featured.artist}</button></p>
                    <h2 className={(enNames?"font-magazine italic ":"")+"px-1 text-start text-[1.55rem] font-black leading-tight sm:text-5xl"}><a href={songUrl(featured.slug)} onClick={(e)=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();openSong(featured.slug);}} className="text-start transition hover:text-primary">{enNames?homeEn(featured).title:featured.title}</a></h2>
                    {featuredPick&&<p className="mt-2 whitespace-nowrap px-1 text-[clamp(9px,2.55vw,11px)] leading-5 opacity-80">{featuredPick.isCurrentWeek?tx(enNames,`محبوب‌ترین آکورد از میان ${featuredPick.poolSize.toLocaleString("fa-IR")} آهنگ منتشرشده‌ی این هفته`,`Most popular of the ${featuredPick.poolSize} songs published this week`):tx(enNames,"از تازه‌ترین آکوردهای منتشرشده در گیتارکینگ","From the latest chords published on GuitarKing")}</p>}
                    <div className="mt-3 grid grid-cols-2 items-stretch gap-2.5 sm:mt-4 sm:flex sm:gap-3">
                      <Button onClick={()=>openSong(featured.slug)} className="gk-btn gk-btn-red h-11 w-full gap-1.5 whitespace-nowrap px-2 text-[13px] sm:w-auto sm:gap-2 sm:px-5 sm:text-sm"><Play className="h-4 w-4 fill-current"/>{tx(enNames,"باز کردن آکورد","Open chords")}</Button>
                      <a href="/chords/" className="gk-btn inline-flex h-11 min-w-0 items-center justify-center whitespace-nowrap px-2 text-[13px] sm:px-5 sm:text-sm">{tx(enNames,"همه‌ی آکوردها","All chords")}</a>
                    </div>
                  </div>
                </div>
              </div>)}
              {continueSongs.length>0&&(()=>{const uniq=continueSongs;return (
              <div className="mx-auto max-w-6xl px-4 pb-8 pt-6">
                <h2 className="text-base font-black">{tx(enNames,"ادامه بده","Continue")}</h2>
                <div className="mt-2 grid grid-cols-1 gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
                  {uniq.map(song=>(
                    <div key={song.slug} draggable title={tx(enNames,"بکش و بنداز تو کتابخانه یا پوشه","Drag into your library or a folder")} data-gk-drag={JSON.stringify({kind:"song",slug:song.slug})} onDragStart={(e)=>setGkDrag(e,{kind:"song",slug:song.slug})}
                      className="group flex min-h-14 cursor-grab items-center gap-3 border-b border-foreground/[0.08] px-2 py-2 active:cursor-grabbing">
                      <a href={songUrl(song.slug)} onClick={(e)=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();openSong(song.slug);}} aria-label={tx(enNames,`آکورد ${song.title}`,`${homeEn(song).title} chords`)} className="relative shrink-0 cursor-pointer">
                        <Poster song={song} className="h-11 w-11 rounded-lg object-cover"/>
                      </a>
                      <span className="min-w-0 flex-1">
                        <button draggable data-gk-drag={JSON.stringify({kind:"artist",name:primaryArtist(song.artist)})} onDragStart={(e)=>setGkDrag(e,{kind:"artist",name:primaryArtist(song.artist)})} onClick={()=>openArtist(song.artist)} className={(enNames?"font-magazine-artist ":"text-xs ")+"-my-1.5 block max-w-full truncate py-1.5 text-start text-[11px] font-bold opacity-85 transition hover:text-primary hover:underline"}>{enNames?homeEn(song).artist:song.artist}</button>
                        <a href={songUrl(song.slug)} onClick={(e)=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();openSong(song.slug);}} className={(enNames?"font-magazine ":"")+"block max-w-full cursor-pointer truncate text-start text-[17px] font-extrabold transition-colors group-hover:text-primary"}>{enNames?homeEn(song).title:song.title}</a>
                      </span>
                      <span className="chord-latin shrink-0 text-xs font-black text-primary">{song.key}</span>
                    </div>))}
                </div>
              </div>);})()}
            </section>
            {belowReady ? (<>
                        {/* every liked song, newest like first — never hide one just because
                            it also sits in Continue or is this week's featured song,
                            or a fresh heart tap looks like it saved nowhere */}
                        {likes.length>0&&<Shelf title={tx(enNames,"پسندیده‌های تو","Your liked songs")} songs={likes.map(getSong).filter((x):x is SongMeta=>!!x)} likes={likes} onLike={toggleLike} onOpen={openSong} onOpenArtist={openArtist} onMore={()=>openLibrary("پسندیده‌ها-detail")}/> }
            {/* archive */}
            <section id="archive" className="gk-cv mx-auto w-full max-w-6xl px-4 pt-16">
              <div className="rv">
                <div className="flex items-end justify-between gap-4 flex-wrap">
                  <div>
                    <p className="gk-overline text-[10px] text-[var(--gold)]">
                      Latest Chords
                    </p>
                    <div className="flex items-center gap-4 flex-wrap">
                      <h2 className="font-fantasy text-4xl sm:text-5xl mt-1.5">
                        {tx(enNames,"تازه‌ترین آکوردها","Latest chords")}
                      </h2>
                      <a
                        href="/chords/"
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
              <div className="gk-shelf -mx-4 mt-6 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 rv" role="group" aria-label={tx(enNames,"فیلتر سبک","Genre filter")}>
                {GENRES.map((g) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGenre(g)}
                    aria-pressed={genre === g}
                    className={cn(
                      "shrink-0 whitespace-nowrap rounded-full px-5 py-2 text-sm font-bold transition",
                      genre === g
                        ? "bg-foreground text-background"
                        : "bg-foreground/[0.07] text-muted-foreground hover:bg-foreground/[0.12] hover:text-foreground"
                    )}
                  >
                    {enNames?genreEn(g):g}
                  </button>
                ))}
              </div>
              {filtered.length === 0 && (
                <EmptyState icon={Music2} title={tx(enNames,"در این سبک هنوز آکوردی نیست","No chords in this genre yet")} body={tx(enNames,"سبک دیگه‌ای رو امتحان کن.","Try another genre.")} />
              )}
              <div className="gk-card-grid grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8 mt-9">
                {filtered.slice(0,8).map((song, i) => (
                  <SongCard key={song.slug} song={song} delay={i*0.05} liked={likes.includes(song.slug)} onLike={()=>toggleLike(song.slug)} onOpen={()=>openSong(song.slug)} onOpenArtist={openArtist}/>
                ))}
              </div>
            </section>

            <section className="gk-cv mx-auto w-full max-w-6xl px-4 pt-16"><h2 className="font-fantasy text-4xl">{tx(enNames,"خواننده‌ها","Artists")}</h2>
              <div className="gk-shelf -mx-4 mt-2 flex items-start gap-5 overflow-x-auto px-4 pb-2 pt-2">{ARTISTS_BY_COUNT.slice(0,20).map((g,i)=>(
                <ArtistOrb key={g.name} name={g.name} count={g.songs.length} poster={songPoster(g.songs[0])} big={i<3} onOpen={()=>openArtist(g.name)}/>))}</div>
            </section>
            <Ornament />

            <YektanetAd id="pos-article-display-125062" className="mx-auto w-full max-w-6xl px-4" />

            {/* footer */}
            <footer className="gk-cv mt-20 border-t bg-secondary/50 text-foreground">
              <div className="max-w-6xl mx-auto px-4 py-10 grid sm:grid-cols-3 gap-8 text-sm">
                <div>
                  <span className="flex items-center gap-2.5">
                    { }
                    <img src="/emblem.svg" alt="" width={28} height={31} className="w-7 h-auto" aria-hidden style={resolvedTheme==="light"?{filter:"brightness(.38) saturate(1.6)"}:undefined} />
                    <b className="font-display text-base tracking-wide text-foreground">Guitar King</b>
                  </span>
                  <p className="text-muted-foreground mt-3 leading-7">
                    {tx(enNames,"مرجع اکورد آهنگ‌ها برای جامعه‌ی گیتاریست‌های ایرانی.","Song chords for the Iranian guitarist community.")}
                  </p>
                </div>
                <div>
                  <p className="font-bold mb-2.5 text-foreground">{tx(enNames,"بخش‌ها","Sections")}</p>
                  <ul className="space-y-1.5 text-muted-foreground">
                    <li><a href="/chords/" className="hover:text-primary transition-colors">{tx(enNames,"آرشیو آکوردها","Chord archive")}</a></li>
                    <li><a href="/songs/" onClick={spa("/songs/")} className="hover:text-primary transition-colors">{tx(enNames,"فهرست آکورد همه‌ی آهنگ‌ها","All songs")}</a></li>
                    <li><a href="/artists/" onClick={spa("/artists/")} className="hover:text-primary transition-colors">{tx(enNames,"فهرست خواننده‌ها","All artists")}</a></li>
                    <li><a href="/categories/" onClick={spa("/categories/")} className="hover:text-primary transition-colors">{tx(enNames,"دسته‌بندی آکوردها","Categories")}</a></li>
                    <li><a href="/tuner/" onClick={spa("/tuner/")} className="hover:text-primary transition-colors">{tx(enNames,"کوک گیتار","Guitar tuner")}</a></li>
                    <li><a href="/blog/" className="hover:text-primary transition-colors">{tx(enNames,"وبلاگ و فهرست خواننده‌ها","Blog & artist index")}</a></li>
                    <li><a href="/sources/" className="hover:text-primary transition-colors">{tx(enNames,"منابع و حقوق","Sources & rights")}</a></li>
                    <li><a href="/blog/guitareman/" className="hover:text-primary transition-colors">{tx(enNames,"یادبود گیتارمن","GuitareMan tribute")}</a></li>
                    <li><a href="/about/" onClick={spa("/about/")} className="hover:text-primary transition-colors">{tx(enNames,"درباره‌ی ما","About us")}</a></li>
                    <li><a href="/contact/" onClick={spa("/contact/")} className="hover:text-primary transition-colors">{tx(enNames,"تماس با ما","Contact us")}</a></li>
                    <li><a href="/privacy/" onClick={spa("/privacy/")} className="hover:text-primary transition-colors">{tx(enNames,"حریم خصوصی","Privacy")}</a></li>
                    <li><a href="https://t.me/gitarking_ir" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">{tx(enNames,"کانال تلگرام","Telegram channel")}</a></li>
                  </ul>
                </div>
                <div>
                  <p className="font-bold mb-2.5 text-foreground">{tx(enNames,"سبک‌ها","Genres")}</p>
                  <ul className="space-y-1.5 text-muted-foreground">
                    {GENRES.slice(1).map((g) => (
                      <li key={g}>
                        <a
                          href={`/chords/?cat=${g==="پاپ"?"pop":g==="فولک"?"folk":g==="راک"?"rock":"traditional"}`}
                          onClick={() => { setGenre(g as (typeof GENRES)[number]); setChordsCat(g==="پاپ"?"pop":g==="فولک"?"folk":g==="راک"?"rock":"traditional"); setChordsShown(24); }}
                          className="hover:text-primary transition-colors"
                        >
                          {tx(enNames,`اکوردهای ${g}`,`${genreEn(g)} chords`)}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div
                aria-hidden
                className="font-display font-black text-center text-[13vw] leading-[1.15] pb-4 select-none text-transparent overflow-hidden [-webkit-text-stroke:1.2px_color-mix(in_oklab,var(--gold)_55%,transparent)]"
              >
                Guitar King
              </div>
              <div className="border-t">
                <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
                  <p className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-primary" aria-hidden />
                    {tx(enNames,"حقوق آهنگ‌ها و پوسترها متعلق به صاحبان آن‌هاست.","Song and poster rights belong to their owners.")}
                  </p>
                </div>
              </div>
            </footer>
            </>) : (<div id="archive" aria-hidden className="mx-auto w-full max-w-6xl px-4" style={{minHeight:1800}} />)}
          </>
        )}
      </main>
      {/* gk-v154: More is a NORMAL page, not an overlay over
          everything. It used to sit OUTSIDE the isolate panel
          (z-40, later in DOM), so it covered the header and the
          mini-player (both confined inside the panel's stacking
          context) and every popup rendered inside the panel fell
          underneath it (Mohammad: «صفحه more باید مثل صفحه عادی
          باشه»). Inside the panel at z-30 it covers only page
          content: header z-40, player z-45, dialogs z-70, search
          z-65, toast z-100 and the bottom nav z-50 all stay above
          it, exactly like every other page. pt clears the 64px
          sticky header. */}
      {moreOpen&&(
        <div className="gk-view fixed inset-0 z-30 overflow-y-auto overflow-x-hidden bg-background lg:hidden" role="region" aria-label={tx(enNames,"بیشتر","More")}>
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(110%_100%_at_50%_0%,oklch(0.545_0.212_26/0.20),transparent_72%)]" />
          <div className={"relative mx-auto w-full max-w-md px-5 pb-32 " + (playerHasSong && dockMode === "float-top" ? "pt-[140px]" : "pt-[92px]")}>
            <div className="flex items-center justify-between px-1">
              <h2 className="font-fantasy text-[28px] leading-[1.4]">{tx(enNames,"بیشتر","More")}</h2>
              <button type="button" onClick={()=>setMoreOpen(false)} aria-label={tx(enNames,"بستن","Close")} className="gk-nav-material gk-more-panel flex h-10 w-10 items-center justify-center rounded-full transition active:scale-95"><X className="h-[18px] w-[18px]" /></button>
            </div>

            {/* one quiet glass sheet, exact bottom-nav material */}
            <div className="gk-nav-material gk-more-panel gk-more-in mt-5 overflow-hidden rounded-[28px] p-2">
              <a href="/account/" onClick={()=>{setTab("more");setMoreOpen(false);}} className="flex items-center gap-3.5 rounded-full py-2 pe-4 ps-2 transition hover:bg-foreground/[0.05] active:scale-[0.99]">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-white shadow-[0_6px_16px_-6px_rgba(220,38,38,.65)]"><UserRound className="h-[22px] w-[22px]" /></span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15.5px] font-black leading-snug">{tx(enNames,"پنل کاربری","Your account")}</span>
                  <span className="block truncate text-[12px] font-bold text-muted-foreground">{tx(enNames,"ورود، کتابخانه و همگام‌سازی","Sign in, library and sync")}</span>
                </span>
                <ChevronLeft className="h-[18px] w-[18px] shrink-0 text-muted-foreground ltr:rotate-180" />
              </a>
              <div aria-hidden className="mx-4 my-1.5 h-px bg-foreground/[0.07]" />
              {[{href:"/blog/",label:"وبلاگ",labelEn:"Blog",Icon:Sparkles},{href:"/contact/",label:"تماس با ما",labelEn:"Contact",Icon:Mail},{href:"/about/",label:"درباره‌ی گیتارکینگ",labelEn:"About",Icon:Info},{href:"/privacy/",label:"حریم خصوصی",labelEn:"Privacy",Icon:Shield},...(writerAccess?[{href:"/writer/",label:"پنل نویسندگی",labelEn:"Writer panel",Icon:PenLine}]:[])].map(({href,label,labelEn,Icon},i)=>(
                <a key={label} href={href} onClick={()=>{setTab("more");setMoreOpen(false);}} style={{animationDelay:`${40+i*35}ms`}} className="gk-more-in flex items-center gap-3.5 rounded-full px-4 py-[13px] transition hover:bg-foreground/[0.05] active:scale-[0.99]">
                  <Icon className="h-5 w-5 shrink-0 text-primary" strokeWidth={2} />
                  <span className="min-w-0 flex-1 truncate text-[15px] font-bold">{enNames?labelEn:label}</span>
                  <ChevronLeft className="h-[18px] w-[18px] shrink-0 text-muted-foreground ltr:rotate-180" />
                </a>
              ))}
              <a href="https://t.me/gitarking_ir" target="_blank" rel="noopener noreferrer" style={{animationDelay:"220ms"}} className="gk-more-in flex items-center gap-3.5 rounded-full px-4 py-[13px] transition hover:bg-foreground/[0.05] active:scale-[0.99]">
                <Send className="h-5 w-5 shrink-0 -scale-x-100 text-primary" strokeWidth={2} />
                <span className="min-w-0 flex-1 truncate text-[15px] font-bold">{tx(enNames,"کانال تلگرام","Telegram channel")}</span>
                <span className="shrink-0 text-[12px] font-bold text-muted-foreground/70" dir="ltr">@gitarking_ir</span>
              </a>
            </div>

            <div className="gk-nav-material gk-more-panel gk-more-in mt-3 overflow-hidden rounded-[28px] p-2" style={{animationDelay:"120ms"}}>
              {[
                {label:tx(enNames,"ظاهر","Appearance"),Icon:theme==="auto"?MonitorSmartphone:resolvedTheme==="dark"?Moon:Sun,options:[{text:tx(enNames,"خودکار","Auto"),active:theme==="auto",onClick:()=>setThemePref("auto")},{text:tx(enNames,"روشن","Light"),active:theme==="light",onClick:()=>setThemePref("light")},{text:tx(enNames,"تاریک","Dark"),active:theme==="dark",onClick:()=>setThemePref("dark")}]},
                {label:tx(enNames,"اسم خواننده‌ها","Artist names"),Icon:null,options:[{text:"فارسی",active:!enNames,onClick:()=>setEnNames(false)},{text:"EN",active:enNames,onClick:()=>setEnNames(true)}]},
                {label:tx(enNames,"پس‌زمینه خواننده","Singer background"),Icon:null,options:[{text:tx(enNames,"خاموش","Off"),active:!mobileWallpaper,onClick:()=>setMobileWallpaper(false)},{text:tx(enNames,"روشن","On"),active:mobileWallpaper,onClick:()=>setMobileWallpaper(true)}]},
              ].map(({label,Icon,options},i)=>(
                <div key={label}>
                  {i>0&&<div aria-hidden className="mx-4 h-px bg-foreground/[0.07]" />}
                  <div className="flex items-center gap-3 px-4 py-2.5">
                    {Icon?<Icon className="h-5 w-5 shrink-0 text-primary" strokeWidth={2} />:<span aria-hidden className="w-5 shrink-0" />}
                    <span className="min-w-0 flex-1 truncate text-[14.5px] font-bold">{label}</span>
                    <span className="flex shrink-0 rounded-full bg-foreground/[0.06] p-[3px]">
                      {options.map(o=>(
                        <button key={o.text} type="button" onClick={o.onClick} aria-pressed={o.active} className={cn("rounded-full px-3.5 py-1.5 text-[12.5px] font-black transition active:scale-95",o.active?"gk-glass-on":"text-muted-foreground")}>{o.text}</button>
                      ))}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-7 text-center text-[11px] font-bold tracking-wide text-muted-foreground">{tx(enNames,"گیتارکینگ","GUITARKING")}</p>
          </div>
        </div>
      )}
      </div>
     </div>
      {searchOpen && (
        <div role="dialog" aria-modal="true" aria-label={tx(enNames,"جستجو","Search")} className="gk-view fixed inset-0 z-[65] overflow-y-auto bg-background/97 backdrop-blur-xl">
          <div className="mx-auto max-w-2xl px-4 pb-24 pt-5">
            <div className="flex items-center gap-3">
              <label className="flex flex-1 items-center gap-3 rounded-full bg-foreground/[0.08] px-5 py-3.5 ring-1 ring-foreground/10 focus-within:ring-2 focus-within:ring-primary">
                <Search className="h-6 w-6 shrink-0 text-primary"/>
                <input autoFocus aria-label={tx(enNames,"جستجوی آهنگ، خواننده یا کلید","Search song, artist or key")} value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&query.trim()){const singer=artistResults(query.trim(),genre)[0];const exact=singer&&(normQ(singer.name)===normQ(query.trim())||normQ(homeArtistEn(singer.name))===normQ(query.trim()));if(exact){setSearchOpen(false);openArtist(singer.name);return;}const first=SONGS.find(x=>(genre==="همه"||x.genre===genre)&&matchSong(x,query.trim()));if(first){setSearchOpen(false);openSong(first.slug);}else if(singer){setSearchOpen(false);openArtist(singer.name);}}}} placeholder={tx(enNames,"آهنگ، خواننده یا کلید… مثلا Em","Song, artist or key… e.g. Em")} className="gk-search-input w-full min-w-0 bg-transparent text-lg outline-none placeholder:text-muted-foreground"/>
              </label>
              <button type="button" onClick={()=>setSearchOpen(false)} aria-label={tx(enNames,"بستن جستجو","Close search")} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full ring-1 ring-foreground/15"><X className="h-6 w-6"/></button>
            </div>
            <div className="mt-4 flex gap-2 overflow-x-auto gk-shelf pb-1">{GENRES.map(g=><button key={g} onClick={()=>setGenre(g)} className={cn("gk-chip shrink-0",genre===g&&"gk-chip-on")}>{enNames?genreEn(g):g}</button>)}</div>
            {(()=>{const q=query.trim();const list=SONGS.filter(x=>(genre==="همه"||x.genre===genre)&&matchSong(x,q));const singers=q?artistResults(q,genre):[];return (list.length||singers.length)?<>
              {singers.length>0&&<div className="mt-6"><h3 className="font-fantasy text-2xl">{tx(enNames,"خواننده‌ها","Singers")}</h3><div className="mt-2 space-y-1">{singers.map(g=><ArtistRow key={g.name} name={g.name} count={g.songs.length} poster={songPoster(g.songs[0])} onOpen={()=>{setSearchOpen(false);openArtist(g.name);}}/>)}</div></div>}
              {list.length>0&&<><h3 className="mt-6 font-fantasy text-2xl">{tx(enNames,"آهنگ‌ها","Songs")}</h3><div className="mt-2 space-y-1">{list.slice(0,searchShown).map(song=><SongRow key={song.slug} song={song} liked={likes.includes(song.slug)} onLike={()=>toggleLike(song.slug)} onOpen={()=>{setSearchOpen(false);openSong(song.slug);}} onOpenArtist={(n)=>{setSearchOpen(false);openArtist(n);}}/>)}</div>{list.length>searchShown&&<div className="mt-5 text-center"><button type="button" onClick={()=>setSearchShown(n=>n+24)} className="gk-btn gk-btn-red px-6 py-2.5 text-sm font-bold">{tx(enNames,`نمایش بیشتر (${list.length-searchShown} تای دیگه)`,`Show more (${list.length-searchShown} more)`)}</button></div>}</>}
            </>:<EmptyState title={tx(enNames,"چیزی پیدا نشد","Nothing found")} body={tx(enNames,"یه اسم دیگه امتحان کن؛ فینگلیش هم می‌تونی بنویسی.","Try another name — Finglish works too.")} />;})()}
          </div>
        </div>)}
      {keysOpen && (
        <div role="dialog" aria-modal="true" aria-label={tx(enNames,"کلیدهای میانبر","Keyboard shortcuts")} className="gk-dialog-overlay fixed inset-0 z-[70] flex items-center justify-center p-4 backdrop-blur-md" onClick={() => setKeysOpen(false)}>
          <div className="gk-dialog-panel gk-view w-full max-w-sm rounded-[1.75rem] p-6 ring-1 ring-foreground/10 backdrop-blur-xl" onClick={e => e.stopPropagation()}>
            <h3 className="font-black text-lg">{tx(enNames,"کلیدهای میانبر","Keyboard shortcuts")}</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[["Space",tx(enNames,"پخش / توقف","Play / pause")],["← →",tx(enNames,"۵ ثانیه عقب / جلو","5 seconds back / forward")],["↑ ↓",tx(enNames,"صدا","Volume")],["M",tx(enNames,"بی‌صدا","Mute")],["+ −",tx(enNames,"تغییر گام","Transpose")],["0",tx(enNames,"گام اصلی","Original key")],["/",tx(enNames,"جستجو","Search")],["H",tx(enNames,"خانه","Home")],["L",tx(enNames,"کتابخانه / ۱۰ ثانیه جلو در برگه","Library / 10 seconds forward on the sheet")],["T",tx(enNames,"تم روشن / تاریک","Light / dark theme")],["?",tx(enNames,"همین راهنما","This guide")],["Esc",tx(enNames,"بستن","Close")]].map(([k,v]) => (
                <li key={k} className="flex items-center justify-between"><span>{v}</span><span className="gk-kbd">{k}</span></li>
              ))}
            </ul>
          </div>
        </div>
      )}
      {offline&&<div role="status" className="fixed bottom-24 left-1/2 z-[100] flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-foreground/[0.08] px-5 py-2.5 text-sm font-bold ring-1 ring-primary/40 backdrop-blur-xl shadow-2xl lg:bottom-8"><span className="h-1.5 w-1.5 rotate-45 bg-primary" aria-hidden />{tx(enNames,"اتصال قطع شد؛ وقتی وصل شدی ادامه بده","Offline — continue when you reconnect")}</div>}

      {dropChoice&&(
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" onClick={()=>setDropChoice(null)}>
          <div className="gk-nav-material gk-drop-panel w-full max-w-sm rounded-[2rem] p-5" onClick={(e)=>e.stopPropagation()}>
            <div className="flex items-center gap-3.5 px-1">
              {dropChoice.kind==="song"&&getSong(dropChoice.slug)&&<img src={songPoster(getSong(dropChoice.slug)!)} alt="" className="h-14 w-14 shrink-0 rounded-2xl object-cover" draggable={false}/>}
              {dropChoice.kind==="artist"&&<span className="gk-drop-ic !h-14 !w-14"><Library className="h-6 w-6"/></span>}
              <div className="min-w-0 flex-1">
                <h2 className="truncate text-[17px] font-black leading-6">{dropChoice.kind==="song"
                  ? (enNames?homeEn(getSong(dropChoice.slug)||{title:dropChoice.slug,artist:""} as SongMeta).title:(getSong(dropChoice.slug)?.title||dropChoice.slug))
                  : (enNames?homeArtistEn(dropChoice.name):dropChoice.name)}</h2>
                <p className="truncate text-[13px] font-bold text-muted-foreground">{dropChoice.kind==="song"
                  ? tx(enNames,`از ${getSong(dropChoice.slug)?.artist||""} — کجا بره؟`,`by ${getSong(dropChoice.slug)?homeEn(getSong(dropChoice.slug)!).artist:""} — add to…`)
                  : tx(enNames,"خواننده رو دنبال کنی؟","Follow this artist?")}</p>
              </div>
              <button type="button" aria-label={tx(enNames,"بستن","Close")} onClick={()=>setDropChoice(null)} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition hover:bg-foreground/[0.07] hover:text-foreground"><X className="h-5 w-5"/></button>
            </div>
            <div className="mt-3">
              <button type="button" className="gk-drop-row"
                onClick={()=>{if(dropChoice.kind==="song")dropSong(dropChoice.slug);else dropArtist(dropChoice.name);setDropChoice(null);}}>
                <span className="gk-drop-ic"><Heart className="h-5 w-5 fill-primary"/></span>
                <span className="flex-1">{dropChoice.kind==="song"?tx(enNames,"پسندیده‌ها","Favorites"):tx(enNames,"دنبال کردن خواننده","Follow artist")}</span>
                <span className="text-xs font-black text-primary">Add</span>
              </button>
              {dropChoice.kind==="song"&&folders.map(f=>(
                <button key={f.id} type="button" className="gk-drop-row"
                  onClick={()=>{dropSong(dropChoice.slug,f.id);setDropChoice(null);}}>
                  <span className="gk-drop-ic"><ListMusic className="h-5 w-5"/></span>
                  <span className="min-w-0 flex-1 truncate">{f.name}</span>
                  <span className="text-xs font-bold text-muted-foreground">{f.songs.length}</span>
                </button>
              ))}
              {dropChoice.kind==="song"&&(
                <form className="gk-drop-sep flex items-center gap-2.5 px-1.5 pb-1 pt-3.5" onSubmit={(e)=>{e.preventDefault();const name=dropFolderName.trim();if(!name)return;const f=createFolder(name);dropSong(dropChoice.slug,f.id);setDropChoice(null);}}>
                  <input value={dropFolderName} onChange={(e)=>setDropFolderName(e.target.value)} placeholder={tx(enNames,"فولدر جدید…","New folder…")}
                    className="min-w-0 flex-1 rounded-full bg-foreground/[0.06] px-4 py-2.5 font-bold outline-none placeholder:text-muted-foreground/70 focus:bg-foreground/[0.09]"/>
                  <button type="submit" disabled={!dropFolderName.trim()} className="shrink-0 rounded-full bg-primary px-5 py-2.5 text-sm font-black text-white transition hover:brightness-110 disabled:opacity-35">{tx(enNames,"بساز","Create")}</button>
                </form>
              )}
              {dropChoice.kind==="artist"&&<p className="px-1.5 pb-1 pt-3 text-[13px] font-bold leading-6 text-muted-foreground">{tx(enNames,"فولدرها برای آهنگ‌هان؛ خواننده با دنبال کردن میاد تو کتابخونه‌ت.","Folders hold songs; following puts the artist in your library.")}</p>}
            </div>
          </div>
        </div>
      )}
      {toast&&<div role="status" className="fixed bottom-24 left-1/2 z-[100] -translate-x-1/2 gk-glass rounded-full px-5 py-2.5 font-bold shadow-2xl lg:bottom-8">{toast}</div>}
      {/* ── mobile bottom nav + More: floating glass pill, red active
          state, no dots anywhere; extras in an organised More sheet ── */}
      <nav className="fixed inset-x-4 bottom-4 z-50 lg:hidden" style={{paddingBottom:"env(safe-area-inset-bottom)",touchAction:"none"}} aria-label={tx(enNames,"ناوبری اصلی","Main navigation")}
        onPointerDown={(e)=>{ if(mergedPlayer||dockMode==="float-bottom") navSwipeRef.current={y:e.clientY,t:Date.now()}; }}
        onPointerUp={(e)=>{ const st=navSwipeRef.current; navSwipeRef.current=null; if(!st) return; const dy=e.clientY-st.y;
          /* gk-v148: hidden in nav -> swipe up brings the merged player
             back, a longer pull floats it to the top; merged visible ->
             swipe up floats it, swipe down hides it into the nav */
          if(mergedPlayer && dy<-26){ navSuppressClickRef.current=true; setPlayerDockMode(dy<-140?"float-top":"float-bottom"); }
          else if(dockMode==="float-bottom" && dy<-40){ navSuppressClickRef.current=true; setPlayerDockMode(dy<-160?"float-top":"float-above"); }
          else if(dockMode==="float-bottom" && dy>36){ navSuppressClickRef.current=true; setPlayerDockMode("merged"); } }}
        onClickCapture={(e)=>{ if(navSuppressClickRef.current){ navSuppressClickRef.current=false; e.preventDefault(); e.stopPropagation(); } }}
        onPointerCancel={()=>{navSwipeRef.current=null;}}>
        <div className="gk-bottom-nav gk-nav-material relative mx-auto grid h-[72px] max-w-md grid-cols-5 items-center gap-1 rounded-full px-2">
          {mergedPlayer && <MergedSeekBar enMode={enNames} />}
          {[{href:"./",label:"خانه",labelEn:"Home",Icon:HomeIcon,active:activeTab==="home"&&!moreOpen},{href:"/search/",label:"جستجو",labelEn:"Search",Icon:Search,active:activeTab==="search"&&!moreOpen},{href:"/tuner/",label:"کوک",labelEn:"Tuner",Icon:Gauge,active:activeTab==="tuner"&&!moreOpen},{href:"/library/",label:"کتابخانه",labelEn:"Library",Icon:Library,active:activeTab==="library"&&!moreOpen}].map(({href,label,labelEn,Icon,active})=>{
            const isHome = href==="./";
            if(isHome && mergedPlayer && !longPaused){
              return <MergedHomeButton key={label} enMode={enNames} onHome={()=>{setMoreOpen(false);onHomeClick({preventDefault:()=>{},button:0} as React.MouseEvent);}} />;
            }
            return (
            <a key={label} href={href} {...(href==="/library/"?{"data-gk-library-drop":""}:{})} onDragOver={href==="/library/"?(e)=>{if(isGkDrag(e)){e.preventDefault();e.currentTarget.classList.add("gk-drop-over");}}:undefined} onDragLeave={href==="/library/"?(e)=>e.currentTarget.classList.remove("gk-drop-over"):undefined} onDrop={href==="/library/"?(e)=>{e.preventDefault();e.currentTarget.classList.remove("gk-drop-over");const p=getGkDrag(e);if(p){setDropFolderName("");setDropChoice(p);}}:undefined} onClick={onTabClick(href==="./"?"home":href==="/search/"?"search":href==="/tuner/"?"tuner":"library")} aria-current={active?"page":undefined} className={cn("flex h-[56px] flex-col items-center justify-center gap-[3px] rounded-full text-[10.5px] leading-none tracking-tight transition-all duration-300 active:scale-[.96]",active?"font-black text-primary":"font-bold text-muted-foreground/85")}>
              <span className="flex items-center justify-center"><Icon className={cn("h-[21px] w-[21px] transition-transform duration-300",active&&"-translate-y-px")} strokeWidth={active?2.4:1.9} />{href==="/library/"&&<span className="gk-drop-add" aria-hidden>+</span>}</span>{enNames?labelEn:label}
            </a>
            );
          })}
          <button type="button" onClick={()=>{if(moreOpen)setMoreOpen(false);else goTab("more");}} aria-expanded={moreOpen} aria-current={moreOpen?"page":undefined} className={cn("flex h-[56px] flex-col items-center justify-center gap-[3px] rounded-full text-[10.5px] leading-none tracking-tight transition-all duration-300 active:scale-[.96]",(moreOpen||activeTab==="more")?"font-black text-primary":"font-bold text-muted-foreground/85")}>
            <LayoutGrid className={cn("h-[21px] w-[21px] transition-transform duration-300",moreOpen&&"-translate-y-px drop-shadow-[0_2px_8px_rgba(220,38,38,.45)]")} strokeWidth={moreOpen?2.4:1.9} />{tx(enNames,"بیشتر","More")}
          </button>
        </div>
      </nav>
    </div>
  );
}

/* ── trust pages: about / contact / privacy (real content, no fake
   phone or email; contact is the Telegram channel) ── */
function TrustView({ kind, en }: { kind: "about" | "contact" | "privacy"; en: boolean }) {
  const pill = "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold ring-1 ring-foreground/15 backdrop-blur transition hover:ring-primary/60";
  const body = kind === "about" ? [
    tx(en, "گیتارکینگ آرشیو آماده‌ی آکورد گیتار آهنگ‌های فارسی است؛ برای هر آهنگ متن ترانه و آکوردها روی کلمه‌ی درست نوشته شده تا هنگام نواختن و خواندن، جای تغییر آکورد را دقیق ببینی. آکورد هر آهنگ را می‌توانی با تغییر گام به کلید دلخواه ببری، با پخش همزمان آهنگ دنبال کنی و برگه‌ی آکورد را برای چاپ یا تمرین ذخیره کنی.",
           "GuitarKing is a ready archive of guitar chords for Persian songs; lyrics and chords are anchored above the exact word so you see precisely where each change falls. Transpose any song to your key, play along with the recording, and save the chord sheet for printing and practice."),
    tx(en, "بیشتر آکوردها با موتور تشخیص آکورد خود گیتارکینگ از روی صدای آهنگ نوشته و دستی بازبینی می‌شوند. بخشی از آرشیو قدیمی از آرشیو شخصی ما و بخشی با اجازه‌ی صاحب «گیتارمن» از آرشیو گیتارمن آمده و با همان اعتبار مشخص شده است. گیتارکینگ آپلودر فایل صوتی نیست؛ همه‌ی آکوردها آماده، رایگان و بدون ثبت‌نام در دسترس‌اند.",
           "Most chords are written by GuitarKing's own chord-detection engine from the audio and reviewed by hand. Part of the old archive is ours, and part comes from the GuitareMan archive with its owner's permission, credited as such. GuitarKing is not an audio uploader; every sheet is ready, free and needs no sign-up."),
  ] : kind === "contact" ? [
    tx(en, "برای درخواست آکورد یک آهنگ، گزارش خطای آکورد، یا درخواست حذف و اصلاح، از کانال تلگرام گیتارکینگ با ما در تماس باش. تازه‌ترین آکوردها هم همان‌جا منتشر می‌شوند.",
           "For a chord request, a chord correction, or a removal/correction request, reach us through the GuitarKing Telegram channel. New chords are announced there too."),
  ] : [
    tx(en, "بدون حساب کاربری هیچ داده شخصی‌ای از تو ذخیره نمی‌شود؛ کتابخانه و تنظیمات فقط در مرورگر خودت است. با ساخت حساب، نام، ایمیل، رمز (فقط به‌صورت هش) و داده کتابخانه‌ات روی سرور ابری گیتارکینگ (Cloudflare) ذخیره می‌شود تا بین دستگاه‌ها همگام شود؛ به هیچ‌کس فروخته یا داده نمی‌شود.",
           "Without an account no personal data is stored; your library and settings live only in your browser. With an account, your name, email, password (hashed only) and library data are stored on GuitarKing's cloud server (Cloudflare) to sync across devices; never sold or shared."),
    tx(en, "آمار بازدید با GoatCounter و بدون کوکی و ردیابی شخصی است. برای جلوگیری از حمله و اسپم، تلاش‌های ورود و ثبت‌نام (آی‌پی و ایمیل) در یک لاگ امنیتی روی سرور ثبت می‌شود و حداکثر ۲۴ ساعت نگه داشته می‌شود. حذف حساب و داده‌ها از صفحه‌ی منابع و حقوق درخواست داده می‌شود؛ رمزت را هرگز برای کسی ننویس.",
           "Visit stats use GoatCounter with no cookies or personal tracking. Login/registration attempts (IP and email) are kept in a server security log for at most 24 hours. Account and data deletion is requested from the Sources & rights page; never send your password to anyone."),
  ];
  const title = kind === "about" ? tx(en, "درباره‌ی گیتارکینگ", "About GuitarKing")
    : kind === "contact" ? tx(en, "تماس با گیتارکینگ", "Contact GuitarKing")
    : tx(en, "حریم خصوصی", "Privacy");
  if (kind === "contact") {
    const purposes = [
      { fa: "درخواست آکورد", en: "Request a chord", dfa: "آهنگی که آکوردش را می‌خواهی بگو؛ اسم آهنگ و خواننده کافی است.", den: "Tell us the song you want chords for — title and artist are enough.", msg: "سلام گیتارکینگ، درخواست آکورد دارم: " },
      { fa: "گزارش خطای آکورد", en: "Report a wrong chord", dfa: "جای دقیق خطا را بگو؛ کدام آهنگ، کدام مصرع، و آکورد درست به گوشت چیست.", den: "Point to the exact spot: which song, which line, and what your ear hears instead.", msg: "سلام گیتارکینگ، یک خطای آکورد دیدم: " },
      { fa: "حذف یا اصلاح محتوا", en: "Removal or correction", dfa: "اگر صاحب اثر هستی و حذف یا اصلاح می‌خواهی، لینک صفحه و توضیح کوتاه بفرست.", den: "If you own the work and want it removed or corrected, send the page link and a short note.", msg: "سلام گیتارکینگ، درخواست حذف/اصلاح محتوا دارم: " },
    ];
    return (
      <section className="gk-view mx-auto w-full max-w-4xl px-4 py-10 sm:py-14">
        <div className="relative overflow-hidden rounded-[2rem] px-6 py-12 text-center ring-1 ring-foreground/10 backdrop-blur sm:px-10" style={{background:"radial-gradient(70% 90% at 50% 0%, oklch(0.545 0.212 26 / 0.22), transparent 70%)"}}>
          <img src="/emblem.svg" alt="" width={64} height={70} className="relative mx-auto w-14 drop-shadow-[0_10px_24px_oklch(0.545_0.212_26/0.45)]" aria-hidden />
          <h1 className="relative mt-5 font-fantasy text-3xl sm:text-5xl">{title}</h1>
          <p className="relative mx-auto mt-4 max-w-xl leading-8 text-muted-foreground">{tx(en,"سریع‌ترین راه رسیدن به ما تلگرام است؛ درخواست آکورد، گزارش خطا یا حذف محتوا را همان‌جا بفرست. تازه‌ترین آکوردها هم در کانال منتشر می‌شوند.","Telegram is the fastest way to reach us — send chord requests, corrections or removal requests there. New chords are announced on the channel too.")}</p>
          <a href="https://t.me/gitarking_ir" target="_blank" rel="noopener noreferrer" className="relative mt-7 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 font-black text-white shadow-[0_12px_32px_-10px_oklch(0.545_0.212_26/0.7)] transition hover:brightness-110">
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 -translate-x-px translate-y-px" aria-hidden="true"><path d="M21.9 4.4 18.8 19c-.23 1.03-.85 1.28-1.72.8l-4.76-3.51-2.3 2.21c-.25.26-.47.47-.96.47l.35-4.96 9.03-8.16c.39-.35-.09-.54-.61-.2L7.68 12.68 2.87 11.18c-1.05-.33-1.07-1.05.22-1.55l18.8-7.25c.87-.32 1.63.2 1.01 2.02Z"/></svg>
            <span dir="ltr">@gitarking_ir</span>
          </a>
          <p className="relative mt-4 text-sm text-muted-foreground">{tx(en,"معمولاً در چند روز کاری پاسخ می‌دهیم؛ درخواست‌های آکورد به صف انتشار اضافه می‌شوند و تضمین زمان ندارند.","We usually reply within a few working days; chord requests join the publishing queue with no guaranteed date.")}</p>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {purposes.map(x=>(
            <article key={x.en} className="flex flex-col rounded-[1.5rem] bg-foreground/[0.04] p-5 ring-1 ring-foreground/10 backdrop-blur transition hover:ring-primary/40">
              <h2 className="font-black">{tx(en,x.fa,x.en)}</h2>
              <p className="mt-2 flex-1 text-sm leading-7 text-muted-foreground">{tx(en,x.dfa,x.den)}</p>
              <a href={"https://t.me/share/url?url="+encodeURIComponent("https://gitarking.ir/contact/")+"&text="+encodeURIComponent(x.msg)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex w-fit items-center rounded-full px-4 py-2 text-sm font-bold ring-1 ring-foreground/15 transition hover:text-primary hover:ring-primary/60">{tx(en,"نوشتن در تلگرام","Write on Telegram")}</a>
            </article>
          ))}
        </div>
        <div className="mt-6 space-y-3 rounded-[1.5rem] bg-foreground/[0.04] p-5 text-sm leading-7 ring-1 ring-foreground/10 backdrop-blur sm:p-6">
          <h2 className="font-black">{tx(en,"پیش از پیام دادن","Before you write")}</h2>
          <p className="text-muted-foreground">{tx(en,"گیتارکینگ آپلودر فایل صوتی نیست؛ فایل آهنگ نفرست، اسم آهنگ و خواننده کافی است. رمز حسابت را هرگز برای کسی ننویس — ما هیچ‌وقت رمز نمی‌خواهیم.","GuitarKing is not an audio uploader — don't send audio files, the song and artist names are enough. Never send your password to anyone; we never ask for it.")}</p>
          <p className="text-muted-foreground">{tx(en,"ایمیل و شماره تلفن عمومی نداریم؛ تنها راه تماس همین تلگرام است تا پیامت گم نشود.","We have no public email or phone number; Telegram is the one contact route so your message doesn't get lost.")}</p>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <a className={pill} href="/about/" onClick={spa("/about/")}>{tx(en,"درباره‌ی ما","About us")}</a>
          <a className={pill} href="/privacy/" onClick={spa("/privacy/")}>{tx(en,"حریم خصوصی","Privacy")}</a>
          <a className={pill} href="/sources/" onClick={spa("/sources/")}>{tx(en,"منابع و حقوق","Sources & rights")}</a>
        </div>
        <p className="mt-8 text-center text-sm text-muted-foreground">{tx(en,"آخرین به‌روزرسانی: ","Last updated: ")}<time dateTime="2026-12-25">{tx(en,"۴ دی ۱۴۰۵","25 December 2026")}</time></p>
      </section>
    );
  }
  return (
    <section className="gk-view mx-auto w-full max-w-3xl px-4 py-10">
      <h1 className="font-fantasy text-3xl sm:text-4xl">{title}</h1>
      {body.map((p, i) => <p key={i} className="mt-5 leading-8 text-muted-foreground">{p}</p>)}
      <div className="mt-8 flex flex-wrap gap-2">
        <a className={pill} href="https://t.me/gitarking_ir" target="_blank" rel="noopener noreferrer">{tx(en, "کانال تلگرام گیتارکینگ", "GuitarKing on Telegram")}</a>
        <a className={pill} href="/about/" onClick={spa("/about/")}>{tx(en, "درباره‌ی ما", "About us")}</a>
        <a className={pill} href="/contact/" onClick={spa("/contact/")}>{tx(en, "تماس با ما", "Contact us")}</a>
        <a className={pill} href="/privacy/" onClick={spa("/privacy/")}>{tx(en, "حریم خصوصی", "Privacy")}</a>
        <a className={pill} href="/sources/" onClick={spa("/sources/")}>{tx(en, "منابع و حقوق", "Sources & rights")}</a>
      </div>
      <p className="mt-8 text-sm text-muted-foreground">
        {tx(en, "آخرین به‌روزرسانی: ", "Last updated: ")}<time dateTime="2026-12-25">{tx(en, "۴ دی ۱۴۰۵", "25 December 2026")}</time>
      </p>
    </section>
  );
}

/* ── small components ─────────────────────────────────────────────────── */


/* singer orb: circular avatar and name only; draggable to library */
function ArtistOrb({name,poster,big,onOpen}:{name:string;count:number;poster:string;big?:boolean;onOpen:()=>void}){
  const enMode=useEnNames();
  return <a href={artistUrl(name)} draggable title={tx(enMode,"بکش و بنداز تو کتابخانه","Drag into your library")} data-gk-drag={JSON.stringify({kind:"artist",name})} onDragStart={(e)=>setGkDrag(e,{kind:"artist",name})} onClick={(e)=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();onOpen();}} className="group block w-28 shrink-0 cursor-grab text-center">
    <span className="relative mx-auto block w-fit">
      <img src={artistProfile(name)?.avatar ?? poster} alt={tx(enMode,`آواتار ${name}`,`${homeArtistEn(name)} avatar`)} width={224} height={224} loading="lazy" decoding="async" className={cn("h-28 w-28 rounded-full object-cover shadow-2xl transition group-hover:scale-[1.04]",big?"border-2 border-primary":"ring-1 ring-foreground/10")}/>
    </span>
    <span dir={enMode?"ltr":undefined} className={(enMode?"font-magazine ":"")+"mt-3 block w-full truncate text-center text-[16px] font-extrabold transition group-hover:text-primary"}>{enMode?homeArtistEn(name):name}</span>
  </a>;
}
/* singer profile result row (search + full singer grid) */
function ArtistRow({name,poster,onOpen}:{name:string;count:number;poster:string;onOpen:()=>void}){
  const enMode=useEnNames();
  return <a href={artistUrl(name)} draggable title={tx(enMode,"بکش و بنداز تو کتابخانه","Drag into your library")} data-gk-drag={JSON.stringify({kind:"artist",name})} onDragStart={(e)=>setGkDrag(e,{kind:"artist",name})} onClick={(e)=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();onOpen();}} aria-label={tx(enMode,`پروفایل ${name}`,`${homeArtistEn(name)} profile`)} className="group flex w-full cursor-grab items-center gap-3 rounded-2xl p-2 text-start transition hover:bg-foreground/[0.07]">
    <img src={artistProfile(name)?.avatar ?? poster} alt={tx(enMode,`آواتار ${name}`,`${homeArtistEn(name)} avatar`)} width={112} height={112} loading="lazy" decoding="async" className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-primary/40"/>
    <span className="min-w-0 flex-1">
      <span dir={enMode?"ltr":undefined} className={(enMode?"font-magazine ":"")+"block truncate text-[17px] font-extrabold transition group-hover:text-primary"}>{enMode?homeArtistEn(name):name}</span>
    </span>
    <span aria-hidden className="shrink-0 text-lg text-muted-foreground transition group-hover:text-primary">{enMode?"›":"‹"}</span>
  </a>;
}

function SongRow({song,liked,onLike,onOpen,onOpenArtist}:{song:SongMeta;liked:boolean;onLike:()=>void;onOpen:()=>void;onOpenArtist?:(n:string)=>void}){
  const enMode=useEnNames(); const en=enMode?homeEn(song):null;
  return <div draggable title={tx(enMode,"بکش و بنداز تو کتابخانه یا پوشه","Drag into your library or a folder")} data-gk-drag={JSON.stringify({kind:"song",slug:song.slug})} onDragStart={(e)=>setGkDrag(e,{kind:"song",slug:song.slug})} className="group flex cursor-grab items-center gap-3 rounded-lg p-2 transition hover:bg-foreground/[0.07]">
    <a href={songUrl(song.slug)} onClick={(e)=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();onOpen();}} aria-label={tx(enMode,`باز کردن آکورد ${song.title}`,`Open ${homeEn(song).title} chords`)} className="relative shrink-0"><Poster song={song} className="h-12 w-12 rounded object-cover"/></a>
    <span className="min-w-0 flex-1"><a href={artistUrl(song.artist)} draggable data-gk-drag={JSON.stringify({kind:"artist",name:primaryArtist(song.artist)})} onDragStart={(e)=>setGkDrag(e,{kind:"artist",name:primaryArtist(song.artist)})} onClick={(e)=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();onOpenArtist?onOpenArtist(primaryArtist(song.artist)):goArtist(song.artist);}} className={(en?"font-magazine-artist text-[11px] font-bold ":"text-xs font-bold ")+"-my-1.5 block max-w-full truncate py-1.5 text-start text-muted-foreground transition hover:text-primary hover:underline"}>{en?en.artist:song.artist}</a><a href={songUrl(song.slug)} onClick={(e)=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();onOpen();}} className={(en?"font-magazine text-[17px] ":"")+"block max-w-full truncate text-start font-bold leading-6 transition hover:text-primary"}>{en?en.title:song.title}</a></span>
    <span className="chord-latin hidden rounded bg-foreground/10 px-2 py-0.5 text-xs font-black text-primary sm:block">{song.key}</span>
    <button onClick={onLike} aria-label={liked?tx(enMode,`حذف ${song.title} از پسندیده‌ها`,`Remove ${homeEn(song).title} from liked songs`):tx(enMode,`پسندیدن ${song.title}`,`Like ${homeEn(song).title}`)} aria-pressed={liked} className="flex h-11 w-11 items-center justify-center"><Heart className={cn("h-5 w-5",liked?"fill-primary text-primary":"text-muted-foreground opacity-45 group-hover:opacity-100 group-focus-within:opacity-100")}/></button>
  </div>;
}
function Shelf({title,songs,likes,onLike,onOpen,more,onMore,onOpenArtist}:{title:string;songs:SongMeta[];likes:string[];onLike:(s:string)=>void;onOpen:(s:string)=>void;more?:string;onMore?:()=>void;onOpenArtist?:(n:string)=>void}){
  const enMode=useEnNames();
  const ref=useRef<HTMLDivElement>(null);
  const [ends,setEnds]=useState({back:true,fwd:false});
  const sync=useCallback(()=>{const el=ref.current;if(!el)return;const max=el.scrollWidth-el.clientWidth;const cur=Math.abs(el.scrollLeft);setEnds({back:cur<=4,fwd:max<=4||cur>=max-4});},[]);
  useEffect(()=>{sync();const el=ref.current;if(!el)return;el.addEventListener("scroll",sync,{passive:true});const ro=new ResizeObserver(sync);ro.observe(el);window.addEventListener("resize",sync);return ()=>{el.removeEventListener("scroll",sync);ro.disconnect();window.removeEventListener("resize",sync);};},[sync,songs.length,enMode]);
  if(!songs.length)return null;
  const go=(forward:boolean)=>{const el=ref.current;if(!el)return;document.dispatchEvent(new CustomEvent("gk-shelf-go",{detail:{el,delta:(forward?1:-1)*Math.max(240,el.clientWidth*0.8)}}));};
  const btn="flex h-9 w-9 items-center justify-center rounded-full bg-foreground/[0.07] text-lg transition hover:bg-foreground/15 disabled:opacity-30 disabled:pointer-events-none";
  const backBtn=<button key="b" type="button" disabled={ends.back} aria-label={tx(enMode,"قبلی","Previous")} onClick={()=>go(false)} className={btn}>{enMode?"‹":"›"}</button>;
  const fwdBtn=<button key="f" type="button" disabled={ends.fwd} aria-label={tx(enMode,"بعدی","Next")} onClick={()=>go(true)} className={btn}>{enMode?"›":"‹"}</button>;
  return <section className="mx-auto w-full max-w-6xl px-4 pt-9"><div className="flex items-end justify-between"><h2 className="text-2xl font-black">{onMore?<button type="button" onClick={onMore} className="transition hover:text-primary hover:underline">{title}</button>:more?<a href={more} className="transition hover:text-primary hover:underline">{title}</a>:title}</h2><span className="flex items-center gap-2">{(more||onMore)&&(more?<a href={more} className="text-sm font-bold text-muted-foreground hover:underline">{tx(enMode,"دیدن همه","See all")}</a>:<button type="button" onClick={onMore} className="text-sm font-bold text-muted-foreground hover:underline">{tx(enMode,"دیدن همه","See all")}</button>)}{backBtn}{fwdBtn}</span></div>
  <div ref={ref} className="gk-shelf -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 pb-2">{songs.map(song=>(
    <div key={song.slug} className="w-40 shrink-0 sm:w-44"><SongCard song={song} delay={0} liked={likes.includes(song.slug)} onLike={()=>onLike(song.slug)} onOpen={()=>onOpen(song.slug)} onOpenArtist={onOpenArtist}/></div>))}</div></section>;
}

function Poster({ song, className, eager }: { song: SongMeta; className?: string; eager?: boolean }) {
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
      width={640} height={640}
      loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async"
      onError={() => setErr(true)}
      className={className}
    />
  );
}

function NavLink({ href, children, onClick }: { href: string; children: React.ReactNode; onClick?: (e: React.MouseEvent) => void }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="relative hover:text-primary transition-colors after:absolute after:-bottom-2 after:right-1/2 after:translate-x-1/2 after:w-1.5 after:h-1.5 after:bg-primary after:rotate-45 after:scale-0 hover:after:scale-100 after:transition-transform"
    >
      {children}
    </a>
  );
}
