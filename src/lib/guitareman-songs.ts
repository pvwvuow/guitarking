/* GuitareMan archive import (Mohammad, 2026-12-18).
   Source: https://guitareman.rzb.ir/ — chord sheets credited «گیتارمن»
   under every sheet, with a tribute profile at #/post/guitareman.
   Batches land here as gm<postId> slugs after OCR + editorial review
   (docs/EDITORIAL.md), deduped against the existing catalogue.
   Manifest: ~/workspace/guitarking-guitareman/MANIFEST.md */
import type { SongEntry } from "./songs";

export const GUITAREMAN_EN: Record<string, { title: string; artist: string }> = {};

export const GUITAREMAN_SONGS: SongEntry[] = [];
