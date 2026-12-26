"use client";

import { useState } from "react";
import { primaryArtist } from "@/lib/artist-credits";
import { songPath } from "@/lib/song-paths";
import { ArrowLeft, ArrowRight, Clock3 } from "lucide-react";
import { POSTS, type Post } from "@/lib/posts";
import { SONGS, type SongEntry } from "@/lib/songs";
import { groupByArtist } from "./artists-view";
import { Ornament } from "./ornament";
import { cn } from "@/lib/utils";
import { homeEn, homeArtistEn } from "@/lib/home-en";
import { useEnNames } from "@/lib/name-mode";
import { tx, dateEn } from "@/lib/ui-text";
import { goSong, gkGo, artistUrl, goArtist } from "@/lib/nav";

/* post kind is a UI category chip, so it translates; post title/body stay Persian */
const kindEn = (k: Post["kind"]) => (k === "خبر" ? "News" : k === "آموزش" ? "Tutorial" : k === "یادبود" ? "Tribute" : k);

/* ── blog index · modern card list + artists directory ────────────── */

export function BlogView({
  onOpen,
  onOpenSong,
  onBack,
}: {
  onOpen: (slug: string) => void;
  onOpenSong?: (slug: string) => void;
  onBack: () => void;
}) {
  const enMode = useEnNames();
  const groups = groupByArtist(SONGS);
  const [shown, setShown] = useState(12);

  /* blog feed = chord sheets (category «اکوردها») + editorial posts,
     chords first like the newest entries */
  const items: Array<
    | { kind: "song"; song: SongEntry }
    | { kind: "post"; post: Post }
  > = [
    ...SONGS.map((song) => ({ kind: "song" as const, song })),
    ...POSTS.map((post) => ({ kind: "post" as const, post })),
  ];

  return (
    <div className="w-full max-w-5xl mx-auto px-4 pb-20">
      <button
        type="button"
        onClick={onBack}
        className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
      >
        <ArrowRight className="w-4 h-4" aria-hidden />
        {tx(enMode, "بازگشت به خانه", "Back to home")}
      </button>

      <header className="mt-8 text-center rv on">
        <p className="gk-overline text-[10px] text-[var(--gold)]">
          Guitar King Blog
        </p>
        <h1 className="font-fantasy text-4xl sm:text-5xl mt-2">{tx(enMode, "وبلاگ گیتار کینگ", "Guitar King Blog")}</h1>
        <div className="gk-titlebar mx-auto mt-3" aria-hidden />
        <p className="text-muted-foreground mt-3 max-w-xl mx-auto leading-8">
          {tx(enMode, "آموزش‌های گیتار، خبرهای سایت و پشت‌صحنه‌ی گیتارکینگ.", "Guitar tutorials, site news and behind the scenes at GuitarKing.")}
        </p>
      </header>

      {/* posts + singers index — the list lives on the right, sticks while scrolling */}
      <div className="mt-8 flex flex-col gap-8 lg:mt-10 lg:flex-row-reverse lg:items-start lg:gap-10">
        <div className="min-w-0 flex-1 rv on">
          <a href="/blog/guitareman/" onClick={(e)=>{e.preventDefault();gkGo("/blog/guitareman/");}} className="group mb-4 flex items-center gap-4 rounded-2xl bg-foreground/[0.04] p-5 transition hover:bg-foreground/[0.07]">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xl" aria-hidden>🎸</span>
            <span className="min-w-0">
              <span className="block text-[11px] font-bold text-primary">{tx(enMode, "یادبود", "Tribute")}</span>
              <span className="block truncate font-extrabold leading-7 group-hover:text-primary">{tx(enMode, "گیتارمن؛ هم‌دوره‌ی قدیمی گیتارکینگ", "GuitareMan, our old contemporary")}</span>
              <span className="block truncate text-sm text-muted-foreground">{tx(enMode, "یادی از حامد جعفری و آرشیو ۱٬۰۹۶ برگه‌ی آکورد گیتارمن", "Remembering Hamed Jafari and the 1,096-sheet GuitareMan archive")}</span>
            </span>
          </a>
          {/* feed — chord sheets + posts, newest first */}
          <div className="space-y-4">
            {items.slice(0, shown).map((it, i) =>
              it.kind === "song" ? (
                <SongPostRow
                  key={it.song.slug}
                  song={it.song}
                  index={i + 1}
                  onOpen={
                    onOpenSong
                      ? () => onOpenSong(it.song.slug)
                      : () =>
                          goSong(it.song.slug)
                  }
                />
              ) : (
                <PostRow
                  key={it.post.slug}
                  post={it.post}
                  index={i + 1}
                  onOpen={() => onOpen(it.post.slug)}
                />
              )
            )}
          </div>
          {items.length>shown&&<div className="mt-8 text-center"><button onClick={()=>setShown(n=>n+12)} className="gk-btn gk-btn-red">{tx(enMode, "نمایش بیشتر", "Show more")}</button></div>}
          <Ornament className="mt-10" />
        </div>

        <aside className="order-first w-full shrink-0 self-start lg:order-none lg:w-60 xl:w-72 lg:sticky lg:top-24 rv on">
          <ArtistsSidebar groups={groups} />
        </aside>
      </div>
    </div>
  );
}

