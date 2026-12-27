"use client";

/** Global audio player — one <audio> element for the whole site, owned
    outside React routing, so playback keeps going while the user moves
    between pages (home, chords, blog, another song…). The song sheet
    and the sticky mini-player both subscribe to this store; only they
    re-render on the per-frame clock, not the whole page. */

import { useSyncExternalStore } from "react";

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
}

const VOLUME_KEY = "gk-volume";
const RATE_KEY = "gk-rate";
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
};

const listeners = new Set<() => void>();
let audio: HTMLAudioElement | null = null;
let raf = 0;
let retried = false;

function emit(patch: Partial<PlayerState>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

function loop() {
  if (!audio) return;
  emit({ time: audio.currentTime });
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
    emit({ playing: true, error: false, loading: false });
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(loop);
  });
  a.addEventListener("playing", () => emit({ playing: true, error: false, loading: false }));
  const loadOn=()=>{ if(state.song) emit({loading:true}); };
  a.addEventListener("loadstart",loadOn); a.addEventListener("waiting",loadOn); a.addEventListener("stalled",loadOn);
  a.addEventListener("pause", () => {
    cancelAnimationFrame(raf);
    emit({ playing: false, loading:false, time: a.currentTime });
  });
  a.addEventListener("ended", () => {
    cancelAnimationFrame(raf);
    emit({ playing: false, time: a.currentTime });
  });
  a.addEventListener("seeked", () => emit({ time: a.currentTime }));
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
  emit({ song, playing: false, time: 0, duration: 0, error: false, loading: true });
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
  emit({ song: null, playing: false, time: 0, duration: 0, error: false, loading: false });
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
