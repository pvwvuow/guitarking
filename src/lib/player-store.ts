"use client";

/** Global audio player — one <audio> element for the whole site, owned
    outside React routing, so playback keeps going while the user moves
    between pages (home, chords, blog, another song…). The song sheet
    and the sticky mini-player both subscribe to this store; only they
    re-render on the per-frame clock, not the whole page. */

import { useEffect, useState, useSyncExternalStore } from "react";

export interface PlayerSong {
  slug: string;
  title: string;
  artist: string;
  titleEn: string;
  artistEn: string;
  poster: string;
  audio: string;
}

export interface PlayerState {
  song: PlayerSong | null;
  playing: boolean;
  time: number;
  duration: number;
  volume: number;
  muted: boolean;
  rate: number;
  error: boolean;
  loading: boolean;
  /** epoch ms when playback last paused (null while playing / no song) */
  pausedAt: number | null;
}

const VOLUME_KEY = "gk-volume";
const RATE_KEY = "gk-rate";
const PLAYER_KEY = "gk-player-state";
/** Paused this long -> the nav Home slot becomes Home again
    (Mohammad 2026-12-27: while PLAYING the slot always stays
    pause/play; 60s paused returns Home, swipe-up still works). */
export const LONG_PAUSE_MS = 60_000;
export const PLAYER_RATES = [1, 0.75, 0.5, 1.25];

let state: PlayerState = {
  song: null,
  playing: false,
  time: 0,
  duration: 0,
  volume: 1,
  muted: false,
  rate: 1,
  error: false,
  loading: false,
  pausedAt: null,
};

const listeners = new Set<() => void>();
let audio: HTMLAudioElement | null = null;
let raf = 0;
let retried = false;

