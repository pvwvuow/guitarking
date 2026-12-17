"use client";

/* ── کتابخانه‌ی تو — Spotify-like library ─────────────────────────────
   Pinned liked-songs playlist, user folders/playlists (create, rename,
   delete, add/remove chord songs), followed artists (add by name),
   recent. Everything persists in localStorage via the parent. */

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  FolderPlus,
  Heart,
  Library,
  ListMusic,
  MoreHorizontal,
  Pencil,
  Play,
  Plus,
  Search,
  Trash2,
  UserPlus,
  X,
} from "lucide-react";
import { EN_NAMES, getSong, type SongEntry } from "@/lib/songs";
import { artistProfile, songPoster } from "@/lib/artists";
import type { GkFolder } from "@/lib/library";
import { cn } from "@/lib/utils";
import { FolderCover } from "./folder-cover";
import { homeEn, homeArtistEn } from "@/lib/home-en";
import { useEnNames } from "@/lib/name-mode";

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

export interface LibraryViewProps {
  songs: SongEntry[];
  likes: string[];
  recent: string[];
  folders: GkFolder[];
  followedArtists: string[];
  filter: string;
  setFilter: (f: string) => void;
  openFolderId: string | null;
  setOpenFolderId: (id: string | null) => void;
  onToggleLike: (slug: string) => void;
  onOpenSong: (slug: string) => void;
  onOpenArtist: (name: string) => void;
  onCreateFolder: (name: string) => GkFolder;
  onRenameFolder: (id: string, name: string) => void;
  onDeleteFolder: (id: string) => void;
  onToggleSongInFolder: (folderId: string, slug: string) => void;
  onToggleArtist: (name: string) => void;
}

const FILTERS = ["همه", "پلی‌لیست‌ها", "خواننده‌ها", "پسندیده‌ها", "اخیرا دیده‌شده"];

