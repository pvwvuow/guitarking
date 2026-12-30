"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check, Music2, Plus } from "lucide-react";
import { groupByArtist, type ArtistGroup } from "@/lib/artist-groups";
export { groupByArtist, type ArtistGroup };
import { SongCard } from "./song-card";
import { Ornament } from "./ornament";
import { artistProfile } from "@/lib/artists";
import { homeArtistEn } from "@/lib/home-en";
import { useEnNames } from "@/lib/name-mode";
import { tx } from "@/lib/ui-text";
import { EmptyState } from "./state-view";
import { goArtist } from "@/lib/nav";


/* ── single artist page (opened from the blog's artists index) ──────── */

export function ArtistView({
  group,
  onOpenSong,
  onBack,
  onOpenKey,
  followed = false,
  onToggleFollow,
  likes = [],
  onLike,
}: {
  group: ArtistGroup;
  onOpenSong: (slug: string) => void;
  onBack: () => void;
  onOpenKey?: (key: string) => void;
  /** singer is in the user's library (followed artists) */
  followed?: boolean;
  onToggleFollow?: (name: string) => void;
  likes?: string[];
  onLike?: (slug: string) => void;
}) {
  const profile = artistProfile(group.name);
  const enMode = useEnNames();
  /* wallpaper skeleton: chunk/font skeletons vanish once cached, but
     the singer photo itself still loads — shimmer in its exact shape
     until it lands, then fade (Mohammad: artist had no skeleton) */
  const [wallLoadedFor, setWallLoadedFor] = useState<string | null>(null);
  const wallReady = !!profile && wallLoadedFor === profile.background;
  return (
    <div className="relative isolate overflow-x-clip pb-16">
      {/* singer wallpaper covers the whole profile page, like the chord
          page — but taller and fading lower, since there is little text
          here and the photo should show more (Mohammad 2026-12-17) */}
      {profile && (
        <>
          {/* wallpaper always stretches up behind the header/
              mini-player area, playing or idle, so no black strip
              ever sits above it (Mohammad 2026-12-18) */}
          {!wallReady && <div aria-hidden className="gk-skeleton pointer-events-none absolute inset-x-0 -top-16 -z-10 h-[calc(96vh+4rem)] min-h-[740px] w-full rounded-none [mask-image:linear-gradient(to_bottom,black_60%,transparent_100%)]" />}
          <img src={profile.background} alt="" aria-hidden onLoad={() => setWallLoadedFor(profile.background)} onError={() => setWallLoadedFor(profile.background)} decoding="async" fetchPriority="high" className={`pointer-events-none absolute inset-x-0 -z-10 w-full gk-wall-img object-cover object-[center_18%] -top-16 h-[calc(96vh+4rem)] min-h-[740px] transition-opacity duration-700 ${wallReady ? "opacity-95" : "opacity-0"}`} />
          <div aria-hidden className={"gk-wall-scrim pointer-events-none absolute inset-x-0 -z-10 -top-16 h-[calc(96vh+4rem)] min-h-[740px]"} />
        </>
      )}
      <div className="gk-stagger mx-auto w-full max-w-6xl px-4">
      <button
        type="button"
        onClick={onBack}
        className={"mt-6 inline-flex items-center gap-2 text-sm transition-colors "+(profile?"text-white/85 drop-shadow hover:text-white":"text-muted-foreground hover:text-foreground")}
      >
        <ArrowRight className="w-4 h-4" aria-hidden />
        {tx(enMode, "بازگشت به فهرست خواننده‌ها", "Back to artists index")}
      </button>

      <header className="relative rv on">
        <div className={"flex items-end gap-5 pb-2 "+(profile?"pt-[38vh] sm:pt-[44vh]":"pt-10")}>
        {profile ? (
          <span className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full ring-4 ring-black/30 shadow-2xl sm:h-32 sm:w-32"><img src={profile.avatar} alt={enMode ? `${homeArtistEn(group.name)} avatar` : `آواتار ${group.name}`} className="h-full w-full rounded-full object-cover" /></span>
        ) : (
        <span className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-full bg-gradient-to-br from-primary/15 via-primary/5 to-[oklch(0.72_0.1_62/0.15)] ring-2 ring-primary/25 flex items-center justify-center shadow-lg shadow-primary/10">
          <span className="font-fantasy text-3xl sm:text-4xl text-primary leading-none pb-3">
            {enMode ? homeArtistEn(group.name).slice(0, 1) : group.name.slice(0, 1)}
          </span>
        </span>
        )}
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h1 className={(enMode?"font-magazine italic ":"font-fantasy leading-[1.9] ")+"text-3xl sm:text-4xl "+(profile?"text-white drop-shadow-[0_2px_16px_rgba(0,0,0,.8)]":"text-foreground")}>
              {enMode?homeArtistEn(group.name):group.name}
            </h1>
            {onToggleFollow && (
              <button
                type="button"
                aria-pressed={followed}
                onClick={() => onToggleFollow(group.name)}
                title={followed
                  ? tx(enMode, "حذف از کتابخانه‌ت", "Remove from your library")
                  : tx(enMode, "اضافه به کتابخانه‌ت", "Add to your library")}
                className={followed
                  ? "inline-flex shrink-0 items-center gap-1.5 rounded-full border border-red-400/60 bg-red-600/25 px-4 py-1.5 text-sm font-bold text-white shadow-[0_6px_24px_rgba(220,38,38,.35)] backdrop-blur-md transition hover:bg-red-600/40 active:scale-95"
                  : "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-1.5 text-sm font-bold backdrop-blur-md transition hover:border-red-400/60 hover:bg-red-600/25 active:scale-95 "+(profile?"border-foreground/20 bg-black/55 text-white":"border-foreground/15 bg-foreground/[0.07] text-foreground")}
              >
                {followed ? <Check className="h-4 w-4" aria-hidden /> : <Plus className="h-4 w-4" aria-hidden />}
                {followed ? tx(enMode, "دنبال می‌کنی", "Following") : tx(enMode, "دنبال کردن", "Follow")}
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2 mt-2 text-xs">
            <span className={"chord-latin rounded-full border px-3 py-1 backdrop-blur-md "+(profile?"border-foreground/20 bg-black/55 text-white/90":"border-foreground/15 bg-foreground/[0.07] text-foreground")}>
              {enMode ? `${group.songs.length} chord sheet${group.songs.length === 1 ? "" : "s"}` : `${group.songs.length} برگه‌ی اکورد`}
            </span>
            {group.keys.map((k) => onOpenKey ? (
              <button key={k} type="button" onClick={() => onOpenKey(k)} title={tx(enMode, `آکوردهای گام ${k}`, `Chords in key ${k}`)} className={"chord-latin rounded-full backdrop-blur-md font-bold px-3 py-1 transition "+(profile?"bg-black/55 text-red-300 hover:text-white":"bg-foreground/[0.07] text-primary hover:bg-foreground/[0.12]")}>
                {k}
              </button>
            ) : (
              <span key={k} className={"chord-latin rounded-full backdrop-blur-md font-bold px-3 py-1 "+(profile?"bg-black/55 text-red-300":"bg-foreground/[0.07] text-primary")}>{k}</span>
            ))}
          </div>
        </div>
        </div>
      </header>

      <Ornament className="mt-8" />

      {group.songs.length === 0 && (
        <EmptyState icon={Music2} title={tx(enMode, "از این خواننده هنوز آکوردی نداریم", "No chords by this singer yet")} body={tx(enMode, "تازه‌ها که بیان، همین‌جا می‌بینیشون.", "New sheets will show up right here.")} action={{ label: tx(enMode, "همه‌ی آکوردها", "All chords"), href: "/chords/" }} />
      )}
      <div className="gk-card-grid grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-8 mt-10">
        {group.songs.map((song, i) => (
          <SongCard
            key={song.slug}
            song={song}
            delay={i * 0.05}
            onOpen={() => onOpenSong(song.slug)}
            liked={likes.includes(song.slug)}
            onLike={onLike ? () => onLike(song.slug) : undefined}
            onOpenArtist={(name) => { goArtist(name); }}
          />
        ))}
      </div>
      </div>
    </div>
  );
}
