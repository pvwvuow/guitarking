"use client";

import { useState } from "react";
import { Bot, BookOpen, Heart, Play } from "lucide-react";
import type { SongEntry } from "@/lib/songs";
import { songPoster } from "@/lib/artists";
import { cn } from "@/lib/utils";
import { setGkDrag } from "@/lib/library";
import { homeEn } from "@/lib/home-en";

/* Poster with graceful fallback (initial letter on brand gradient) */
export function Poster({
  song,
  className,
}: {
  song: SongEntry;
  className?: string;
}) {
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
        <span className="font-fantasy text-5xl text-white/95">
          {song.title.slice(0, 1)}
        </span>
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

/* Archive card — modern minimal: a soft white tile with a square
   photo, floating key chip, gentle hover lift and red accents. */
export function SongCard({song,onOpen,delay,liked,onLike,onOpenArtist,enNames}:{song:SongEntry;onOpen:()=>void;delay:number;liked?:boolean;onLike?:()=>void;onOpenArtist?:(n:string)=>void;enNames?:boolean}) {
  const en = enNames ? homeEn(song) : null;
  return (
    <div draggable title="بکش و بنداز تو کتابخانه یا پوشه" onDragStart={(e)=>setGkDrag(e,{kind:"song",slug:song.slug})} style={{ transitionDelay: `${delay}s` }} className="group rv relative cursor-grab active:cursor-grabbing">
    <button
      type="button"
      onClick={onOpen}
      className="block w-full text-start"
      aria-label={`دیدن اکورد ${song.title} از ${song.artist}`}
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
              جدید
            </span>
          )}

          {/* key chip — always visible, glassy */}
          <span className="absolute bottom-3 end-3 rounded-lg bg-black/35 backdrop-blur-md text-white chord-latin text-xs font-black px-2.5 py-1 ring-1 ring-white/25">
            {song.key}
          </span>

          {/* red play button */}
          <span className="gk-play absolute bottom-3 start-3 flex h-12 w-12 translate-y-2 items-center justify-center rounded-full opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <Play className="h-6 w-6 fill-white" aria-hidden />
          </span>
        </div>

        {/* body */}
        <div className="px-1 pt-3.5 text-center">
          <p className="flex items-center justify-center gap-2 text-[11px]">
            <span className="rounded-full bg-secondary px-2.5 py-0.5 font-bold text-[var(--gold)]">
              {song.genre}
            </span>
            <span className="text-muted-foreground">{song.dateFa}</span>
          </p>
          <h3 className={en ? "font-magazine font-extrabold text-[19px] leading-7 mt-2 line-clamp-1 group-hover:text-primary transition-colors" : "font-extrabold text-[17px] leading-7 mt-2 line-clamp-1 group-hover:text-primary transition-colors"}>
            {en ? en.title : song.title}
          </h3>
        </div>
      </div>
    </button>
    <p className="px-1 text-center">
      <button type="button" draggable title="بکش و بنداز تو کتابخانه" onDragStart={(e)=>setGkDrag(e,{kind:"artist",name:song.artist})}
        onClick={()=>onOpenArtist?onOpenArtist(song.artist):onOpen()}
        className={en ? "font-magazine-artist text-[10px] font-bold text-muted-foreground line-clamp-1 transition hover:text-primary hover:underline" : "text-xs text-muted-foreground line-clamp-1 transition hover:text-primary hover:underline"}>{en ? en.artist : song.artist}</button>
    </p>
    <button type="button" onClick={onOpen} className="block w-full text-start" aria-label={`دیدن اکورد ${song.title}`}>
      <div><div className="px-1">

          <div className="mt-2.5 flex items-center justify-center">
            <span className="text-[10px] text-muted-foreground inline-flex items-center gap-1.5">
              {song.source === "bot" ? (
                <>
                  <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                    <Bot className="w-3 h-3" aria-hidden />
                  </span>
                  گیتارکینگ
                </>
              ) : (
                <>
                  <span className="w-5 h-5 rounded-full bg-secondary flex items-center justify-center text-[var(--gold)]">
                    <BookOpen className="w-3 h-3" aria-hidden />
                  </span>
                  گیتارکینگ
                </>
              )}
            </span>
            <i
              aria-hidden
              className="w-1.5 h-1.5 bg-primary rotate-45 inline-block opacity-0 group-hover:opacity-100 transition-opacity"
            />
          </div>
        </div>
      </div>
    </button>
    {onLike&&<button type="button" aria-label="پسندیدن" aria-pressed={!!liked} onClick={onLike} className="absolute end-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/45 backdrop-blur transition hover:scale-110"><Heart className={cn("h-5 w-5",liked?"fill-primary text-primary":"text-white")}/></button>}
    </div>
  );
}
