"use client";

/* ── کتابخانه‌ی تو — Spotify-like library ─────────────────────────────
   Pinned liked-songs playlist, user folders/playlists (create, rename,
   delete, add/remove chord songs), followed artists (add by name),
   recent. Everything persists in localStorage via the parent. */

import { useEffect, useMemo, useRef, useState } from "react";
import { artistsOfSong, primaryArtist } from "@/lib/artist-credits";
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
import { getSongMeta as getSong, type SongMeta } from "@/lib/songs-meta";
import { artistProfile, songPoster } from "@/lib/artists";
import type { GkFolder } from "@/lib/library";
import { cn } from "@/lib/utils";
import { FolderCover } from "./folder-cover";
import { homeEn, homeArtistEn } from "@/lib/home-en";
import { useEnNames } from "@/lib/name-mode";
import { tx } from "@/lib/ui-text";
import { EmptyState } from "./state-view";
import { songUrl, artistUrl } from "@/lib/nav";

const normQ = (v: string) =>
  v.toLowerCase().replace(/[يى]/g, "ی").replace(/ك/g, "ک").replace(/آ/g, "ا")
    .replace(/[\u200c\s'-]+/g, "");
const matchSong = (x: SongMeta, q: string) => {
  const tokens = q.split(/\s+/).map(normQ).filter(Boolean);
  if (!tokens.length) return true;
  const en = homeEn(x);
  const hay = [x.title, x.artist, ...artistsOfSong(x), en.title, en.artist].map(normQ).join(" ");
  return tokens.every((n) => hay.includes(n) || normQ(x.key) === n);
};

export interface LibraryViewProps {
  songs: SongMeta[];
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
const FILTER_EN: Record<string, string> = { "همه": "All", "پلی‌لیست‌ها": "Playlists", "خواننده‌ها": "Singers", "پسندیده‌ها": "Liked", "اخیرا دیده‌شده": "Recently viewed" };

export function LibraryView(p: LibraryViewProps) {
  const enMode = useEnNames();
  const [query, setQuery] = useState("");
  const [allShown, setAllShown] = useState(0);
  const [dialog, setDialog] = useState<null | "folder" | "artist">(null);
  const [toast, setToast] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2600);
  };

  const artistGroups = useMemo(() => {
    const map = new Map<string, SongMeta[]>();
    for (const s of p.songs) {
      for (const name of artistsOfSong(s)) {
        const arr = map.get(name);
        if (arr) arr.push(s);
        else map.set(name, [s]);
      }
    }
    return map;
  }, [p.songs]);

  const openFolder = p.folders.find((f) => f.id === p.openFolderId) ?? null;
  const likedSongs = p.likes.map(getSong).filter(Boolean) as SongMeta[];
  const recentSongs = p.recent.map(getSong).filter(Boolean) as SongMeta[];
  const q = query.trim();
  const matchName = (name: string) => !q || normQ(name).includes(normQ(q));

  if (openFolder || p.filter === "پسندیده‌ها-detail") {
    return (
      <FolderDetail
        key={openFolder?.id ?? "liked"}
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
  const artistsShown = p.followedArtists.filter((n) => matchName(n) || (enMode && matchName(homeArtistEn(n))));
  const songsShown = p.songs.filter((s) => matchSong(s, q));

  return (
    <section dir={enMode ? "ltr" : "rtl"} className="gk-view mx-auto w-full max-w-6xl px-4 py-6 sm:py-8" aria-labelledby="library-h">
      {/* header */}
      <div className="flex flex-wrap items-center gap-4 sm:items-end sm:gap-5">
        <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[oklch(0.35_0.15_320)] shadow-2xl shadow-primary/30 sm:h-28 sm:w-28">
          <Library className="h-10 w-10 text-white sm:h-12 sm:w-12" aria-hidden />
        </span>
        <div className="min-w-0 flex-1 basis-44">
          <p className="whitespace-nowrap text-xs font-bold">{tx(enMode, "کتابخانه‌ی تو", "Your Library")}</p>
          <h1 id="library-h" className="whitespace-nowrap font-fantasy text-[32px] leading-tight sm:text-5xl sm:leading-[1.4]">{tx(enMode, "آکوردهای من", "My Chords")}</h1>
          <p className="mt-1 whitespace-nowrap text-[13px] text-muted-foreground sm:text-sm">
            {enMode ? `${p.folders.length} folders · ${p.followedArtists.length} singers · ${likedSongs.length} liked` : `${p.folders.length} پوشه · ${p.followedArtists.length} خواننده · ${likedSongs.length} پسندیده`}
          </p>
        </div>
        <div className="flex w-full gap-2 sm:w-auto sm:flex-wrap">
          <button
            type="button"
            onClick={() => setDialog("folder")}
            className="gk-btn gk-nav-glass flex flex-1 items-center justify-center gap-2 whitespace-nowrap px-3 py-2.5 text-sm font-bold sm:flex-none sm:px-5"
          >
            <FolderPlus className="h-5 w-5" aria-hidden /> {tx(enMode, "پوشه‌ی جدید", "New Folder")}
          </button>
          <button
            type="button"
            onClick={() => setDialog("artist")}
            className="gk-btn gk-nav-glass flex flex-1 items-center justify-center gap-2 whitespace-nowrap px-3 py-2.5 text-sm font-bold hover:text-primary sm:flex-none sm:px-5"
          >
            <UserPlus className="h-5 w-5" aria-hidden /> {tx(enMode, "افزودن خواننده", "Add Singer")}
          </button>
        </div>
      </div>

      {/* filter chips + search */}
      <div className="mt-7 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={p.filter === f}
            onClick={() => p.setFilter(f)}
            className={cn("gk-chip shrink-0", p.filter === f && "gk-chip-on")}
          >
            {tx(enMode, f, FILTER_EN[f] ?? f)}
          </button>
        ))}
        </div>
        <label className="flex w-full basis-full items-center sm:ms-auto sm:min-w-52 sm:flex-1 sm:basis-auto gap-2 rounded-full bg-foreground/[0.07] px-4 py-2 ring-1 ring-foreground/10 focus-within:ring-primary sm:max-w-xs">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tx(enMode, "جستجو در کتابخانه…", "Search your library…")}
            aria-label={tx(enMode, "جستجو در کتابخانه", "Search your library")}
            className="gk-search-input w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          {query && (
            <button type="button" aria-label={tx(enMode, "پاک کردن جستجو", "Clear search")} onClick={() => setQuery("")}>
              <X className="h-4 w-4" />
            </button>
          )}
        </label>
      </div>

      {/* liked / recent shortcut lists */}
      {p.filter === "پسندیده‌ها" && (
        <SongList
          list={likedSongs.filter((s) => matchSong(s, q))}
          empty={tx(enMode, "اینجا هنوز خالیه؛ روی قلب یه آکورد بزن تا بیاد اینجا.", "Nothing here yet — tap the heart on a chord and it will show up here.")}
          {...p}
          showToast={showToast}
        />
      )}
      {p.filter === "اخیرا دیده‌شده" && (
        <SongList
          list={recentSongs.filter((s) => matchSong(s, q))}
          empty={tx(enMode, "هنوز آکوردی ندیدی؛ از صفحه‌ی آکوردها یکی رو باز کن.", "You have not viewed any chords yet — open one from the chords page.")}
          {...p}
          showToast={showToast}
        />
      )}

      {/* playlists */}
      {showPlaylists && (
        <div className="mt-6">
          {p.filter === "همه" && <h2 className="mb-2 text-xl font-black">{tx(enMode, "پلی‌لیست‌ها", "Playlists")}</h2>}
          <button
            type="button"
            onClick={() => p.setFilter("پسندیده‌ها-detail")}
            className="flex w-full items-center gap-3 rounded-lg p-2 text-start transition hover:bg-foreground/[0.07]"
          >
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-primary to-[oklch(0.35_0.15_320)]">
              <Heart className="h-7 w-7 fill-white text-white" aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-bold">{tx(enMode, "پسندیده‌ها", "Liked")}</span>
              <span className="block text-sm text-muted-foreground">{enMode ? `Playlist · ${likedSongs.length} chords` : `پلی‌لیست · ${likedSongs.length} آکورد`}</span>
            </span>
          </button>
          {foldersShown.map((f) => (
            <FolderRow
              key={f.id}
              folder={f}
              onOpen={() => p.setOpenFolderId(f.id)}
              onRename={(name) => { p.onRenameFolder(f.id, name); showToast(tx(enMode, "اسم پوشه عوض شد", "Folder renamed")); }}
              onDelete={() => { p.onDeleteFolder(f.id); showToast(enMode ? `Folder "${f.name}" deleted` : `پوشه‌ی «${f.name}» حذف شد`); }}
            />
          ))}
          {p.folders.length === 0 && (
            <EmptyState compact icon={FolderPlus} title={tx(enMode, "هنوز پوشه‌ای نداری", "No folders yet")} body={tx(enMode, "یه پلی‌لیست بساز و آکوردهایی که دوست داری رو توش بچین.", "Make a playlist and arrange the chords you like in it.")} action={{ label: tx(enMode, "پوشه‌ی جدید", "New Folder"), onClick: () => setDialog("folder") }} />
          )}
        </div>
      )}

      {/* followed artists */}
      {showArtists && (
        <div className="mt-8">
          {p.filter === "همه" && <h2 className="mb-2 text-xl font-black">{tx(enMode, "خواننده‌های تو", "Your Singers")}</h2>}
          {artistsShown.map((name) => {
            const songs = artistGroups.get(name) ?? [];
            return (
              <div key={name} className="group flex items-center gap-3 rounded-lg p-2 transition hover:bg-foreground/[0.07]">
                <button
                  type="button"
                  disabled={songs.length === 0}
                  onClick={() => p.onOpenArtist(name)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-start disabled:cursor-default"
                  aria-label={songs.length ? (enMode ? `${homeArtistEn(name)} page` : `صفحه‌ی ${name}`) : (enMode ? homeArtistEn(name) : name)}
                >
                  {songs[0] ? (
                    <img src={artistProfile(name)?.avatar ?? songPoster(songs[0])} alt="" loading="lazy" decoding="async" className="h-14 w-14 shrink-0 rounded-full object-cover" />
                  ) : (
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-foreground/10 font-fantasy text-2xl text-primary">
                      {enMode ? homeArtistEn(name).slice(0, 1) : name.slice(0, 1)}
                    </span>
                  )}
                  <span className="min-w-0">
                    <span className={(enMode?"font-magazine ":"")+"block truncate font-bold"}>{enMode?homeArtistEn(name):name}</span>
                    <span className="block text-sm text-muted-foreground">
                      {enMode ? `Singer · ${songs.length ? `${songs.length} chords` : "no chords yet"}` : `خواننده · ${songs.length ? `${songs.length} آکورد` : "هنوز آکوردی ازش نداریم"}`}
                    </span>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => { p.onToggleArtist(name); showToast(enMode ? `${homeArtistEn(name)} removed from your library` : `${name} از کتابخانه حذف شد`); }}
                  className="shrink-0 rounded-full px-4 py-1.5 text-sm font-bold ring-1 ring-foreground/25 transition hover:ring-primary/60 hover:text-primary"
                >
                  {tx(enMode, "دنبال می‌کنی", "Following")}
                </button>
              </div>
            );
          })}
          {p.followedArtists.length === 0 && (
            <EmptyState compact icon={UserPlus} title={tx(enMode, "هنوز خواننده‌ای اضافه نکردی", "No singers added yet")} body={tx(enMode, "خواننده‌ی موردعلاقه‌ت رو اضافه کن تا اینجا بیاد.", "Add a singer you like and they will show up here.")} action={{ label: tx(enMode, "افزودن خواننده", "Add Singer"), onClick: () => setDialog("artist") }} />
          )}
        </div>
      )}

      {/* all songs, add-to-folder from here */}
      {showSongs && (
        <div className="mt-8">
          <div className="mb-2 flex items-center justify-between gap-3">
            <h2 className="text-xl font-black">{tx(enMode, "همه‌ی آکوردها", "All Chords")}</h2>
            <button type="button" aria-expanded={allShown>0||!!q} onClick={() => setAllShown((n) => n>0?0:24)} className="shrink-0 text-sm font-bold text-muted-foreground transition hover:text-primary hover:underline">
              {allShown>0?tx(enMode,"بستن فهرست","Close list"):tx(enMode,`نمایش همه‌ی ${p.songs.length} آکورد`,`Show all ${p.songs.length} chords`)}
            </button>
          </div>
          {(allShown>0||!!q)&&<SongList list={songsShown.slice(0, q?Math.max(allShown,24):allShown)} empty={tx(enMode, "چیزی پیدا نشد.", "Nothing found.")} {...p} showToast={showToast} />}
          {songsShown.length > allShown && (
            <div className="mt-6 text-center">
              <button type="button" onClick={() => setAllShown((n) => n + 48)} className="gk-btn gk-btn-red px-6 py-2.5 text-sm font-bold">
                {tx(enMode, `نمایش بیشتر (${songsShown.length - allShown} تای دیگه)`, `Show more (${songsShown.length - allShown} more)`)}
              </button>
            </div>
          )}
        </div>
      )}

      {dialog === "folder" && (
        <NameDialog
          title={tx(enMode, "پوشه‌ی جدید", "New Folder")}
          label={tx(enMode, "اسم پوشه", "Folder name")}
          placeholder={tx(enMode, "مثلا: تمرین‌های من", "e.g. My practice")}
          submit={tx(enMode, "ساختن پوشه", "Create folder")}
          onClose={() => setDialog(null)}
          onSubmit={(name) => {
            const f = p.onCreateFolder(name);
            setDialog(null);
            p.setOpenFolderId(f.id);
            showToast(enMode ? `Folder "${name}" created` : `پوشه‌ی «${name}» ساخته شد`);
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
            showToast(enMode ? `${homeArtistEn(name)} added to your library` : `${name} به کتابخانه اضافه شد`);
          }}
        />
      )}
      <Toast msg={toast} />
    </section>
  );
}