/* ── singers index sidebar — one column of names, always in reach ───── */

export function ArtistsSidebar({
  groups,
}: {
  groups: ReturnType<typeof groupByArtist>;
}) {
  const enMode = useEnNames();
  const [shownArtists, setShownArtists] = useState(24);
  return (
    <nav
      aria-label={tx(enMode, "فهرست خواننده‌ها", "Artists index")}
      className="rounded-2xl bg-foreground/[0.04] p-4 sm:p-5"
    >
      <p className="gk-overline text-[10px] text-[var(--gold)]">
        Artists Index
      </p>
      <h2 className="font-fantasy text-2xl leading-relaxed mt-1.5">
        {tx(enMode, "فهرست خواننده‌ها", "Artists")}
      </h2>
      <p className="text-[11px] text-muted-foreground mt-1">
        {enMode ? <><span className="chord-latin font-bold">{groups.length}</span> singers · alphabetical</> : <><span className="chord-latin font-bold">{groups.length}</span> خواننده · به ترتیب الفبا</>}
      </p>

      {/* one simple column · names only */}
      <ul className="mt-3 grid max-h-64 grid-cols-2 gap-x-4 overflow-y-auto overscroll-contain border-t border-border/60 ps-1 lg:mt-4 lg:block lg:max-h-none lg:overflow-visible lg:divide-y lg:divide-border/60 lg:ps-0">
        {groups.slice(0, shownArtists).map((g) => (
          <li key={g.name}>
            <a
              href={artistUrl(g.name)}
              onClick={(e)=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.button!==0)return;e.preventDefault();goArtist(g.name);}}
              aria-label={enMode ? `View chord sheets by ${homeArtistEn(g.name)}` : `دیدن برگه‌های ${g.name}`}
              className="group flex min-h-11 items-center gap-2 py-2 lg:gap-2.5 lg:py-2.5"
            >
              <span className={(enMode?"font-magazine ":"")+"flex-1 truncate text-sm font-bold leading-6 group-hover:text-primary transition-colors"}>
                {enMode?homeArtistEn(g.name):g.name}
              </span>
              <span
                className="shrink-0 chord-latin text-[10px] font-bold text-muted-foreground group-hover:text-primary transition-colors"
                aria-hidden
              >
                {g.songs.length}
              </span>
              <ArrowLeft
                className="hidden w-3.5 h-3.5 shrink-0 text-muted-foreground group-hover:text-primary group-hover:-translate-x-0.5 transition-all lg:block"
                aria-hidden
              />
            </a>
          </li>
        ))}
      {groups.length > shownArtists && (
        <button type="button" onClick={() => setShownArtists((n) => n + 48)} className="mt-3 text-sm font-bold text-muted-foreground transition hover:text-primary hover:underline">
          {tx(enMode, `نمایش خواننده‌های بیشتر (${groups.length - shownArtists} تای دیگه)`, `Show more singers (${groups.length - shownArtists} more)`)}
        </button>
      )}
      </ul>
    </nav>
  );
}

