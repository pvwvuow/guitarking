"use client";

/* ── ستون «کتابخانه‌ی تو» (Mohammad 2026-12-17) ─────────────────────
   Spotify-like sidebar column: sort menu, right-click context menu
   (open / rename / delete / unfollow / pin / add), drag-to-reorder
   folders and followed artists. Order, pins and sort persist in
   localStorage. The … button mirrors right-click for touch/keyboard. */

import { useEffect, useMemo, useRef, useState } from "react";
import { artistsOfSong, primaryArtist } from "@/lib/artist-credits";
import { createPortal } from "react-dom";
import {
  ArrowDown, ArrowDownWideNarrow, ArrowUp, Check, FolderPlus, GripVertical, Heart, Library,
  MoreHorizontal, Pencil, Pin, PinOff, Plus, Trash2, UserMinus, UserPlus, X,
} from "lucide-react";
import { SONGS_META as SONGS } from "@/lib/songs-meta";
import { artistProfile } from "@/lib/artists";
import { getGkDrag, isGkDrag, type GkFolder } from "@/lib/library";
import { FolderCover } from "./folder-cover";
import { cn } from "@/lib/utils";
import { homeArtistEn } from "@/lib/home-en";
import { useEnNames } from "@/lib/name-mode";
import { tx } from "@/lib/ui-text";

type SortMode = "custom" | "name" | "recent" | "type";
const SORT_LABELS: Record<SortMode, string> = {
  custom: "ترتیب خودم (درگ کن)",
  name: "اسم (الفبا)",
  recent: "تازه‌ترین اول",
  type: "نوع (پوشه، بعد خواننده)",
};
const SORT_LABELS_EN: Record<SortMode, string> = {
  custom: "Custom order (drag)",
  name: "Name (A–Z)",
  recent: "Newest first",
  type: "Type (playlists, then artists)",
};
const ORDER_KEY = "gk-library-order";
const PINS_KEY = "gk-library-pins";
const SORT_KEY = "gk-library-sort";

type Item =
  | { id: string; kind: "folder"; folder: GkFolder; label: string; ts: number }
  | { id: string; kind: "artist"; name: string; label: string; ts: number };

const load = <T,>(key: string, fallback: T): T => {
  try { return JSON.parse(localStorage.getItem(key) || "") as T; } catch { return fallback; }
};
const save = (key: string, v: unknown) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch {} };