function emit(patch: Partial<PlayerState>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

/* Persistence (gk-v154, Mohammad: «ریلود می‌کنم یا اپ رو می‌بندم
   دوباره میام، موزیک بسته شده؛ نباید بسته بشه، باید پشت نویگیشن
   بار حالت هاید بمونه»): song + position + paused-since survive
   reload / app close in localStorage (PWA included). Restored
   paused behind the nav, never autoplayed. */
let lastSave = 0;
function savePlayer(force = false) {
  if (!state.song) return;
  const now = Date.now();
  if (!force && now - lastSave < 2000) return;
  lastSave = now;
  try {
    window.localStorage.setItem(PLAYER_KEY, JSON.stringify({
      song: state.song,
      time: audio ? audio.currentTime : state.time,
      duration: state.duration,
      playing: state.playing,
      pausedAt: state.pausedAt,
      savedAt: now,
    }));
  } catch { /* private mode */ }
}
function clearSavedPlayer() {
  try { window.localStorage.removeItem(PLAYER_KEY); } catch { /* private mode */ }
}
export interface SavedPlayer {
  song: PlayerSong; time: number; duration: number;
  pausedAt: number; savedAt: number;
}
export function readSavedPlayer(): SavedPlayer | null {
  try {
    const raw = window.localStorage.getItem(PLAYER_KEY);
    if (!raw) return null;
    const d = JSON.parse(raw);
    const song = d?.song;
    if (!song || typeof song.slug !== "string" || typeof song.audio !== "string" || !song.audio) return null;
    const time = Number(d.time), duration = Number(d.duration);
    return {
      song,
      time: Number.isFinite(time) && time > 0 ? time : 0,
      duration: Number.isFinite(duration) && duration > 0 ? duration : 0,
      // was playing when the app closed -> paused since it was saved
      pausedAt: Number(d.pausedAt) > 0 ? Number(d.pausedAt) : (Number(d.savedAt) > 0 ? Number(d.savedAt) : Date.now()),
      savedAt: Number(d.savedAt) || Date.now(),
    };
  } catch { return null; }
}
/** Restore a saved song paused at its position (no autoplay). */
export function playerRestore(saved: SavedPlayer) {
  if (state.song) return;
  const a = ensureAudio();
  retried = false;
  emit({ song: saved.song, playing: false, time: saved.time, duration: saved.duration, error: false, loading: false, pausedAt: saved.pausedAt });
  a.preload = "metadata";
  a.src = saved.song.audio;
  a.volume = state.volume; a.muted = state.muted; a.playbackRate = state.rate;
  const seek = () => {
    try {
      const dur = Number.isFinite(a.duration) && a.duration > 0 ? a.duration : saved.duration;
      a.currentTime = dur > 0 ? Math.min(saved.time, Math.max(0, dur - 0.25)) : saved.time;
    } catch { /* not seekable yet; play() retry path handles it */ }
    emit({ time: a.currentTime, duration: Number.isFinite(a.duration) ? a.duration : saved.duration });
  };
  if (a.readyState >= 1) seek();
  else a.addEventListener("loadedmetadata", seek, { once: true });
}

function loop() {
  if (!audio) return;
  emit({ time: audio.currentTime });
  savePlayer();
  if (!audio.paused && !audio.ended) raf = requestAnimationFrame(loop);
}

function ensureAudio(): HTMLAudioElement {
  if (audio) return audio;
  const a = document.createElement("audio");
  a.preload = "auto";
  try {
    const raw = window.localStorage.getItem(VOLUME_KEY);
    const v = raw === null ? NaN : Number(raw);
    if (Number.isFinite(v) && v >= 0 && v <= 1) state = { ...state, volume: v };
  } catch {
    /* private mode */
  }
  try {
    const r = Number(window.localStorage.getItem(RATE_KEY));
    if (PLAYER_RATES.includes(r)) state = { ...state, rate: r };
  } catch { /* private mode */ }
  a.volume = state.volume;
  a.muted = state.muted;
  a.playbackRate = state.rate;
  a.addEventListener("play", () => {
    emit({ playing: true, error: false, loading: false, pausedAt: null });
    savePlayer(true);
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
  });
  a.addEventListener("playing", () => emit({ playing: true, error: false, loading: false }));
  const loadOn=()=>{ if(state.song) emit({loading:true}); };
  a.addEventListener("loadstart",loadOn); a.addEventListener("waiting",loadOn); a.addEventListener("stalled",loadOn);
  a.addEventListener("pause", () => {
    cancelAnimationFrame(raf);
    /* a load failure also fires pause with currentTime 0 — never let
       it overwrite a restored position / paused-since (gk-v154) */
    if (a.error) { emit({ playing: false, loading: false }); return; }
    if (!a.ended) {
      emit({ playing: false, loading:false, time: a.currentTime, pausedAt: Date.now() });
      savePlayer(true);
    }
  });
  a.addEventListener("ended", () => {
    cancelAnimationFrame(raf);
    emit({ playing: false, time: a.currentTime, pausedAt: Date.now() });
    clearSavedPlayer(); // finished song does not come back on reload
  });
  a.addEventListener("seeked", () => { emit({ time: a.currentTime }); savePlayer(true); });
  const saveOnHide = () => savePlayer(true);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") saveOnHide(); });
  window.addEventListener("pagehide", saveOnHide);
  const meta = () =>
    emit({ duration: Number.isFinite(a.duration) ? a.duration : 0 });
  a.addEventListener("loadedmetadata", meta);
  a.addEventListener("durationchange", meta);
  a.addEventListener("canplay", () => emit({ error: false, loading:false }));
  a.addEventListener("error", () => {
    // only a real network/format failure counts — an aborted load
    // (switching songs mid-load) also fires error on some browsers
    if (state.song && a.networkState === HTMLMediaElement.NETWORK_NO_SOURCE)
      emit({ error: true, playing: false });
  });
  audio = a;
  return a;
}

async function playWithRetry(a: HTMLAudioElement) {
  try {
    await a.play();
    retried = false;
    emit({ error: false });
  } catch (err) {
    // AbortError = play() interrupted by pause()/load() — not a failure
    if ((err as Error)?.name === "AbortError") return;
    if (!retried) {
      // one clean retry: some hosts (attachment disposition, slow CDN)
      // fail the first attempt and succeed after a reload
      retried = true;
      try {
        const t = a.currentTime;
        a.load();
        if (t > 0) a.currentTime = t;
        await a.play();
        emit({ error: false });
        return;
      } catch (err2) {
        if ((err2 as Error)?.name === "AbortError") return;
      }
    }
    emit({ error: true, playing: false });
  }
}

/** Play this song, or pause/resume if it is already the current one. */
export function playerToggleSong(song: PlayerSong) {
  const a = ensureAudio();
  if (state.song?.slug === song.slug) {
    if (a.paused) void playWithRetry(a);
    else a.pause();
    return;
  }
  retried = false;
  emit({ song, playing: false, time: 0, duration: 0, error: false, loading: true, pausedAt: null });
  savePlayer(true);
  a.src = song.audio;
  a.volume = state.volume;
  a.muted = state.muted;
  a.playbackRate = state.rate;
  void playWithRetry(a);
}

export function playerToggle() {
  const a = ensureAudio();
  if (!state.song) return;
  if (a.paused) void playWithRetry(a);
  else a.pause();
}

export function playerSeek(sec: number) {
  const a = ensureAudio();
  if (!Number.isFinite(sec)) return;
  const clamped = Math.max(
    0,
    Number.isFinite(a.duration) && a.duration > 0
      ? Math.min(sec, a.duration)
      : sec
  );
  a.currentTime = clamped;
  emit({ time: clamped });
}

export function playerSetVolume(v: number) {
  const c = Math.max(0, Math.min(1, v));
  const a = ensureAudio();
  a.volume = c;
  if (c > 0) a.muted = false;
  emit({ volume: c, muted: c > 0 ? false : state.muted });
  try {
    window.localStorage.setItem(VOLUME_KEY, String(c));
  } catch {
    /* private mode */
  }
}

export function playerToggleMute() {
  const a = ensureAudio();
  a.muted = !state.muted;
  emit({ muted: a.muted });
}

export function playerCycleRate() {
  const a = ensureAudio();
  const i = PLAYER_RATES.indexOf(state.rate);
  const rate = PLAYER_RATES[(i + 1) % PLAYER_RATES.length];
  a.playbackRate = rate;
  emit({ rate });
  try { window.localStorage.setItem(RATE_KEY, String(rate)); } catch { /* private mode */ }
}

/** Stop playback and hide the mini-player. */
export function playerClose() {
  if (audio) {
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
  }
  cancelAnimationFrame(raf);
  clearSavedPlayer();
  emit({ song: null, playing: false, time: 0, duration: 0, error: false, loading: false, pausedAt: null });
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

export function usePlayer(): PlayerState {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => state
  );
}

/** Boolean-only selector: page nav shape depends on a song existing,
    but must not re-render on the per-frame clock. */
export function usePlayerHasSong(): boolean {
  return useSyncExternalStore(
    (fn) => { listeners.add(fn); return () => { listeners.delete(fn); }; },
    () => state.song !== null,
    () => false,
  );
}

/** True once the current song has been paused for LONG_PAUSE_MS.
    Playing always returns false (slot stays pause/play). */
export function usePlayerLongPaused(): boolean {
  const key = useSyncExternalStore(
    subscribe,
    () => `${state.playing ? 1 : 0}:${state.pausedAt ?? 0}:${state.song?.slug ?? ""}`,
    () => "0:0:",
  );
  const [, setTick] = useState(0);
  const [playingStr, pausedAtStr, slug] = key.split(":");
  const pausedAt = Number(pausedAtStr) || 0;
  const longPaused = !!slug && playingStr === "0" && pausedAt > 0 && Date.now() - pausedAt >= LONG_PAUSE_MS;
  useEffect(() => {
    if (!slug || playingStr !== "0" || !pausedAt || longPaused) return;
    const t = window.setTimeout(() => setTick((n) => n + 1), Math.max(0, pausedAt + LONG_PAUSE_MS - Date.now()) + 50);
    return () => window.clearTimeout(t);
  }, [slug, playingStr, pausedAt, longPaused]);
  return longPaused;
}
