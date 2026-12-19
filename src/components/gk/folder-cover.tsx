"use client";

import { ListMusic } from "lucide-react";
import { getSongMeta as getSong, type SongMeta } from "@/lib/songs-meta";
import type { GkFolder } from "@/lib/library";
import { songPoster } from "@/lib/artists";
import { cn } from "@/lib/utils";

export function FolderCover({
  folder,
  className,
  iconClassName,
}: {
  folder: GkFolder;
  className?: string;
  iconClassName?: string;
}) {
  const posters = folder.songs.map(getSong).filter(Boolean).slice(0, 4) as SongMeta[];
  if (posters.length >= 4) {
    return (
      <span className={cn("grid shrink-0 grid-cols-2 grid-rows-2 overflow-hidden bg-foreground/10", className)} aria-hidden>
        {posters.map((s) => (
          <img key={s.slug} src={songPoster(s)} alt="" loading="lazy" decoding="async" className="block h-full min-h-0 w-full min-w-0 object-cover" />
        ))}
      </span>
    );
  }
  if (posters[0]) {
    return <img src={songPoster(posters[0])} alt="" loading="lazy" decoding="async" className={cn("shrink-0 object-cover", className)} />;
  }
  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center bg-gradient-to-br from-foreground/25 to-foreground/5",
        className
      )}
      aria-hidden
    >
      <ListMusic className={cn("text-muted-foreground", iconClassName ?? "h-7 w-7")} />
    </span>
  );
}

