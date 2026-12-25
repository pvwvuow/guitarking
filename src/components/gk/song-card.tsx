"use client";

import { useState } from "react";
import { primaryArtist } from "@/lib/artist-credits";
import { Bot, BookOpen, Heart } from "lucide-react";
import type { SongMeta } from "@/lib/songs-meta";
import { songPoster } from "@/lib/artists";
import { cn } from "@/lib/utils";
import { setGkDrag } from "@/lib/library";
import { homeEn } from "@/lib/home-en";
import { useEnNames } from "@/lib/name-mode";
import { tx, dateEn } from "@/lib/ui-text";
import { songUrl, artistUrl, goArtist } from "@/lib/nav";

/* Poster with graceful fallback (initial letter on brand gradient) */
export function Poster({
  song,
  className,
}: {
  song: SongMeta;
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
      width={640} height={640}
      loading="lazy" decoding="async"
      onError={() => setErrSrc(src)}
      className={className}
    />
  );
}

/* Archive card — modern minimal: a soft white tile with a square
   photo, floating key chip, gentle hover lift and red accents. */
export function SongCard({song,onOpen,delay,liked,onLike,onOpenArtist,}:{song:SongMeta;onOpen:()=>void;delay:number;liked?:boolean;onLike?:()=>void;onOpenArtist?:(n:string)=>void}) {
  const enMode = useEnNames();
  const en = enMode ? homeEn(song) : null;
  return (
    <div draggable title={tx(enMode, "بکش و بنداز تو کتابخانه یا پوشه", "Drag into your library or a playlist")} onDragStart={(e)=>setGkDrag(e,{kind:"song",slug:song.slug})} style={{ transitionDelay: `${delay}s` }} className="group rv relative flex cursor-grab flex-col active:cursor-grabbing">
    <a
      href={songUrl(song.slug)}
      onClick={(e)=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();onOpen();}}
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
            <>
              <span aria-hidden className="pointer-events-none absolute left-0 top-0 h-28 w-28 bg-[radial-gradient(115%_115%_at_0%_0%,color-mix(in_oklab,var(--primary)_96%,transparent)_0%,color-mix(in_oklab,var(--primary)_62%,transparent)_42%,transparent_74%)]" />
              <span dir="ltr" className="gk-overline absolute left-3.5 top-3 text-[9px] font-bold leading-none text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.65),0_0_10px_rgba(0,0,0,0.35)]">
                New
              </span>
            </>
          )}

          {/* key chip — bottom-right, glassy */}
          <span className="absolute bottom-3 right-3 rounded-lg bg-black/55 backdrop-blur-md text-white chord-latin text-xs font-black px-2.5 py-1 ring-1 ring-white/25">
            {song.key}
          </span>
          {/* date — bottom-left on the cover (Mohammad) */}
          {song.dateFa && (
            <span dir={en ? "ltr" : "rtl"} className="absolute bottom-3 left-3 rounded-lg bg-black/55 backdrop-blur-md text-white/90 text-[10px] font-bold px-2 py-1 ring-1 ring-white/20">
              {en ? dateEn(song.dateFa) : song.dateFa}
            </span>
          )}

        </div>

      </div>
    </a>
    <p className="flex justify-center px-1 pt-3 text-center" dir={en ? "ltr" : "rtl"}>
      <a href={artistUrl(song.artist)} draggable title={tx(enMode, "بکش و بنداز تو کتابخانه", "Drag into your library")} onDragStart={(e)=>setGkDrag(e,{kind:"artist",name:primaryArtist(song.artist)})}
        onClick={(e)=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();onOpenArtist?onOpenArtist(primaryArtist(song.artist)):goArtist(song.artist);}}
        className={(en ? "font-magazine-artist text-[11px] font-bold" : "text-xs") + " -my-1.5 block w-full py-1.5 text-center text-muted-foreground line-clamp-1 transition hover:text-primary hover:underline"}>{en ? en.artist : song.artist}</a>
    </p>
    <a href={songUrl(song.slug)} onClick={(e)=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;e.preventDefault();onOpen();}} dir={en ? "ltr" : "rtl"} className="px-1 text-center"><h3 className={(en ? "font-magazine font-extrabold text-[19px]" : "font-extrabold text-[17px]") + " w-full text-center leading-7 line-clamp-1 group-hover:text-primary transition-colors"}>{en ? en.title : song.title}</h3></a>
    {onLike&&<button type="button" aria-label={liked?tx(enMode,`حذف ${song.title} از پسندیده‌ها`,`Remove ${homeEn(song).title} from liked songs`):tx(enMode,`پسندیدن ${song.title}`,`Like ${homeEn(song).title}`)} aria-pressed={!!liked} onClick={onLike} className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-black/45 backdrop-blur transition hover:scale-110"><Heart className={cn("h-5 w-5",liked?"fill-primary text-primary":"text-white")}/></button>}
    </div>
  );
}