/* one chord-sheet card in the blog feed — category «اکوردها» */
export function SongPostRow({
  song,
  onOpen,
  index,
}: {
  song: SongEntry;
  onOpen: () => void;
  index?: number;
}) {
  const enMode = useEnNames();
  return (
    <article
      onClick={onOpen}
      className="group w-full cursor-pointer text-start rounded-2xl bg-foreground/[0.04] p-5 sm:p-6 transition hover:bg-foreground/[0.07]"
    >
      <div className="flex gap-4 sm:gap-5">
        {typeof index === "number" && (
          <span
            className="chord-latin shrink-0 w-10 h-10 rounded-xl bg-primary/10 text-primary group-hover:bg-foreground/15 font-black text-sm flex items-center justify-center transition-colors duration-300"
            aria-hidden
          >
            {String(index).padStart(2, "0")}
          </span>
        )}
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-muted-foreground">
            <span className="bg-primary text-primary-foreground rounded-full text-[10px] font-bold px-2.5 py-0.5">
              {tx(enMode, "اکوردها", "Chords")}
            </span>
            {enMode ? dateEn(song.dateFa) : song.dateFa}
            <i className="w-1 h-1 bg-[var(--gold)] rotate-45 inline-block" aria-hidden />
            <a href={artistUrl(song.artist)} onClick={(e)=>{e.stopPropagation();if(e.metaKey||e.ctrlKey||e.shiftKey||e.button!==0)return;e.preventDefault();goArtist(song.artist);}}
              className={(enMode?"font-magazine-artist text-[10px] ":"")+"inline-flex items-center gap-1 font-bold transition hover:text-primary hover:underline"}>{enMode?homeEn(song).artist:song.artist}</a>
            <i className="w-1 h-1 bg-[var(--gold)] rotate-45 inline-block" aria-hidden />
            <span className="inline-flex items-center gap-1">
              {tx(enMode, "گام", "Key")} <b className="chord-latin">{song.key}</b>
            </span>
          </p>
          <h2 className="font-extrabold text-xl sm:text-[22px] leading-8 mt-2 group-hover:text-primary transition-colors">
            <button type="button" onClick={(e)=>{e.stopPropagation();onOpen();}} className="text-start">{enMode ? `"${homeEn(song).title}" Chords` : `اکورد «${song.title}»`}</button>
          </h2>
          <p className="text-sm text-muted-foreground leading-7 mt-1 line-clamp-2">
            {song.description}
          </p>
          <span className="inline-flex items-center gap-2 text-[13px] font-bold text-primary mt-3">
            {tx(enMode, "دیدن برگه‌ی اکورد", "View chord sheet")}
            <ArrowLeft
              className="w-4 h-4 transition-transform group-hover:-translate-x-1"
              aria-hidden
            />
          </span>
        </div>
      </div>
    </article>
  );
}

/* one post card — index number, kind chip, title, excerpt, arrow */
export function PostRow({
  post,
  onOpen,
  index,
}: {
  post: Post;
  onOpen: () => void;
  index?: number;
}) {
  const enMode = useEnNames();
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group w-full text-start rounded-2xl bg-foreground/[0.04] p-5 sm:p-6 transition hover:bg-foreground/[0.07]"
    >
      <article className="flex gap-4 sm:gap-5">
        {typeof index === "number" && (
          <span
            className="chord-latin shrink-0 w-10 h-10 rounded-xl bg-secondary text-muted-foreground group-hover:bg-foreground/15 font-black text-sm flex items-center justify-center transition-colors duration-300"
            aria-hidden
          >
            {String(index).padStart(2, "0")}
          </span>
        )}
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-muted-foreground">
            <span
              className={cnKind(post.kind) + " rounded-full text-[10px] font-bold px-2.5 py-0.5"}
            >
              {enMode ? kindEn(post.kind) : post.kind}
            </span>
            {enMode ? dateEn(post.dateFa) : post.dateFa}
            <i className="w-1 h-1 bg-[var(--gold)] rotate-45 inline-block" aria-hidden />
            <span className="inline-flex items-center gap-1">
              <Clock3 className="w-3.5 h-3.5" aria-hidden />
              <span className="chord-latin">{post.minutes}</span> {tx(enMode, "دقیقه خواندن", "min read")}
            </span>
          </p>
          <h2 className="font-extrabold text-xl sm:text-[22px] leading-8 mt-2 group-hover:text-primary transition-colors">
            {post.title}
          </h2>
          <p className="text-sm text-muted-foreground leading-7 mt-1 line-clamp-2">
            {post.excerpt}
          </p>
          <span className="inline-flex items-center gap-2 text-[13px] font-bold text-primary mt-3">
            {tx(enMode, "ادامه‌ی مطلب", "Read more")}
            <ArrowLeft
              className="w-4 h-4 transition-transform group-hover:-translate-x-1"
              aria-hidden
            />
          </span>
        </div>
      </article>
    </button>
  );
}