export function LibraryView(p: LibraryViewProps) {
  const enMode = useEnNames();
  const [query, setQuery] = useState("");
  const [dialog, setDialog] = useState<null | "folder" | "artist">(null);
  const [toast, setToast] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2600);
  };

  const artistGroups = useMemo(() => {
    const map = new Map<string, SongEntry[]>();
    for (const s of p.songs) {
      const arr = map.get(s.artist);
      if (arr) arr.push(s);
      else map.set(s.artist, [s]);
    }
    return map;
  }, [p.songs]);

  const openFolder = p.folders.find((f) => f.id === p.openFolderId) ?? null;
  const likedSongs = p.likes.map(getSong).filter(Boolean) as SongEntry[];
  const recentSongs = p.recent.map(getSong).filter(Boolean) as SongEntry[];
  const q = query.trim();
  const matchName = (name: string) => !q || normQ(name).includes(normQ(q));

  if (openFolder || p.filter === "پسندیده‌ها-detail") {
    return (
      <FolderDetail
        {...p}
        folder={openFolder}
        likedSongs={likedSongs}
        showToast={showToast}
        toast={toast}
      />
    );
  }

  const showPlaylists = p.filter === "همه" || p.filter === "پلی‌لیست‌ها";
  const showArtists = p.filter === "همه" || p.filter === "خواننده‌ها";
  const showSongs = p.filter === "همه";
  const foldersShown = p.folders.filter((f) => matchName(f.name));
  const artistsShown = p.followedArtists.filter(matchName);
  const songsShown = p.songs.filter((s) => matchSong(s, q));

  return (
    <section className="gk-view mx-auto max-w-6xl px-4 py-8" aria-labelledby="library-h">
      {/* header */}
      <div className="flex flex-wrap items-end gap-5">
        <span className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[oklch(0.35_0.15_320)] shadow-2xl shadow-primary/30 sm:h-28 sm:w-28">
          <Library className="h-12 w-12 text-white" aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold">کتابخانه‌ی تو</p>
          <h1 id="library-h" className="font-fantasy text-4xl leading-[1.6] sm:text-5xl">آکوردهای من</h1>
          <p className="text-sm text-muted-foreground">
            {p.folders.length} پوشه · {p.followedArtists.length} خواننده · {p.likes.length} پسندیده
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setDialog("folder")}
            className="gk-btn gk-btn-red flex items-center gap-2 px-5 py-2.5 text-sm font-bold"
          >
            <FolderPlus className="h-5 w-5" aria-hidden /> پوشه‌ی جدید
          </button>
          <button
            type="button"
            onClick={() => setDialog("artist")}
            className="flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold ring-1 ring-foreground/20 transition hover:ring-primary/60 hover:text-primary"
          >
            <UserPlus className="h-5 w-5" aria-hidden /> افزودن خواننده
          </button>
        </div>
      </div>

      {/* filter chips + search */}
      <div className="mt-7 flex flex-wrap items-center gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={p.filter === f}
            onClick={() => p.setFilter(f)}
            className={cn("gk-chip shrink-0", p.filter === f && "gk-chip-on")}
          >
            {f}
          </button>
        ))}
        <label className="ms-auto flex min-w-52 flex-1 items-center gap-2 rounded-full bg-foreground/[0.07] px-4 py-2 ring-1 ring-foreground/10 focus-within:ring-primary sm:max-w-xs">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجو در کتابخانه…"
            aria-label="جستجو در کتابخانه"
            className="gk-search-input w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          {query && (
            <button type="button" aria-label="پاک کردن جستجو" onClick={() => setQuery("")}>
              <X className="h-4 w-4" />
            </button>
          )}
        </label>
      </div>

      {/* liked / recent shortcut lists */}
      {p.filter === "پسندیده‌ها" && (
        <SongList
          list={likedSongs.filter((s) => matchSong(s, q))}
          empty="اینجا هنوز خالیه؛ روی قلب یه آکورد بزن تا بیاد اینجا."
          {...p}
          showToast={showToast}
        />
      )}
      {p.filter === "اخیرا دیده‌شده" && (
        <SongList
          list={recentSongs.filter((s) => matchSong(s, q))}
          empty="هنوز آکوردی ندیدی؛ از صفحه‌ی آکوردها یکی رو باز کن."
          {...p}
          showToast={showToast}
        />
      )}

      {/* playlists */}
      {showPlaylists && (
        <div className="mt-6">
          {p.filter === "همه" && <h2 className="mb-2 text-xl font-black">پلی‌لیست‌ها</h2>}
          <button
            type="button"
            onClick={() => p.setFilter("پسندیده‌ها-detail")}
            className="flex w-full items-center gap-3 rounded-lg p-2 text-start transition hover:bg-foreground/[0.07]"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-primary to-[oklch(0.35_0.15_320)]">
              <Heart className="h-7 w-7 fill-white text-white" aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-bold">پسندیده‌ها</span>
              <span className="block text-sm text-muted-foreground">پلی‌لیست · {likedSongs.length} آکورد</span>
            </span>
          </button>
          {foldersShown.map((f) => (
            <FolderRow
              key={f.id}
              folder={f}
              onOpen={() => p.setOpenFolderId(f.id)}
              onRename={(name) => { p.onRenameFolder(f.id, name); showToast("اسم پوشه عوض شد"); }}
              onDelete={() => { p.onDeleteFolder(f.id); showToast(`پوشه‌ی «${f.name}» حذف شد`); }}
            />
          ))}
          {p.folders.length === 0 && (
            <p className="py-4 text-sm leading-7 text-muted-foreground">
              هنوز پوشه‌ای نداری. با «پوشه‌ی جدید» یه پلی‌لیست بساز و آکوردهایی که دوست داری رو توش بچین.
            </p>
          )}
        </div>
      )}

      {/* followed artists */}
      {showArtists && (
        <div className="mt-8">
          {p.filter === "همه" && <h2 className="mb-2 text-xl font-black">خواننده‌های تو</h2>}
          {artistsShown.map((name) => {
            const songs = artistGroups.get(name) ?? [];
            return (
              <div key={name} className="group flex items-center gap-3 rounded-lg p-2 transition hover:bg-foreground/[0.07]">
                <button
                  type="button"
                  disabled={songs.length === 0}
                  onClick={() => p.onOpenArtist(name)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-start disabled:cursor-default"
                  aria-label={songs.length ? `صفحه‌ی ${name}` : name}
                >
                  {songs[0] ? (
                    <img src={artistProfile(name)?.avatar ?? songs[0].poster} alt="" loading="lazy" className="h-14 w-14 shrink-0 rounded-full object-cover" />
                  ) : (
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-foreground/10 font-fantasy text-2xl text-primary">
                      {name.slice(0, 1)}
                    </span>
                  )}
                  <span className="min-w-0">
                    <span className={(enMode?"font-magazine ":"")+"block truncate font-bold"}>{enMode?homeArtistEn(name):name}</span>
                    <span className="block text-sm text-muted-foreground">
                      خواننده · {songs.length ? `${songs.length} آکورد` : "هنوز آکوردی ازش نداریم"}
                    </span>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => { p.onToggleArtist(name); showToast(`${name} از کتابخانه حذف شد`); }}
                  className="shrink-0 rounded-full px-4 py-1.5 text-sm font-bold ring-1 ring-foreground/25 transition hover:ring-primary/60 hover:text-primary"
                >
                  دنبال می‌کنی
                </button>
              </div>
            );
          })}
          {p.followedArtists.length === 0 && (
            <p className="py-4 text-sm leading-7 text-muted-foreground">
              هنوز خواننده‌ای به کتابخانه‌ت اضافه نکردی. اسمش رو با «افزودن خواننده» بزن تا اینجا بیاد.
            </p>
          )}
        </div>
      )}

      {/* all songs, add-to-folder from here */}
      {showSongs && (
        <div className="mt-8">
          <h2 className="mb-2 text-xl font-black">همه‌ی آکوردها</h2>
          <SongList list={songsShown} empty="چیزی پیدا نشد." {...p} showToast={showToast} />
        </div>
      )}

      {dialog === "folder" && (
        <NameDialog
          title="پوشه‌ی جدید"
          label="اسم پوشه"
          placeholder="مثلا: تمرین‌های من"
          submit="ساختن پوشه"
          onClose={() => setDialog(null)}
          onSubmit={(name) => {
            const f = p.onCreateFolder(name);
            setDialog(null);
            p.setOpenFolderId(f.id);
            showToast(`پوشه‌ی «${name}» ساخته شد`);
          }}
        />
      )}
      {dialog === "artist" && (
        <AddArtistDialog
          artists={[...artistGroups.keys()]}
          followed={p.followedArtists}
          counts={new Map([...artistGroups].map(([k, v]) => [k, v.length]))}
          onClose={() => setDialog(null)}
          onAdd={(name) => {
            p.onToggleArtist(name);
            setDialog(null);
            showToast(`${name} به کتابخانه اضافه شد`);
          }}
        />
      )}
      <Toast msg={toast} />
    </section>
  );
}

