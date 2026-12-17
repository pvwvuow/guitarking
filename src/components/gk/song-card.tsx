"use client";

import { useState } from "react";
import { Bot, BookOpen, Heart, Play } from "lucide-react";
import type { SongEntry } from "@/lib/songs";
import { songPoster } from "@/lib/artists";
import { cn } from "@/lib/utils";
import { setGkDrag } from "@/lib/library";
import { homeEn } from "@/lib/home-en";
import { useEnNames } from "@/lib/name-mode";
import { tx, dateEn } from "@/lib/ui-text";

/* Poster with graceful fallback (initial letter on brand gradient) */
export function Poster({
  song,
  className,
}: {
  song: SongEntry;
  className?: string;
}) {
  const [errSrc, setErrSrc] = useState("");
  const src = songPoster(song);
  if (errSrc === src) {
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-gradient-to-br from-primary to-[oklch(0.32_0.13_25)]",
          className
        )}
        role="img"
        aria-label={`پوستر ${song.title}`}
      >
        <span className="font-fantasy text-5xl text-white/95">
          {song.title.slice(0, 1)}
        </span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={`پوستر ${song.title} — ${song.artist}`}
      loading="lazy"
      onError={() => setErrSrc(src)}
      className={className}
    />
  );
}

/* Archive card — modern minimal: a soft white tile with a square
   photo, floating key chip, gentle hover lift and red accents. */
export function SongCard({song,onOpen,delay,liked,onLike,onOpenArtist,}:{song:SongEntry;onOpen:()=>void;delay:number;liked?:boolean;onLike?:()=>void;onOpenArtist?:(n:string)=>void}) {
  const enMode = useEnNames();
  const en = enMode ? homeEn(song) : null;
  return (
    <div draggable title={tx(enMode, "بکش و بنداز تو کتابخانه یا پوشه", "Drag into your library or a playlist")} onDragStart={(e)=>setGkDrag(e,{kind:"song",slug:song.slug})} style={{ transitionDelay: `${delay}s` }} className="group rv relative flex cursor-grab flex-col active:cursor-grabbing">
    <button
      type="button"
      onClick={onOpen}
      className="block w-full text-center"
      aria-label={en ? `View chords for ${en.title} by ${en.artist}` : `دیدن اکورد ${song.title} از ${song.artist}`}
    >
      <div className="transition-all duration-300">
        {/* square photo */}
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.4rem] ring-1 ring-foreground/10">
          <Poster
            song={song}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {song.isNew && (
            <span className="absolute top-3 start-3 bg-primary text-primary-foreground text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg shadow-primary/40">
              {en ? "new" : "جدید"}
            </span>
          )}

          {/* key chip — bottom-right, glassy */}
          <span className="absolute bottom-3 right-3 rounded-lg bg-black/35 backdrop-blur-md text-white chord-latin text-xs font-black px-2.5 py-1 ring-1 ring-white/25">
            {song.key}
          </span>
          {/* date — bottom-left on the cover (Mohammad) */}
          {song.dateFa && (
            <span dir={en ? "ltr" : "rtl"} className="absolute bottom-3 left-3 rounded-lg bg-black/35 backdrop-blur-md text-white/90 text-[10px] font-bold px-2 py-1 ring-1 ring-white/20">
              {en ? dateEn(song.dateFa) : song.dateFa}
            </span>
          )}

          {/* glass play button */}
          <span className="gk-play absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/3 items-center justify-center rounded-full opacity-0 transition-all duration-300 group-hover:-translate-y-1/2 group-hover:opacity-100">
            <Play className="h-6 w-6 fill-current" aria-hidden />
          </span>
        </div>

      </div>
    </button>
    <p className="flex justify-center px-1 pt-3 text-center" dir={en ? "ltr" : "rtl"}>
      <button type="button" draggable title={tx(enMode, "بکش و بنداز تو کتابخانه", "Drag into your library")} onDragStart={(e)=>setGkDrag(e,{kind:"artist",name:song.artist})}
        onClick={()=>onOpenArtist?onOpenArtist(song.artist):onOpen()}
        className={(en ? "font-magazine-artist text-[10px] font-bold" : "text-xs") + " w-full text-center text-muted-foreground line-clamp-1 transition hover:text-primary hover:underline"}>{en ? en.artist : song.artist}</button>
    </p>
    <button type="button" onClick={onOpen} dir={en ? "ltr" : "rtl"} className="px-1 text-center"><h3 className={(en ? "font-magazine font-extrabold text-[19px]" : "font-extrabold text-[17px]") + " w-full text-center leading-7 line-clamp-1 group-hover:text-primary transition-colors"}>{en ? en.title : song.title}</h3></button>
    {onLike&&<button type="button" aria-label={tx(enMode, "پسندیدن", "Like")} aria-pressed={!!liked} onClick={onLike} className="absolute end-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/45 backdrop-blur transition hover:scale-110"><Heart className={cn("h-5 w-5",liked?"fill-primary text-primary":"text-white")}/></button>}
    </div>
  );
}