/* ── folder / liked detail ──────────────────────────────────────────── */

function FolderDetail(
  p: LibraryViewProps & { folder: GkFolder | null; likedSongs: SongMeta[]; showToast: (m: string) => void; toast: string }
) {
  const enMode = useEnNames();
  const [adding, setAdding] = useState(false);
  const [addQuery, setAddQuery] = useState("");
  const [renaming, setRenaming] = useState(false);
  const [name, setName] = useState(p.folder?.name ?? "");
  const isLiked = !p.folder;
  const songs = isLiked
    ? p.likedSongs
    : (p.folder!.songs.map(getSong).filter(Boolean) as SongMeta[]);
  const back = () => {
    p.setOpenFolderId(null);
    if (isLiked) p.setFilter("همه");
  };

  return (
    <section dir={enMode ? "ltr" : "rtl"} className="gk-view mx-auto w-full max-w-6xl px-4 py-6 sm:py-8" aria-labelledby="folder-h">
      <button type="button" onClick={back} className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-primary">
        <ArrowRight className="h-4 w-4" aria-hidden /> {tx(enMode, "بازگشت به کتابخانه", "Back to library")}
      </button>
      <div className="mt-6 flex flex-wrap items-center gap-4 sm:items-end sm:gap-5">
        {isLiked ? (
          <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-[oklch(0.35_0.15_320)] shadow-2xl shadow-primary/30 sm:h-28 sm:w-28">
            <Heart className="h-14 w-14 fill-white text-white" aria-hidden />
          </span>
        ) : (
          <FolderCover folder={p.folder!} className="h-20 w-20 rounded-xl sm:h-28 sm:w-28" iconClassName="h-10 w-10 sm:h-12 sm:w-12" />
        )}
        <div className="min-w-0 flex-1 basis-44">
          <p className="whitespace-nowrap text-xs font-bold">{tx(enMode, "پلی‌لیست", "Playlist")}</p>
          {renaming && p.folder ? (
            <form
              className="mt-1 flex items-center gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                const n = name.trim();
                if (n) { p.onRenameFolder(p.folder!.id, n); p.showToast(tx(enMode, "اسم پوشه عوض شد", "Folder renamed")); }
                setRenaming(false);
              }}
            >
              <input
                autoFocus
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-label={tx(enMode, "اسم جدید پوشه", "New folder name")}
                className="w-full max-w-sm rounded-lg bg-foreground/[0.08] px-4 py-2 text-2xl font-black outline-none ring-1 ring-primary"
              />
              <button type="submit" className="gk-btn gk-btn-red px-4 py-2 text-sm font-bold">{tx(enMode, "ذخیره", "Save")}</button>
              <button type="button" onClick={() => setRenaming(false)} className="px-2 text-sm text-muted-foreground">{tx(enMode, "لغو", "Cancel")}</button>
            </form>
          ) : (
            <h1 id="folder-h" className="break-words font-fantasy text-[32px] leading-tight sm:text-5xl sm:leading-[1.4]">
              {isLiked ? tx(enMode, "پسندیده‌ها", "Liked") : p.folder!.name}
            </h1>
          )}
          <p className="text-sm text-muted-foreground">{enMode ? `${songs.length} chords` : `${songs.length} آکورد`}</p>
        </div>
        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          {songs[0] && (
            <button
              type="button"
              onClick={() => p.onOpenSong(songs[0].slug)}
              className="gk-btn gk-btn-red flex items-center gap-2 px-5 py-2.5 text-sm font-bold"
            >
              <Play className="h-5 w-5 fill-current" aria-hidden /> {tx(enMode, "پخش از اول", "Play from start")}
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
                <Plus className="h-5 w-5" aria-hidden /> {tx(enMode, "افزودن آکورد", "Add chord")}
              </button>
              <button
                type="button"
                onClick={() => { setName(p.folder!.name); setRenaming(true); }}
                className="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-foreground/20 transition hover:text-primary"
                aria-label={tx(enMode, "تغییر اسم پوشه", "Rename folder")}
              >
                <Pencil className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  p.onDeleteFolder(p.folder!.id);
                  p.setOpenFolderId(null);
                  p.showToast(enMode ? `Folder "${p.folder!.name}" deleted` : `پوشه‌ی «${p.folder!.name}» حذف شد`);
                }}
                className="flex h-11 w-11 items-center justify-center rounded-full ring-1 ring-foreground/20 transition hover:text-primary"
                aria-label={tx(enMode, "حذف پوشه", "Delete folder")}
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
              onOpenArtist={p.onOpenArtist}
              folders={p.folders}
              onToggleInFolder={(fid) => {
                p.onToggleSongInFolder(fid, song.slug);
                p.showToast(tx(enMode, "پوشه به‌روز شد", "Folder updated"));
              }}
              onRemove={
                isLiked
                  ? undefined
                  : () => {
                      p.onToggleSongInFolder(p.folder!.id, song.slug);
                      p.showToast(enMode ? `"${homeEn(song).title}" removed from folder` : `«${song.title}» از پوشه حذف شد`);
                    }
              }
            />
          ))
        ) : (
          <EmptyState icon={isLiked ? Heart : ListMusic}
            title={isLiked ? tx(enMode, "اینجا هنوز خالیه", "Nothing here yet") : tx(enMode, "این پوشه خالیه", "This folder is empty")}
            body={isLiked
              ? tx(enMode, "روی قلب یه آکورد بزن تا بیاد اینجا.", "Tap the heart on a chord and it will show up here.")
              : tx(enMode, "با «افزودن آکورد» آهنگ‌هایی که دوست داری رو بچین توش.", "Use “Add chord” to arrange the songs you like in it.")}
            action={{ label: tx(enMode, "همه‌ی آکوردها", "All chords"), href: "/chords/" }} />
        )}
      </div>

      {!isLiked && adding && (
        <div className="mt-8 rounded-2xl bg-foreground/[0.04] p-4">
          <h2 className="text-lg font-black">{tx(enMode, "افزودن به این پوشه", "Add to this folder")}</h2>
          <label className="mt-3 flex items-center gap-2 rounded-full bg-foreground/[0.07] px-4 py-2.5 ring-1 ring-foreground/10 focus-within:ring-primary">
            <Search className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
            <input
              autoFocus
              value={addQuery}
              onChange={(e) => setAddQuery(e.target.value)}
              placeholder={tx(enMode, "آهنگ یا خواننده…", "Song or singer…")}
              aria-label={tx(enMode, "جستجوی آکورد برای افزودن", "Search chords to add")}
              className="gk-search-input w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </label>
          <div className="mt-3 max-h-96 overflow-y-auto gk-scroll">
            {p.songs.filter((s) => matchSong(s, addQuery)).slice(0, 30).map((song) => {
              const inside = p.folder!.songs.includes(song.slug);
              return (
                <div key={song.slug} className="flex items-center gap-3 rounded-lg p-2 transition hover:bg-foreground/[0.07]">
                  <button type="button" onClick={() => p.onOpenSong(song.slug)} aria-label={enMode ? `Open ${homeEn(song).title}` : `باز کردن ${song.title}`} className="shrink-0"><img src={songPoster(song)} alt="" loading="lazy" decoding="async" className="h-11 w-11 rounded object-cover" /></button>
                  <span className="min-w-0 flex-1">
                    <button type="button" onClick={() => p.onOpenArtist(primaryArtist(song.artist))} className={(enMode?"font-magazine-artist text-[10px] font-bold ":"text-sm ")+"block max-w-full truncate text-start text-muted-foreground transition hover:text-primary hover:underline"}>{enMode?homeEn(song).artist:song.artist}</button>
                    <button type="button" onClick={() => p.onOpenSong(song.slug)} className={(enMode?"font-magazine ":"")+"block max-w-full truncate text-start font-bold transition hover:text-primary"}>{enMode?homeEn(song).title:song.title}</button>
                  </span>
                  <button
                    type="button"
                    aria-pressed={inside}
                    onClick={() => {
                      p.onToggleSongInFolder(p.folder!.id, song.slug);
                      p.showToast(enMode ? (inside ? `"${homeEn(song).title}" removed from folder` : `"${homeEn(song).title}" added to folder`) : (inside ? `«${song.title}» از پوشه حذف شد` : `«${song.title}» به پوشه اضافه شد`));
                    }}
                    className={cn(
                      "flex shrink-0 items-center gap-1 rounded-full px-4 py-1.5 text-sm font-bold transition",
                      inside
                        ? "gk-glass-on"
                        : "ring-1 ring-foreground/25 hover:ring-primary/60 hover:text-primary"
                    )}
                  >
                    {inside ? <><Check className="h-4 w-4" aria-hidden /> {tx(enMode, "تو پوشه‌ست", "In folder")}</> : <><Plus className="h-4 w-4" aria-hidden /> {tx(enMode, "افزودن", "Add")}</>}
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
  p: LibraryViewProps & { list: SongMeta[]; empty: string; showToast: (m: string) => void }
) {
  const enMode = useEnNames();
  if (!p.list.length)
    return <EmptyState icon={ListMusic} title={p.empty} action={{ label: tx(enMode, "همه‌ی آکوردها", "All chords"), href: "/chords/" }} />;
  return (
    <div className="mt-4">
      {p.list.map((song) => (
        <LibSongRow
          key={song.slug}
          song={song}
          liked={p.likes.includes(song.slug)}
          onLike={() => p.onToggleLike(song.slug)}
          onOpen={() => p.onOpenSong(song.slug)}
          onOpenArtist={p.onOpenArtist}
          folders={p.folders}
          onToggleInFolder={(fid) => {
            const folder = p.folders.find((f) => f.id === fid);
            const inside = folder?.songs.includes(song.slug);
            p.onToggleSongInFolder(fid, song.slug);
            p.showToast(
              enMode
                ? inside
                  ? `"${homeEn(song).title}" removed from "${folder?.name}"`
                  : `"${homeEn(song).title}" added to "${folder?.name}"`
                : inside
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
  onOpenArtist,
  folders,
  onToggleInFolder,
  onRemove,
}: {
  song: SongMeta;
  liked: boolean;
  onLike: () => void;
  onOpen: () => void;
  onOpenArtist?: (name: string) => void;
  folders: GkFolder[];
  onToggleInFolder: (folderId: string) => void;
  onRemove?: () => void;
}) {
  const enMode = useEnNames(); const en = enMode ? homeEn(song) : null;
  const [menu, setMenu] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!menu) return;
    const onEsc = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    const onDown = (e: PointerEvent) => { if (!rowRef.current?.contains(e.target as Node)) setMenu(false); };
    window.addEventListener("keydown", onEsc);
    document.addEventListener("pointerdown", onDown);
    return () => { window.removeEventListener("keydown", onEsc); document.removeEventListener("pointerdown", onDown); };
  }, [menu]);
  return (
    <div ref={rowRef} className="group relative flex items-center gap-3 rounded-lg p-2 transition hover:bg-foreground/[0.07]">
      <a href={songUrl(song.slug)} onClick={(e)=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();onOpen();}} aria-label={enMode ? `Open the ${homeEn(song).title} chord sheet` : `باز کردن آکورد ${song.title}`} className="relative shrink-0">
        <img src={songPoster(song)} alt="" loading="lazy" decoding="async" className="h-12 w-12 rounded object-cover" />
      </a>
      <span className="min-w-0 flex-1 text-start">
        <button type="button" onClick={() => onOpenArtist ? onOpenArtist(primaryArtist(song.artist)) : window.location.assign(artistUrl(primaryArtist(song.artist)))} className={(enMode?"font-magazine-artist text-[10px] font-bold ":"text-sm ")+"block max-w-full truncate text-start text-muted-foreground transition hover:text-primary hover:underline"}>{enMode?homeEn(song).artist:song.artist}</button>
        <a href={songUrl(song.slug)} onClick={(e)=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();onOpen();}} className={(enMode?"font-magazine ":"")+"block max-w-full truncate text-start font-bold transition hover:text-primary"}>{enMode?homeEn(song).title:song.title}</a>
      </span>
      <span className="chord-latin hidden rounded bg-foreground/10 px-2 py-0.5 text-xs font-black text-primary sm:block">
        {song.key}
      </span>
      <button
        onClick={onLike}
        aria-label={enMode ? (liked ? `Remove ${homeEn(song).title} from Liked` : `Like ${homeEn(song).title}`) : liked ? `حذف ${song.title} از پسندیده‌ها` : `پسندیدن ${song.title}`}
        aria-pressed={liked}
        className="flex h-11 w-11 items-center justify-center"
      >
        <Heart className={cn("h-5 w-5", liked ? "fill-primary text-primary" : "text-muted-foreground opacity-45 group-hover:opacity-100 group-focus-within:opacity-100")} />
      </button>
      {onRemove && (
        <button
          onClick={onRemove}
          aria-label={enMode ? `Remove ${homeEn(song).title} from this folder` : `حذف ${song.title} از این پوشه`}
          className="flex h-11 w-11 items-center justify-center text-muted-foreground transition hover:text-primary"
        >
          <X className="h-5 w-5" />
        </button>
      )}
      <button
        onClick={() => setMenu((v) => !v)}
        aria-label={enMode ? `Add ${homeEn(song).title} to a folder` : `افزودن ${song.title} به پوشه`}
        aria-expanded={menu}
        className="flex h-11 w-11 items-center justify-center text-muted-foreground transition hover:text-foreground"
      >
        <MoreHorizontal className="h-5 w-5" />
      </button>
      {menu && (
        <>
          <div
            role="menu"
            aria-label={tx(enMode, "افزودن به پوشه", "Add to folder")}
            className="absolute end-2 top-14 z-20 w-60 rounded-2xl bg-[var(--gk-surface)] p-1.5 shadow-xl ring-1 ring-foreground/10 backdrop-blur-xl"
          >
            <p className="px-3 py-2 text-xs font-bold text-muted-foreground">{tx(enMode, "افزودن به پوشه", "Add to folder")}</p>
            {folders.length === 0 && (
              <p className="px-3 pb-2 text-sm leading-6 text-muted-foreground">
                {tx(enMode, "هنوز پوشه‌ای نداری؛ اول از بالای کتابخانه یه پوشه بساز.", "You do not have any folders yet — create one at the top of your library first.")}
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
  const enMode = useEnNames();
  const [menu, setMenu] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!menu) return;
    const onEsc = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    const onDown = (e: PointerEvent) => { if (!rowRef.current?.contains(e.target as Node)) setMenu(false); };
    window.addEventListener("keydown", onEsc);
    document.addEventListener("pointerdown", onDown);
    return () => { window.removeEventListener("keydown", onEsc); document.removeEventListener("pointerdown", onDown); };
  }, [menu]);
  const [renaming, setRenaming] = useState(false);
  const [name, setName] = useState(folder.name);
  return (
    <div ref={rowRef} className="group relative flex items-center gap-3 rounded-lg p-2 transition hover:bg-foreground/[0.07]">
      <button onClick={onOpen} className="flex min-w-0 flex-1 items-center gap-3 text-start" aria-label={enMode ? `Open folder ${folder.name}` : `باز کردن پوشه‌ی ${folder.name}`}>
        <FolderCover folder={folder} className="h-14 w-14 rounded-md" />
        <span className="min-w-0">
          <span className="block truncate font-bold">{folder.name}</span>
          <span className="block text-sm text-muted-foreground">{enMode ? `Playlist · ${folder.songs.length} chords` : `پلی‌لیست · ${folder.songs.length} آکورد`}</span>
        </span>
      </button>
      <button
        onClick={() => setMenu((v) => !v)}
        aria-label={enMode ? `Options for folder ${folder.name}` : `گزینه‌های پوشه‌ی ${folder.name}`}
        aria-expanded={menu}
        className="flex h-11 w-11 items-center justify-center text-muted-foreground transition hover:text-foreground"
      >
        <MoreHorizontal className="h-5 w-5" />
      </button>
      {menu && (
        <>
          <div role="menu" className="absolute end-2 top-14 z-20 w-52 rounded-2xl bg-[var(--gk-surface)] p-1.5 shadow-xl ring-1 ring-foreground/10 backdrop-blur-xl">
            <button
              role="menuitem"
              onClick={() => { setMenu(false); setName(folder.name); setRenaming(true); }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-start text-sm font-bold transition hover:bg-foreground/[0.08]"
            >
              <Pencil className="h-4 w-4" aria-hidden /> {tx(enMode, "تغییر اسم", "Rename")}
            </button>
            <button
              role="menuitem"
              onClick={() => { setMenu(false); onDelete(); }}
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-start text-sm font-bold text-primary transition hover:bg-foreground/[0.08]"
            >
              <Trash2 className="h-4 w-4" aria-hidden /> {tx(enMode, "حذف پوشه", "Delete folder")}
            </button>
          </div>
        </>
      )}
      {renaming && (
        <NameDialog
          title={tx(enMode, "تغییر اسم پوشه", "Rename folder")}
          label={tx(enMode, "اسم پوشه", "Folder name")}
          placeholder={tx(enMode, "اسم پوشه", "Folder name")}
          submit={tx(enMode, "ذخیره", "Save")}
          initial={name}
          onClose={() => setRenaming(false)}
          onSubmit={(n) => { onRename(n); setRenaming(false); }}
        />
      )}
    </div>
  );
}

/* ── dialogs ────────────────────────────────────────────────────────── */

/* قرص شیشه‌ای مثل جست‌وجوی هدر و ورودی‌های حساب؛ فوکوس دور کل قرص */
const dialogPill =
  "gk-dialog-pill flex w-full items-center gap-2.5 rounded-full bg-foreground/[0.07] px-4 py-3 ring-1 ring-foreground/10 backdrop-blur-md transition hover:bg-foreground/[0.11] focus-within:bg-foreground/[0.11] focus-within:ring-primary/50";
const dialogField = "gk-field-input min-w-0 flex-1 bg-transparent font-bold outline-none placeholder:font-normal placeholder:text-muted-foreground";
const dialogSubmit =
  "gk-dialog-submit flex h-11 items-center justify-center rounded-full bg-primary/15 text-sm font-black text-primary ring-1 ring-primary/40 backdrop-blur-md transition hover:bg-primary/25 hover:ring-primary/60 disabled:opacity-40";

function DialogShell({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const enMode = useEnNames();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { e.stopPropagation(); onClose(); }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onClose]);
  return (
    <div className="gk-dialog-overlay fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto p-4 backdrop-blur-md" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="gk-dialog-panel gk-view max-h-[calc(100dvh-2rem)] w-full max-w-sm overflow-y-auto rounded-[1.75rem] p-5 ring-1 ring-foreground/10 backdrop-blur-xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-black">{title}</h2>
          <button type="button" onClick={onClose} aria-label={tx(enMode, "بستن", "Close")} className="gk-dialog-soft flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground/[0.05] ring-1 ring-foreground/[0.15] backdrop-blur-md transition hover:text-primary hover:ring-primary/50">
            <X className="h-4.5 w-4.5" />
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
        <label className="block text-[11px] font-bold tracking-[0.18em] text-muted-foreground" htmlFor="gk-folder-name">{label}</label>
        <div className={dialogPill + " mt-2"}>
          <FolderPlus className="h-4.5 w-4.5 shrink-0 text-primary" aria-hidden />
          <input
            id="gk-folder-name"
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={placeholder}
            maxLength={60}
            className={dialogField + " text-base"}
          />
        </div>
        <button type="submit" disabled={!name.trim()} className={dialogSubmit + " mt-4 w-full"}>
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
  const enMode = useEnNames();
  const [name, setName] = useState("");
  const q = name.trim();
  const suggestions = artists
    .filter((a) => !followed.includes(a) && (!q || normQ(a).includes(normQ(q)) || normQ(homeArtistEn(a)).includes(normQ(q))))
    .sort((a, b) => a.localeCompare(b, "fa"));
  const exact = artists.find((a) => normQ(a) === normQ(q));
  return (
    <DialogShell title={tx(enMode, "افزودن خواننده", "Add Singer")} onClose={onClose}>
      <p className="mt-2 text-sm leading-7 text-muted-foreground">
        {tx(enMode, "اسم خواننده رو بنویس تا به کتابخانه‌ت اضافه بشه.", "Type a singer name to add them to your library.")}
      </p>
      <form
        className="mt-3 flex items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          if (!q) return;
          if (followed.some((f) => normQ(f) === normQ(q))) { onClose(); return; }
          onAdd(exact ?? q);
        }}
      >
        <div className={dialogPill + " min-w-0 flex-1"}>
          <Search className="h-4.5 w-4.5 shrink-0 text-primary" aria-hidden />
          <input
            autoFocus
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={tx(enMode, "مثلا: شادمهر عقیلی", "e.g. Shadmehr Aghili")}
            aria-label={tx(enMode, "اسم خواننده", "Singer name")}
            maxLength={60}
            className={dialogField}
          />
        </div>
        <button type="submit" disabled={!q} className={dialogSubmit + " shrink-0 px-5"}>
          {tx(enMode, "افزودن", "Add")}
        </button>
      </form>
      <div className="mt-3 max-h-[46dvh] space-y-0.5 overflow-y-auto gk-scroll">
        {suggestions.map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => onAdd(a)}
            className="gk-dialog-row flex w-full items-center gap-3 rounded-full px-2.5 py-2 text-start ring-1 ring-transparent transition hover:bg-foreground/[0.07] hover:ring-foreground/10"
          >
            <span className="gk-dialog-soft flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground/[0.06] font-fantasy text-xl text-primary ring-1 ring-foreground/10">
              {enMode ? homeArtistEn(a).slice(0, 1) : a.slice(0, 1)}
            </span>
            <span className="min-w-0 flex-1">
              <span className={(enMode?"font-magazine ":"")+"block truncate font-bold"}>{enMode?homeArtistEn(a):a}</span>
              <span className="block text-xs text-muted-foreground">{enMode ? `Singer · ${counts.get(a) ?? 0} chords` : `خواننده · ${counts.get(a) ?? 0} آکورد`}</span>
            </span>
            <span className="gk-dialog-soft flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground/[0.05] text-muted-foreground ring-1 ring-foreground/10"><Plus className="h-4 w-4" aria-hidden /></span>
          </button>
        ))}
        {suggestions.length === 0 && (
          <p className="py-3 text-sm leading-7 text-muted-foreground">
            {q
              ? tx(enMode, "از این خواننده هنوز آکوردی نداریم، ولی با «افزودن» میاد تو کتابخانه‌ت.", "We do not have any chords by this singer yet, but \u201CAdd\u201D will put them in your library.")
              : tx(enMode, "همه‌ی خواننده‌ها رو دنبال می‌کنی.", "You already follow every singer.")}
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
      className="fixed bottom-24 start-1/2 z-[80] -translate-x-1/2 whitespace-nowrap gk-glass rounded-full px-5 py-2.5 text-sm font-bold shadow-2xl lg:bottom-8"
    >
      {msg}
    </div>
  );
}