export function LibrarySidebar(p: {
  folders: GkFolder[];
  followedArtists: string[];
  likesCount: number;
  libFilter: string;
  onFilter: (f: string) => void;
  onOpenFolder: (id: string) => void;
  onOpenArtist: (name: string) => void;
  onCreateFolder: (name: string) => void;
  onRenameFolder: (id: string, name: string) => void;
  onDeleteFolder: (id: string) => void;
  onToggleArtist: (name: string) => void;
  onDropSong?: (slug: string, folderId?: string) => void;
  onDropArtist?: (name: string) => void;
}) {
  const enMode = useEnNames();
  const [sort, setSort] = useState<SortMode>(() => {
    const v = load<string>(SORT_KEY, "custom");
    return (["custom", "name", "recent", "type"] as string[]).includes(v) ? (v as SortMode) : "custom";
  });
  const loadIds = (k: string) => { const v = load<unknown>(k, []); return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []; };
  const [order, setOrder] = useState<string[]>(() => loadIds(ORDER_KEY));
  const [pins, setPins] = useState<string[]>(() => loadIds(PINS_KEY));
  const [menu, setMenu] = useState<{ x: number; y: number; item: Item | null } | null>(null);
  const [sortOpen, setSortOpen] = useState(false);
  const [adding, setAdding] = useState<null | "folder" | "artist">(null);
  const [draft, setDraft] = useState("");
  const [renaming, setRenaming] = useState<string | null>(null);
  const [dragId, setDragId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);
  const [overEnd, setOverEnd] = useState(false);
  const [dropAfter, setDropAfter] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  /* Dragging a song/artist in from outside the column: the source is not
     one of these items, so no onDragEnd fires here — without this the red
     drop highlight (overId/overEnd) stayed on after drop/cancel. Clear on
     every drop/dragend anywhere (capture; handlers below still read the
     current render's dragId/dropAfter, so reordering is unaffected). */
  useEffect(() => {
    const clear = () => { setDragId(null); setOverId(null); setOverEnd(false); setDropAfter(false); };
    document.addEventListener("dragend", clear, true);
    document.addEventListener("drop", clear, true);
    return () => {
      document.removeEventListener("dragend", clear, true);
      document.removeEventListener("drop", clear, true);
    };
  }, []);
  useEffect(() => {
    if (!menu && !sortOpen) return;
    const close = (e: PointerEvent) => {
      if (!(e.target as HTMLElement).closest?.("[data-gk-menu]")) { setMenu(null); setSortOpen(false); }
    };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenu(null); setSortOpen(false); } };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", esc);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", esc); };
  }, [menu, sortOpen]);

  /* Wheel over the library column (Mohammad 2026-12-26): the list is its
     own scroll box inside a sticky full-height column, so when the list is
     short (not overflowing) or already at its edge the wheel was trapped
     and the page would not scroll. Forward those wheels to the page; a
     list that can still scroll in that direction keeps scrolling itself. */
  useEffect(() => {
    const root = rootRef.current; if (!root) return;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.deltaY === 0) return;
      const el = listRef.current;
      const unit = e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? window.innerHeight : 1;
      const dy = e.deltaY * unit;
      const canScrollList = !!el && el.contains(e.target as Node) &&
        (dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0);
      if (canScrollList) return;
      e.preventDefault();
      window.scrollBy({ top: dy });
    };
    root.addEventListener("wheel", onWheel, { passive: false });
    return () => root.removeEventListener("wheel", onWheel);
  }, []);
  const items = useMemo<Item[]>(() => {
    const all: Item[] = [
      ...p.folders.map((f): Item => ({ id: `folder:${f.id}`, kind: "folder", folder: f, label: f.name, ts: f.createdAt || 0 })),
      ...p.followedArtists.map((name, i): Item => ({ id: `artist:${name}`, kind: "artist", name, label: name, ts: -i })),
    ];
    const filtered = all.filter((it) =>
      p.libFilter === "پلی‌لیست‌ها" ? it.kind === "folder" :
      p.libFilter === "خواننده‌ها" ? it.kind === "artist" : true);
    const idx = (id: string) => { const i = order.indexOf(id); return i < 0 ? 9999 : i; };
    const sorted = [...filtered].sort((a, b) => {
      const pa = pins.includes(a.id) ? 0 : 1, pb = pins.includes(b.id) ? 0 : 1;
      if (pa !== pb) return pa - pb;
      if (sort === "name") return a.label.localeCompare(b.label, "fa");
      if (sort === "recent") return b.ts - a.ts;
      if (sort === "type") return (a.kind === b.kind ? a.label.localeCompare(b.label, "fa") : a.kind === "folder" ? -1 : 1);
      return idx(a.id) - idx(b.id);
    });
    return sorted;
  }, [p.folders, p.followedArtists, p.libFilter, sort, order, pins]);

  const applySort = (s: SortMode) => { setSort(s); save(SORT_KEY, s); setSortOpen(false); };
  const togglePin = (id: string) => {
    const next = pins.includes(id) ? pins.filter((x) => x !== id) : [id, ...pins];
    setPins(next); save(PINS_KEY, next); setMenu(null);
  };
  const dropOn = (targetId: string, transferId?: string, after = false) => {
    const sourceId = transferId || dragId;
    if (!sourceId || sourceId === targetId) return;
    const allIds = items.map((i) => i.id);
    if (!allIds.includes(sourceId)) return;
    const without = allIds.filter((x) => x !== sourceId);
    let ids: string[];
    if (targetId === "__end") ids = [...without, sourceId];
    else {
      const to = without.indexOf(targetId);
      if (to < 0) return;
      const at = after ? to + 1 : to;
      ids = [...without.slice(0, at), sourceId, ...without.slice(at)];
    }
    /* keep ids hidden by the current filter after the visible ones */
    const rest = order.filter((id) => !ids.includes(id));
    const next = [...ids, ...rest];
    setOrder(next); save(ORDER_KEY, next);
    if (sort !== "custom") applySort("custom");
    setDragId(null); setOverId(null); setOverEnd(false);
  };
  const moveItem = (id: string, dir: -1 | 1) => {
    const ids = items.map((i) => i.id); const i = ids.indexOf(id); const j = i + dir;
    if (i < 0 || j < 0 || j >= ids.length) return;
    const swapped = ids.map((x, k) => (k === i ? ids[j] : k === j ? ids[i] : x));
    const next = [...swapped, ...order.filter((x) => !swapped.includes(x))];
    setOrder(next); save(ORDER_KEY, next); if (sort !== "custom") applySort("custom"); setMenu(null);
  };
  const autoScroll = (clientY: number) => {
    const el: HTMLDivElement | null = listRef.current; if (!el) return;
    const r = el.getBoundingClientRect();
    if (clientY < r.top + 56) el.scrollTo({ top: el.scrollTop - 14 });
    else if (clientY > r.bottom - 56) el.scrollTo({ top: el.scrollTop + 14 });
  };
  const openItem = (it: Item) => {
    setMenu(null);
    if (it.kind === "folder") { p.onOpenFolder(it.folder.id); window.location.assign("/library/"); }
    else if (SONGS.some((s) => artistsOfSong(s).includes(primaryArtist(it.name)))) p.onOpenArtist(primaryArtist(it.name));
    else { p.onFilter("خواننده‌ها"); window.location.assign("/library/"); }
  };
  const submitAdd = () => {
    const v = draft.trim(); if (!v) return;
    if (adding === "folder") p.onCreateFolder(v);
    else {
      /* EN mode shows Finglish names in the datalist; store the canonical name */
      const name = [...new Set(SONGS.flatMap((x) => artistsOfSong(x)))].find((a) => a === v || homeArtistEn(a) === v) ?? primaryArtist(v);
      if (!p.followedArtists.includes(name)) p.onToggleArtist(name);
    }
    setDraft(""); setAdding(null);
  };
  const artistSuggestions = useMemo(
    () => [...new Set(SONGS.flatMap((s) => artistsOfSong(s)))].filter((a) => !p.followedArtists.includes(a)),
    [p.followedArtists]);

  const menuBtn = "flex w-full items-center gap-2.5 rounded-full px-3 py-2 text-start text-sm transition hover:bg-foreground/[0.08]";

  return (
    <div ref={rootRef} className="gk-library-drop rounded-2xl gk-surface p-4 flex-1 min-h-0 flex flex-col relative transition-shadow"
      onDragOver={(e)=>{if(isGkDrag(e)){e.preventDefault();e.dataTransfer.dropEffect="copy";}}}
      onDragLeave={(e)=>{if(!e.currentTarget.contains(e.relatedTarget as Node)){setOverId(null);setOverEnd(false);}}}
      onDrop={(e)=>{const d=getGkDrag(e);setDragId(null);setOverId(null);setOverEnd(false);if(!d)return;e.preventDefault();if(d.kind==="song")p.onDropSong?.(d.slug);else p.onDropArtist?.(d.name);}}>
      <div className="gk-drop-hint pointer-events-none absolute inset-x-3 top-14 z-40 rounded-full bg-primary/15 px-3 py-1.5 text-center text-xs font-bold text-foreground ring-1 ring-primary/40 backdrop-blur">{tx(enMode,"بنداز اینجا تو کتابخانه ↓","Drop here into your library ↓")}</div>
      <div className="flex items-center justify-between px-2">
        <a href="/library/" onClick={() => p.onFilter("همه")} className="font-bold text-muted-foreground flex items-center gap-2 transition hover:text-foreground">
          <Library className="w-5 h-5" />{tx(enMode,"کتابخانه‌ی تو","Your library")}
        </a>
        <span className="flex items-center gap-1">
          <button type="button" aria-label={tx(enMode,"مرتب‌سازی کتابخانه","Sort library")} title={tx(enMode,"مرتب‌سازی","Sort")}
            onClick={(e) => { e.stopPropagation(); setSortOpen((v) => !v); setMenu(null); }}
            className="rounded-full p-1.5 text-muted-foreground transition hover:bg-foreground/[0.08] hover:text-foreground">
            <ArrowDownWideNarrow className="w-5 h-5" />
          </button>
          <button type="button" aria-label={tx(enMode,"افزودن به کتابخانه","Add to library")} title={tx(enMode,"افزودن","Add")}
            onClick={(e) => { const r = (e.currentTarget as HTMLElement).getBoundingClientRect(); setMenu({ x: r.right - 224, y: r.bottom + 4, item: null }); setSortOpen(false); }}
            className="rounded-full p-1.5 text-muted-foreground transition hover:bg-foreground/[0.08] hover:text-foreground">
            <Plus className="w-5 h-5" />
          </button>
        </span>
      </div>

      {sortOpen && (
        <div data-gk-menu role="menu" aria-label={tx(enMode,"مرتب‌سازی","Sort")} className="absolute end-3 top-12 z-50 w-56 rounded-2xl p-1.5 shadow-xl ring-1 ring-foreground/10 backdrop-blur-xl gk-surface">
          {(Object.keys(SORT_LABELS) as SortMode[]).map((s) => (
            <button key={s} type="button" role="menuitemradio" aria-checked={sort === s} onClick={() => applySort(s)} className={menuBtn}>
              <span className="flex-1">{tx(enMode,SORT_LABELS[s],SORT_LABELS_EN[s])}</span>
              {sort === s && <Check className="h-4 w-4 text-primary" />}
            </button>
          ))}
        </div>
      )}

      <div className="mt-2 flex gap-2 px-1">
        {(["همه", "پلی‌لیست‌ها", "خواننده‌ها"] as const).map((f) => (
          <button key={f} type="button" onClick={() => { p.onFilter(f); window.location.assign("/library/"); }}
            className={cn("gk-chip !px-3 !py-1.5 text-xs", p.libFilter === f && "gk-chip-on")}>{tx(enMode,f,f==="همه"?"All":f==="پلی‌لیست‌ها"?"Playlists":"Artists")}</button>
        ))}
      </div>

      {adding && (
        <div className="gk-sidebar-add gk-view mt-3 rounded-[1.5rem] bg-foreground/[0.05] p-3 ring-1 ring-foreground/10 backdrop-blur-md">
          <label className="text-[11px] font-bold tracking-[0.18em] text-muted-foreground">
            {adding === "folder" ? tx(enMode,"اسم پوشه‌ی جدید","New folder name") : tx(enMode,"اسم خواننده","Artist name")}
          </label>
          <div className="mt-1.5 flex gap-1.5">
            <input autoFocus value={draft} onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") submitAdd(); if (e.key === "Escape") setAdding(null); }}
              list={adding === "artist" ? "gk-artist-suggestions" : undefined}
              placeholder={adding === "folder" ? tx(enMode,"مثلاً تمرین‌های من","e.g. My practice") : tx(enMode,"مثلاً شادمهر عقیلی","e.g. Shadmehr Aghili")}
              className="gk-dialog-pill gk-field-input min-w-0 flex-1 rounded-full bg-foreground/[0.07] px-4 py-2.5 text-sm font-bold outline-none ring-1 ring-foreground/10 backdrop-blur-md transition placeholder:font-normal hover:bg-foreground/[0.11] focus:bg-foreground/[0.11] focus:ring-primary/50" />
            {adding === "artist" && (
              <datalist id="gk-artist-suggestions">
                {artistSuggestions.map((a) => <option key={a} value={enMode?homeArtistEn(a):a} />)}
              </datalist>
            )}
            <button type="button" onClick={submitAdd} className="gk-dialog-submit shrink-0 rounded-full bg-primary/15 px-4 text-sm font-black text-primary ring-1 ring-primary/40 backdrop-blur-md transition hover:bg-primary/25 hover:ring-primary/60">{tx(enMode,"افزودن","Add")}</button>
            <button type="button" aria-label={tx(enMode,"بستن","Close")} onClick={() => setAdding(null)} className="gk-dialog-soft flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-foreground/[0.05] text-muted-foreground ring-1 ring-foreground/[0.15] backdrop-blur-md transition hover:text-primary hover:ring-primary/50"><X className="h-4 w-4" /></button>
          </div>
        </div>
      )}

      <div ref={listRef} className="mt-2 min-h-24 flex-1 overflow-y-auto gk-scroll space-y-1 pe-1"
        onDragOver={(e) => { e.preventDefault(); autoScroll(e.clientY); if (isGkDrag(e)) e.dataTransfer.dropEffect = "copy"; }}>
        <a href="/library/" onClick={() => p.onFilter("پسندیده‌ها-detail")}
          onDragOver={(e) => { if (isGkDrag(e)) { e.preventDefault(); e.stopPropagation(); } }}
          onDrop={(e) => { const d = getGkDrag(e); if (d?.kind === "song") { e.preventDefault(); e.stopPropagation(); p.onDropSong?.(d.slug); } }}
          className="flex items-center gap-3 rounded-lg p-2 hover:bg-foreground/[0.06]">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-primary to-[oklch(0.35_0.15_320)]">
            <Heart className="h-6 w-6 fill-white text-white" />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-bold">{tx(enMode,"پسندیده‌ها","Liked songs")}</span>
            <span className="block text-xs text-muted-foreground">{tx(enMode,`پلی‌لیست · ${p.likesCount} آکورد`,`Playlist · ${p.likesCount} chords`)}</span>
          </span>
          <Pin className="ms-auto h-3.5 w-3.5 shrink-0 text-primary" aria-label={tx(enMode,"پین‌شده","Pinned")} />
        </a>

        {items.map((it) => (
          <div key={it.id}
            draggable={renaming !== it.id}
            onDragStart={(e) => { setDragId(it.id); e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("application/x-gk-library-item", it.id); e.dataTransfer.setData("text/plain", it.id); }}
            onDragEnd={() => { setDragId(null); setOverId(null); setOverEnd(false); }}
            onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); autoScroll(e.clientY);
              const r = e.currentTarget.getBoundingClientRect();
              setDropAfter(e.clientY > r.top + r.height / 2); setOverId(it.id); setOverEnd(false); }}
            onDrop={(e) => { e.preventDefault(); e.stopPropagation(); const d=getGkDrag(e);
              setOverId(null); setOverEnd(false);
              if(d?.kind==="song" && it.kind==="folder"){ p.onDropSong?.(d.slug, it.folder.id); return; }
              if(d?.kind==="artist"){ p.onDropArtist?.(d.name); return; }
              if(d) return; /* song dropped on an artist row: nothing to do, just clear */
              dropOn(it.id, e.dataTransfer.getData("application/x-gk-library-item") || undefined, dropAfter); }}
            onContextMenu={(e) => { e.preventDefault(); setMenu({ x: e.clientX, y: e.clientY, item: it }); setSortOpen(false); }}
            className={cn("group flex items-center gap-2 rounded-lg p-2 transition hover:bg-foreground/[0.06]",
              dragId === it.id && "opacity-40",
              overId === it.id && dragId !== it.id && (dropAfter
                ? "shadow-[inset_0_-2px_0_oklch(0.6_0.24_25/0.8)] bg-primary/[0.05]"
                : "shadow-[inset_0_2px_0_oklch(0.6_0.24_25/0.8)] bg-primary/[0.05]"))}>
            <GripVertical className="h-4 w-4 shrink-0 cursor-grab text-muted-foreground/50 opacity-0 transition group-hover:opacity-100" aria-hidden />
            <button type="button" onClick={() => openItem(it)}
              className="flex min-w-0 flex-1 items-center gap-3 text-start"
              aria-label={it.kind === "folder" ? tx(enMode,`پوشه‌ی ${it.label}`,`Folder ${it.label}`) : tx(enMode,`خواننده ${it.label}`,`Artist ${homeArtistEn(it.label)}`)}>
              {it.kind === "folder" ? (
                <FolderCover folder={it.folder} className="h-12 w-12 rounded-md" iconClassName="h-6 w-6" />
              ) : artistProfile(it.name) ? (
                <img src={artistProfile(it.name)!.avatar} alt="" loading="lazy" decoding="async" className="h-12 w-12 shrink-0 rounded-full object-cover" />
              ) : (
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-foreground/10 font-fantasy text-xl text-primary">{it.name.slice(0, 1)}</span>
              )}
              <span className="min-w-0 flex-1">
                {renaming === it.id && it.kind === "folder" ? (
                  <input autoFocus defaultValue={it.folder.name} aria-label={tx(enMode,"اسم جدید پوشه","New folder name")}
                    onClick={(e) => e.stopPropagation()}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") { const v = (e.target as HTMLInputElement).value.trim(); if (v) p.onRenameFolder(it.folder.id, v); setRenaming(null); }
                      if (e.key === "Escape") setRenaming(null);
                    }}
                    onBlur={(e) => { const v = e.target.value.trim(); if (v) p.onRenameFolder(it.folder.id, v); setRenaming(null); }}
                    className="w-full rounded-md bg-foreground/[0.08] px-2 py-1 text-sm font-bold outline-none ring-1 ring-primary/60" />
                ) : (
                  <span className={(enMode&&it.kind==="artist"?"font-magazine ":"")+"block truncate font-bold"}>{enMode&&it.kind==="artist"?homeArtistEn(it.name):it.label}</span>
                )}
                <span className="block text-xs text-muted-foreground">
                  {it.kind === "folder" ? tx(enMode,`پلی‌لیست · ${it.folder.songs.length} آکورد`,`Playlist · ${it.folder.songs.length} chords`) : tx(enMode,"خواننده","Artist")}
                </span>
              </span>
            </button>
            {pins.includes(it.id) && <Pin className="h-3.5 w-3.5 shrink-0 text-primary" aria-label={tx(enMode,"پین‌شده","Pinned")} />}
            <button type="button" aria-label={tx(enMode,`گزینه‌های ${it.label}`,`Options for ${it.kind==="artist"?homeArtistEn(it.label):it.label}`)}
              onClick={(e) => { const r = (e.currentTarget as HTMLElement).getBoundingClientRect(); setMenu({ x: r.left - 180, y: r.bottom + 4, item: it }); }}
              className="shrink-0 rounded-full p-1.5 text-muted-foreground opacity-0 transition hover:bg-foreground/[0.08] hover:text-foreground focus:opacity-100 group-hover:opacity-100">
              <MoreHorizontal className="h-5 w-5" />
            </button>
          </div>
        ))}

        <div aria-hidden
          onDragOver={(e) => { e.preventDefault(); e.stopPropagation(); autoScroll(e.clientY); setOverEnd(true); setOverId(null); if (isGkDrag(e)) e.dataTransfer.dropEffect = "copy"; }}
          onDragLeave={() => setOverEnd(false)}
          onDrop={(e) => { e.preventDefault(); e.stopPropagation(); const d = getGkDrag(e);
            if (d?.kind === "song") p.onDropSong?.(d.slug);
            else if (d?.kind === "artist") p.onDropArtist?.(d.name);
            else dropOn("__end", e.dataTransfer.getData("application/x-gk-library-item") || undefined);
            setOverEnd(false); }}
          className={cn("gk-drop-end flex min-h-16 items-center justify-center rounded-lg border border-dashed border-transparent px-3 py-3 text-center text-xs text-muted-foreground/70",
            (dragId || overEnd) && "border-primary/30", overEnd && "gk-drop-end-on text-foreground")}>
          {dragId ? tx(enMode,"بنداز اینجا — میره ته لیست ↓","Drop here — goes to the end of the list ↓") : tx(enMode,"اینجا هم می‌تونی بندازی ↓","You can drop here too ↓")}
        </div>
        {p.folders.length === 0 && p.followedArtists.length === 0 && (
          <p className="px-2 py-3 text-sm leading-7 text-muted-foreground">
            {tx(enMode,"پوشه بساز و هر آهنگ یا خواننده‌ای رو از سایت بکش بنداز اینجا یا تو پوشه‌ت. راست‌کلیک و درگ برای چیدن هم هست.","Make a folder and drag any song or artist from the site in here or into your folder. Right-click and drag to arrange.")}
          </p>
        )}
      </div>

      {menu && typeof document !== "undefined" && createPortal(
        <div data-gk-menu role="menu"
          style={{ left: Math.max(8, Math.min(menu.x, window.innerWidth - Math.min(224, window.innerWidth - 16) - 8)), top: Math.max(8, Math.min(menu.y, window.innerHeight - 330)), width: Math.min(224, window.innerWidth - 16) }}
          className="fixed z-[90] rounded-2xl p-1.5 shadow-xl ring-1 ring-foreground/10 backdrop-blur-xl gk-surface">
          {menu.item ? (
            <>
              <button type="button" role="menuitem" className={menuBtn} onClick={() => openItem(menu.item!)}>{tx(enMode,"باز کردن","Open")}</button>
              <button type="button" role="menuitem" className={menuBtn} onClick={() => moveItem(menu.item!.id, -1)}><ArrowUp className="h-4 w-4" />{tx(enMode,"بیار بالاتر","Move up")}</button>
              <button type="button" role="menuitem" className={menuBtn} onClick={() => moveItem(menu.item!.id, 1)}><ArrowDown className="h-4 w-4" />{tx(enMode,"ببر پایین‌تر","Move down")}</button>
              <button type="button" role="menuitem" className={menuBtn} onClick={() => togglePin(menu.item!.id)}>
                {pins.includes(menu.item.id) ? <PinOff className="h-4 w-4" /> : <Pin className="h-4 w-4" />}
                {pins.includes(menu.item.id) ? tx(enMode,"برداشتن پین","Unpin") : tx(enMode,"پین کردن بالا","Pin to top")}
              </button>
              {menu.item.kind === "folder" && (
                <>
                  <button type="button" role="menuitem" className={menuBtn}
                    onClick={() => { setRenaming(menu.item!.id); setMenu(null); }}>
                    <Pencil className="h-4 w-4" />{tx(enMode,"تغییر اسم","Rename")}
                  </button>
                  <button type="button" role="menuitem" className={cn(menuBtn, "gk-err")}
                    onClick={() => { p.onDeleteFolder((menu.item as { folder: GkFolder }).folder.id); setMenu(null); }}>
                    <Trash2 className="h-4 w-4" />{tx(enMode,"حذف پوشه","Delete folder")}
                  </button>
                </>
              )}
              {menu.item.kind === "artist" && (
                <button type="button" role="menuitem" className={cn(menuBtn, "gk-err")}
                  onClick={() => { p.onToggleArtist((menu.item as { name: string }).name); setMenu(null); }}>
                  <UserMinus className="h-4 w-4" />{tx(enMode,"حذف از کتابخانه","Remove from library")}
                </button>
              )}
              <div className="my-1 h-px bg-foreground/10" />
            </>
          ) : null}
          <button type="button" role="menuitem" className={menuBtn}
            onClick={() => { setAdding("folder"); setDraft(""); setMenu(null); }}>
            <FolderPlus className="h-4 w-4" />{tx(enMode,"پوشه‌ی جدید","New folder")}
          </button>
          <button type="button" role="menuitem" className={menuBtn}
            onClick={() => { setAdding("artist"); setDraft(""); setMenu(null); }}>
            <UserPlus className="h-4 w-4" />{tx(enMode,"افزودن خواننده","Add artist")}
          </button>
        </div>,
        document.body,
      )}
    </div>
  );
}