/* ── folder / liked detail ──────────────────────────────────────────── */

function FolderDetail(
  p: LibraryViewProps & { folder: GkFolder | null; likedSongs: SongEntry[]; showToast: (m: string) => void; toast: string }
) {
  const enMode = useEnNames();
  const [adding, setAdding] = useState(false);
  const [addQuery, setAddQuery] = useState("");
  const [renaming, setRenaming] = useState(false);
  const [name, setName] = useState(p.folder?.name ?? "");
  const isLiked = !p.folder;
  const songs = isLiked
    ? p.likedSongs
    : (p.folder!.songs.map(getSong).filter(Boolean) as SongEntry[]);
  const back = () => {
    p.setOpenFolderId(null);
    if (isLiked) p.setFilter("همه");
  };

  return (
    <section className="gk-view mx-auto max-w-6xl px-4 py-8" aria-labelledby="folder-h">
      <button type="button" onClick={back} className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-primary">
        <ArrowRight className="h-4 w-4" aria-hidden /> بازگشت به کتابخانه
      </button>
      <div className="mt-6 flex flex-wrap items-end gap-5">
        {isLiked ? (
          <span className="flex h-28 w-28 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[oklch(0.35_0.15_320)] shadow-2xl shadow-primary/30">
            <Heart className="h-14 w-14 fill-white text-white" aria-hidden />
          </span>
        ) : (
          <FolderCover folder={p.folder!} className="h-28 w-28 rounded-xl" iconClassName="h-12 w-12" />
        )}
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold">پلی‌لیست</p>
          {renaming && p.folder ? (
            <form
              className="mt-1 flex items-center gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                const n = name.trim();
                if (n) { p.onRenameFolder(p.folder!.id, n); p.showToast("اسم پوشه عوض شد"); }
                setRenaming(false);
              }}
            >
              <input
                autoFocus
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-label="اسم جدید پوشه"
                className="w-full max-w-sm rounded-lg bg-foreground/[0.08] px-4 py-2 text-2xl font-black outline-none ring-1 ring-primary"
              />
              <button type="submit" className="gk-btn gk-btn-red px-4 py-2 text-sm font-bold">ذخیره</button>
              <button type="button" onClick={() => setRenaming(false)} className="px-2 text-sm text-muted-foreground">لغو</button>
            </form>
          ) : (
            <h1 id="folder-h" className="font-fantasy text-4xl leading-[1.6] sm:text-5xl">
              {isLiked ? "پسندیده‌ها" : p.folder!.name}
            </h1>
          )}
          <p className="text-sm text-muted-foreground">{songs.length} آکورد</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {songs[0] && (
            <button
              type="button"
              onClick={() => p.onOpenSong(songs[0].slug)}
              className="gk-btn gk-btn-red flex items-center gap-2 px-5 py-2.5 text-sm font-bold"
            >
              <Play className="h-5 w-5 fill-white" aria-hidden /> پخش از اول
            </button>
          )}
          {!isLiked && (
            <>
              <button
                type="button"
                onClick={() => setAdding((v) => !v)}
                aria-expanded={adding}
                className="flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold ring-1 ring-foreground/20 transition hover:ring-primary/60 hover:text-primary"
              >
                <Plus className="h-5 w-5" aria-hidden /> افزودن آکورد
              </button>
              <button
                type="button"
                onClick={() => { setName(p.folder!.name); setRenaming(true); }}
                className="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-foreground/20 transition hover:text-primary"
                aria-label="تغییر اسم پوشه"
              >
                <Pencil className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  p.onDeleteFolder(p.folder!.id);
                  p.setOpenFolderId(null);
                  p.showToast(`پوشه‌ی «${p.folder!.name}» حذف شد`);
                }}
                className="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-foreground/20 transition hover:text-primary"
                aria-label="حذف پوشه"
              >
                <Trash2 className="h-5 w-5" />
              </button>
            </>
          )}
        </div>
      </div>

      <div className="mt-6">
        {songs.length ? (
          songs.map((song) => (
            <LibSongRow
              key={song.slug}
              song={song}
              liked={p.likes.includes(song.slug)}
              onLike={() => p.onToggleLike(song.slug)}
              onOpen={() => p.onOpenSong(song.slug)}
              folders={p.folders}
              onToggleInFolder={(fid) => {
                p.onToggleSongInFolder(fid, song.slug);
                p.showToast("پوشه به‌روز شد");
              }}
              onRemove={
                isLiked
                  ? undefined
                  : () => {
                      p.onToggleSongInFolder(p.folder!.id, song.slug);
                      p.showToast(`«${song.title}» از پوشه حذف شد`);
                    }
              }
            />
          ))
        ) : (
          <p className="py-14 text-center leading-8 text-muted-foreground">
            {isLiked
              ? "اینجا هنوز خالیه؛ روی قلب یه آکورد بزن تا بیاد اینجا."
              : "این پوشه خالیه؛ با «افزودن آکورد» آهنگ‌هایی که دوست داری رو بچین توش."}
          </p>
        )}
      </div>

      {!isLiked && adding && (
        <div className="mt-8 rounded-2xl bg-foreground/[0.04] p-4 ring-1 ring-foreground/10">
          <h2 className="text-lg font-black">افزودن به این پوشه</h2>
          <label className="mt-3 flex items-center gap-2 rounded-full bg-foreground/[0.07] px-4 py-2.5 ring-1 ring-foreground/10 focus-within:ring-primary">
            <Search className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
            <input
              autoFocus
              value={addQuery}
              onChange={(e) => setAddQuery(e.target.value)}
              placeholder="آهنگ یا خواننده…"
              aria-label="جستجوی آکورد برای افزودن"
              className="gk-search-input w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </label>
          <div className="mt-3 max-h-96 overflow-y-auto gk-scroll">
            {p.songs.filter((s) => matchSong(s, addQuery)).map((song) => {
              const inside = p.folder!.songs.includes(song.slug);
              return (
                <div key={song.slug} className="flex items-center gap-3 rounded-lg p-2 transition hover:bg-foreground/[0.07]">
                  <img src={songPoster(song)} alt="" loading="lazy" className="h-11 w-11 shrink-0 rounded object-cover" />
                  <span className="min-w-0 flex-1">
                    <span className={(enMode?"font-magazine ":"")+"block truncate font-bold"}>{enMode?homeEn(song).title:song.title}</span>
                    <span className={(enMode?"font-magazine-artist text-[10px] font-bold ":"text-sm ")+"block truncate text-muted-foreground"}>{enMode?homeEn(song).artist:song.artist}</span>
                  </span>
                  <button
                    type="button"
                    aria-pressed={inside}
                    onClick={() => {
                      p.onToggleSongInFolder(p.folder!.id, song.slug);
                      p.showToast(inside ? `«${song.title}» از پوشه حذف شد` : `«${song.title}» به پوشه اضافه شد`);
                    }}
                    className={cn(
                      "flex shrink-0 items-center gap-1 rounded-full px-4 py-1.5 text-sm font-bold transition",
                      inside
                        ? "bg-primary text-white"
                        : "ring-1 ring-foreground/25 hover:ring-primary/60 hover:text-primary"
                    )}
                  >
                    {inside ? <><Check className="h-4 w-4" aria-hidden /> تو پوشه‌ست</> : <><Plus className="h-4 w-4" aria-hidden /> افزودن</>}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}
      <Toast msg={p.toast} />
    </section>
  );
}

/* ── rows & small pieces ────────────────────────────────────────────── */

function SongList(
  p: LibraryViewProps & { list: SongEntry[]; empty: string; showToast: (m: string) => void }
) {
  if (!p.list.length)
    return <p className="py-14 text-center text-muted-foreground">{p.empty}</p>;
  return (
    <div className="mt-4">
      {p.list.map((song) => (
        <LibSongRow
          key={song.slug}
          song={song}
          liked={p.likes.includes(song.slug)}
          onLike={() => p.onToggleLike(song.slug)}
          onOpen={() => p.onOpenSong(song.slug)}
          folders={p.folders}
          onToggleInFolder={(fid) => {
            const folder = p.folders.find((f) => f.id === fid);
            const inside = folder?.songs.includes(song.slug);
            p.onToggleSongInFolder(fid, song.slug);
            p.showToast(
              inside
                ? `«${song.title}» از «${folder?.name}» حذف شد`
                : `«${song.title}» به «${folder?.name}» اضافه شد`
            );
          }}
        />
      ))}
    </div>
  );
}

function LibSongRow({
  song,
  liked,
  onLike,
  onOpen,
  folders,
  onToggleInFolder,
  onRemove,
}: {
  song: SongEntry;
  liked: boolean;
  onLike: () => void;
  onOpen: () => void;
  folders: GkFolder[];
  onToggleInFolder: (folderId: string) => void;
  onRemove?: () => void;
}) {
  const enMode = useEnNames(); const en = enMode ? homeEn(song) : null;
  const [menu, setMenu] = useState(false);
  return (
    <div className="group relative flex items-center gap-3 rounded-lg p-2 transition hover:bg-foreground/[0.07]">
      <button onClick={onOpen} aria-label={`باز کردن آکورد ${song.title}`} className="relative shrink-0">
        <img src={songPoster(song)} alt="" loading="lazy" className="h-12 w-12 rounded object-cover" />
        <span className="absolute inset-0 hidden items-center justify-center bg-black/50 group-hover:flex">
          <Play className="h-5 w-5 fill-white text-white" aria-hidden />
        </span>
      </button>
      <button onClick={onOpen} className="min-w-0 flex-1 text-start">
        <span className={(enMode?"font-magazine ":"")+"block truncate font-bold"}>{enMode?homeEn(song).title:song.title}</span>
        <span className={(enMode?"font-magazine-artist text-[10px] font-bold ":"text-sm ")+"block truncate text-muted-foreground"}>{enMode?homeEn(song).artist:song.artist}</span>
      </button>
      <span className="chord-latin hidden rounded bg-foreground/10 px-2 py-0.5 text-xs font-black text-primary sm:block">
        {song.key}
      </span>
      <button
        onClick={onLike}
        aria-label={liked ? `حذف ${song.title} از پسندیده‌ها` : `پسندیدن ${song.title}`}
        aria-pressed={liked}
        className="flex h-11 w-11 items-center justify-center"
      >
        <Heart className={cn("h-5 w-5", liked ? "fill-primary text-primary" : "text-muted-foreground opacity-0 group-hover:opacity-100")} />
      </button>
      {onRemove && (
        <button
          onClick={onRemove}
          aria-label={`حذف ${song.title} از این پوشه`}
          className="flex h-11 w-11 items-center justify-center text-muted-foreground transition hover:text-primary"
        >
          <X className="h-5 w-5" />
        </button>
      )}
      <button
        onClick={() => setMenu((v) => !v)}
        aria-label={`افزودن ${song.title} به پوشه`}
        aria-expanded={menu}
        className="flex h-11 w-11 items-center justify-center text-muted-foreground transition hover:text-foreground"
      >
        <MoreHorizontal className="h-5 w-5" />
      </button>
      {menu && (
        <>
          <button aria-hidden tabIndex={-1} className="fixed inset-0 z-10 cursor-default" onClick={() => setMenu(false)} />
          <div
            role="menu"
            aria-label="افزودن به پوشه"
            className="absolute end-2 top-14 z-20 w-60 rounded-xl bg-[var(--gk-surface)] p-1.5 shadow-2xl ring-1 ring-foreground/15"
          >
            <p className="px-3 py-2 text-xs font-bold text-muted-foreground">افزودن به پوشه</p>
            {folders.length === 0 && (
              <p className="px-3 pb-2 text-sm leading-6 text-muted-foreground">
                هنوز پوشه‌ای نداری؛ اول از بالای کتابخانه یه پوشه بساز.
              </p>
            )}
            {folders.map((f) => {
              const inside = f.songs.includes(song.slug);
              return (
                <button
                  key={f.id}
                  role="menuitemcheckbox"
                  aria-checked={inside}
                  onClick={() => { onToggleInFolder(f.id); setMenu(false); }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-start text-sm font-bold transition hover:bg-foreground/[0.08]"
                >
                  <ListMusic className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
                  <span className="min-w-0 flex-1 truncate">{f.name}</span>
                  {inside && <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden />}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

function FolderRow({
  folder,
  onOpen,
  onRename,
  onDelete,
}: {
  folder: GkFolder;
  onOpen: () => void;
  onRename: (name: string) => void;
  onDelete: () => void;
}) {
  const [menu, setMenu] = useState(false);
  const [renaming, setRenaming] = useState(false);
  const [name, setName] = useState(folder.name);
  return (
    <div className="group relative flex items-center gap-3 rounded-lg p-2 transition hover:bg-foreground/[0.07]">
      <button onClick={onOpen} className="flex min-w-0 flex-1 items-center gap-3 text-start" aria-label={`باز کردن پوشه‌ی ${folder.name}`}>
        <FolderCover folder={folder} className="h-14 w-14 rounded-md" />
        <span className="min-w-0">
          <span className="block truncate font-bold">{folder.name}</span>
          <span className="block text-sm text-muted-foreground">پلی‌لیست · {folder.songs.length} آکورد</span>
        </span>
      </button>
      <button
        onClick={() => setMenu((v) => !v)}
        aria-label={`گزینه‌های پوشه‌ی ${folder.name}`}
        aria-expanded={menu}
        className="flex h-11 w-11 items-center justify-center text-muted-foreground transition hover:text-foreground"
      >
        <MoreHorizontal className="h-5 w-5" />
      </button>
      {menu && (
        <>
          <button aria-hidden tabIndex={-1} className="fixed inset-0 z-10 cursor-default" onClick={() => setMenu(false)} />
          <div role="menu" className="absolute end-2 top-14 z-20 w-52 rounded-xl bg-[var(--gk-surface)] p-1.5 shadow-2xl ring-1 ring-foreground/15">
            <button
              role="menuitem"
              onClick={() => { setMenu(false); setName(folder.name); setRenaming(true); }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-start text-sm font-bold transition hover:bg-foreground/[0.08]"
            >
              <Pencil className="h-4 w-4" aria-hidden /> تغییر اسم
            </button>
            <button
              role="menuitem"
              onClick={() => { setMenu(false); onDelete(); }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-start text-sm font-bold text-primary transition hover:bg-foreground/[0.08]"
            >
              <Trash2 className="h-4 w-4" aria-hidden /> حذف پوشه
            </button>
          </div>
        </>
      )}
      {renaming && (
        <NameDialog
          title="تغییر اسم پوشه"
          label="اسم پوشه"
          placeholder="اسم پوشه"
          submit="ذخیره"
          initial={name}
          onClose={() => setRenaming(false)}
          onSubmit={(n) => { onRename(n); setRenaming(false); }}
        />
      )}
    </div>
  );
}

/* ── dialogs ────────────────────────────────────────────────────────── */

function DialogShell({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.stopPropagation(); onClose(); }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/60 p-4 backdrop-blur-sm sm:items-center" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="w-full max-w-md rounded-2xl bg-[var(--gk-surface)] p-6 shadow-2xl ring-1 ring-foreground/15"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black">{title}</h2>
          <button type="button" onClick={onClose} aria-label="بستن" className="flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-foreground/[0.08]">
            <X className="h-5 w-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function NameDialog({
  title,
  label,
  placeholder,
  submit,
  initial = "",
  onClose,
  onSubmit,
}: {
  title: string;
  label: string;
  placeholder: string;
  submit: string;
  initial?: string;
  onClose: () => void;
  onSubmit: (name: string) => void;
}) {
  const [name, setName] = useState(initial);
  return (
    <DialogShell title={title} onClose={onClose}>
      <form
        className="mt-4"
        onSubmit={(e) => {
          e.preventDefault();
          const n = name.trim();
          if (n) onSubmit(n);
        }}
      >
        <label className="block text-sm font-bold text-muted-foreground" htmlFor="gk-folder-name">{label}</label>
        <input
          id="gk-folder-name"
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={placeholder}
          maxLength={60}
          className="mt-2 w-full rounded-xl bg-foreground/[0.08] px-4 py-3 text-lg font-bold outline-none ring-1 ring-foreground/15 focus:ring-primary"
        />
        <button type="submit" disabled={!name.trim()} className="gk-btn gk-btn-red mt-5 w-full py-3 font-bold disabled:opacity-40">
          {submit}
        </button>
      </form>
    </DialogShell>
  );
}

function AddArtistDialog({
  artists,
  followed,
  counts,
  onClose,
  onAdd,
}: {
  artists: string[];
  followed: string[];
  counts: Map<string, number>;
  onClose: () => void;
  onAdd: (name: string) => void;
}) {
  const [name, setName] = useState("");
  const q = name.trim();
  const suggestions = artists
    .filter((a) => !followed.includes(a) && (!q || normQ(a).includes(normQ(q))))
    .sort((a, b) => a.localeCompare(b, "fa"));
  const exact = artists.find((a) => normQ(a) === normQ(q));
  return (
    <DialogShell title="افزودن خواننده" onClose={onClose}>
      <p className="mt-2 text-sm leading-7 text-muted-foreground">
        اسم خواننده رو بنویس تا به کتابخانه‌ت اضافه بشه.
      </p>
      <form
        className="mt-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (!q) return;
          if (followed.some((f) => normQ(f) === normQ(q))) { onClose(); return; }
          onAdd(exact ?? q);
        }}
      >
        <input
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="مثلا: شادمهر عقیلی"
          aria-label="اسم خواننده"
          maxLength={60}
          className="min-w-0 flex-1 rounded-xl bg-foreground/[0.08] px-4 py-3 font-bold outline-none ring-1 ring-foreground/15 focus:ring-primary"
        />
        <button type="submit" disabled={!q} className="gk-btn gk-btn-red shrink-0 px-5 font-bold disabled:opacity-40">
          افزودن
        </button>
      </form>
      <div className="mt-4 max-h-72 overflow-y-auto gk-scroll">
        {suggestions.map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => onAdd(a)}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-start transition hover:bg-foreground/[0.08]"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground/10 font-fantasy text-xl text-primary">
              {a.slice(0, 1)}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-bold">{a}</span>
              <span className="block text-xs text-muted-foreground">خواننده · {counts.get(a) ?? 0} آکورد</span>
            </span>
            <Plus className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
          </button>
        ))}
        {suggestions.length === 0 && (
          <p className="py-3 text-sm leading-7 text-muted-foreground">
            {q
              ? "از این خواننده هنوز آکوردی نداریم، ولی با «افزودن» میاد تو کتابخانه‌ت."
              : "همه‌ی خواننده‌ها رو دنبال می‌کنی."}
          </p>
        )}
      </div>
    </DialogShell>
  );
}

function Toast({ msg }: { msg: string }) {
  if (!msg) return null;
  return (
    <div
      role="status"
      className="fixed bottom-24 start-1/2 z-[80] -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-2xl shadow-primary/40 lg:bottom-8"
    >
      {msg}
    </div>
  );
}