function cnKind(kind: Post["kind"]) {
  return kind === "خبر"
    ? "bg-primary text-primary-foreground"
    : "bg-[oklch(0.72_0.1_62/0.14)] text-[var(--gold)]";
}

/* ── single post ────────────────────────────────────────────────────── */

export function PostView({
  post,
  onBack,
}: {
  post: Post;
  onBack: () => void;
}) {
  const enMode = useEnNames();
  const groups = groupByArtist(SONGS);
  const [shown, setShown] = useState(12);

  return (
    <div className="w-full max-w-5xl mx-auto px-4 pb-16">
      <button
        type="button"
        onClick={onBack}
        className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
      >
        <ArrowRight className="w-4 h-4" aria-hidden />
        {tx(enMode, "بازگشت به وبلاگ", "Back to blog")}
      </button>

      {/* article + singers index on the right, in reach while reading */}
      <div className="flex flex-col gap-8 lg:flex-row-reverse lg:items-start lg:gap-10">
        <article dir="rtl" className="min-w-0 flex-1">

      <header className="mt-8 rv on">
        <p className="flex items-center gap-2 text-[11px] text-muted-foreground">
          <span
            className={cnKind(post.kind) + " rounded-full text-[10px] font-bold px-2.5 py-1"}
          >
            {enMode ? kindEn(post.kind) : post.kind}
          </span>
          {enMode ? dateEn(post.dateFa) : post.dateFa}
          <i className="w-1 h-1 bg-[var(--gold)] rotate-45 inline-block" aria-hidden />
          <span className="inline-flex items-center gap-1">
            <Clock3 className="w-3.5 h-3.5" aria-hidden />
            <span className="chord-latin">{post.minutes}</span> {tx(enMode, "دقیقه خواندن", "min read")}
          </span>
        </p>
        <h1 className="font-fantasy text-3xl sm:text-4xl leading-[1.9] mt-3">
          {post.title}
        </h1>
        <div className="gk-titlebar mt-2" aria-hidden />
      </header>

      {post.cover && (
        <div className="mt-8 rounded-2xl overflow-hidden ring-1 ring-foreground/10 shadow-xl shadow-foreground/15">
          <img src={post.cover} alt="" className="w-full aspect-[16/9] object-cover" />
        </div>
      )}

      <div className="mt-8 space-y-5">
        {post.body.map((para, i) => (
          <p key={i} className="leading-9 text-[15px] text-foreground/90">
            {para}
          </p>
        ))}
      </div>

      {/* CTA card */}
      <footer className="mt-12 rounded-3xl bg-foreground/[0.04] p-7 text-center">
        <p className="font-fantasy text-2xl">{tx(enMode, "آماده‌ای آهنگ بعدی را بزنی؟", "Ready to play your next song?")}</p>
        <p className="text-sm text-muted-foreground mt-2 leading-7">
          {tx(enMode, "از آرشیو اکوردها یک آهنگ بردار و بزن.", "Pick a song from the chord archive and play it.")}
        </p>
        <div className="flex flex-wrap gap-3 justify-center mt-5">
          <a
            href="#/chords"
            className="gk-btn gk-btn-red text-sm px-6 py-2.5"
          >
            {tx(enMode, "آرشیو اکوردها", "Chord archive")}
          </a>
        </div>
      </footer>
        </article>

        <aside className="order-first w-full shrink-0 self-start lg:order-none lg:w-60 xl:w-72 lg:sticky lg:top-24">
          <ArtistsSidebar groups={groups} />
        </aside>
      </div>
    </div>
  );
}
