"use client";

import { ArrowRight } from "lucide-react";
import type { SongEntry } from "@/lib/songs";
import { SongCard } from "./song-card";
import { Ornament } from "./ornament";
import { artistProfile } from "@/lib/artists";
import { homeArtistEn } from "@/lib/home-en";
import { useEnNames } from "@/lib/name-mode";
import { tx } from "@/lib/ui-text";
import { usePlayer } from "@/lib/player-store";

export interface ArtistGroup {
  name: string;
  songs: SongEntry[];
  keys: string[];
}

/** group archive songs by artist (stable, sorted by Persian name) */
export function groupByArtist(songs: SongEntry[]): ArtistGroup[] {
  const map = new Map<string, SongEntry[]>();
  for (const s of songs) {
    const arr = map.get(s.artist);
    if (arr) arr.push(s);
    else map.set(s.artist, [s]);
  }
  return [...map.entries()]
    .map(([name, songs]) => ({
      name,
      songs,
      keys: [...new Set(songs.map((s) => s.key))].slice(0, 4),
    }))
    .sort((a, b) => a.name.localeCompare(b.name, "fa"));
}

/* ── single artist page (opened from the blog's artists index) ──────── */

export function ArtistView({
  group,
  onOpenSong,
  onBack,
  onOpenKey,
}: {
  group: ArtistGroup;
  onOpenSong: (slug: string) => void;
  onBack: () => void;
  onOpenKey?: (key: string) => void;
}) {
  const profile = artistProfile(group.name);
  const enMode = useEnNames();
  const miniOpen = !!usePlayer().song;
  return (
    <div className="relative isolate overflow-x-clip pb-16">
      {/* singer wallpaper covers the whole profile page, like the chord
          page — but taller and fading lower, since there is little text
          here and the photo should show more (Mohammad 2026-12-17) */}
      {profile && (
        <>
          {/* wallpaper stretches up behind the mini-player pill
              while it is open, so no black band sits behind it */}
          <img src={profile.background} alt="" aria-hidden className={"pointer-events-none absolute inset-x-0 -z-10 w-full object-cover object-top opacity-95 [mask-image:linear-gradient(to_bottom,black_60%,transparent_100%)] " + (miniOpen ? "-top-16 h-[calc(88vh+4rem)] min-h-[684px]" : "top-0 h-[88vh] min-h-[620px]")} />
          <div aria-hidden className={"gk-wall-scrim pointer-events-none absolute inset-x-0 -z-10 " + (miniOpen ? "-top-16 h-[calc(88vh+4rem)] min-h-[684px]" : "top-0 h-[88vh] min-h-[620px]")} />
        </>
      )}
      <div className="mx-auto w-full max-w-6xl px-4">
      <button
        type="button"
        onClick={onBack}
        className="mt-6 inline-flex items-center gap-2 text-sm text-white/85 drop-shadow transition-colors hover:text-white"
      >
        <ArrowRight className="w-4 h-4" aria-hidden />
        {tx(enMode, "بازگشت به فهرست خواننده‌ها", "Back to artists index")}
      </button>

      <header className="relative rv on">
        <div className="flex items-end gap-5 pb-2 pt-[38vh] sm:pt-[44vh]">
        {profile ? (
          <img src={profile.avatar} alt={enMode ? `${homeArtistEn(group.name)} avatar` : `آواتار ${group.name}`} className="h-24 w-24 shrink-0 rounded-full object-cover ring-4 ring-black/30 shadow-2xl sm:h-32 sm:w-32" />
        ) : (
        <span className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-full bg-gradient-to-br from-primary/15 via-primary/5 to-[oklch(0.72_0.1_62/0.15)] ring-2 ring-primary/25 flex items-center justify-center shadow-lg shadow-primary/10">
          <span className="font-fantasy text-3xl sm:text-4xl text-primary leading-none pb-3">
            {enMode ? homeArtistEn(group.name).slice(0, 1) : group.name.slice(0, 1)}
          </span>
        </span>
        )}
        <div>
          <h1 className={(enMode?"font-magazine italic ":"font-fantasy leading-[1.9] ")+"text-3xl sm:text-4xl text-white drop-shadow-[0_2px_16px_rgba(0,0,0,.8)]"}>
            {enMode?homeArtistEn(group.name):group.name}
          </h1>
          <div className="flex flex-wrap gap-2 mt-2 text-xs">
            <span className="chord-latin rounded-full border border-white/25 bg-black/30 px-3 py-1 text-white/90 backdrop-blur-md">
              {enMode ? `${group.songs.length} chord sheet${group.songs.length === 1 ? "" : "s"}` : `${group.songs.length} برگه‌ی اکورد`}
            </span>
            {group.keys.map((k) => onOpenKey ? (
              <button key={k} type="button" onClick={() => onOpenKey(k)} title={tx(enMode, `آکوردهای گام ${k}`, `Chords in key ${k}`)} className="chord-latin rounded-full bg-black/35 text-red-300 backdrop-blur-md font-bold px-3 py-1 transition hover:bg-black/55 hover:text-white">
                {k}
              </button>
            ) : (
              <span key={k} className="chord-latin rounded-full bg-black/35 text-red-300 backdrop-blur-md font-bold px-3 py-1">{k}</span>
            ))}
          </div>
        </div>
        </div>
      </header>

      <Ornament className="mt-8" />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8 mt-10">
        {group.songs.map((song, i) => (
          <SongCard
            key={song.slug}
            song={song}
            delay={i * 0.05}
            onOpen={() => onOpenSong(song.slug)}
            onOpenArtist={(name) => { window.location.hash = `#/artist/${encodeURIComponent(name)}`; }}
          />
        ))}
      </div>
      </div>
    </div>
  );
}
