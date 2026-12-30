#!/usr/bin/env node
/* Manifest PNG icons (192/512 + maskable) generated from the emblem
   at build time (audit 2026-12-22: SVG-only icons fail some install
   prompts). Generated, not committed: snapshot pushes are text-only
   and the emblem is the single source. Proportions mirror
   public/icon.svg (420/512) and public/icon-maskable.svg (360/512
   on #0a0a0a): emblem inside the standard maskable safe zone,
   never touching the edges (480/512 cropped under round masks). Runs as part of build:pages. */
import sharp from "sharp";
import { join } from "path";

const PUB = join(process.cwd(), "public");
const emblem = join(PUB, "emblem.png"); // 512x548

async function make(size, heightFrac, background, out) {
  const h = Math.round(size * heightFrac);
  const w = Math.round((h * 512) / 548);
  const img = await sharp(emblem).resize(w, h).png().toBuffer();
  await sharp({
    create: { width: size, height: size, channels: 4, background },
  })
    .composite([{ input: img, left: Math.round((size - w) / 2), top: Math.round((size - h) / 2) }])
    .png({ compressionLevel: 9, palette: true })
    .toFile(join(PUB, out));
  console.log("icon:", out, `${size}x${size}`);
}

await make(192, 420 / 512, { r: 0, g: 0, b: 0, alpha: 0 }, "icon-192.png");
await make(512, 420 / 512, { r: 0, g: 0, b: 0, alpha: 0 }, "icon-512.png");
await make(512, 360 / 512, { r: 10, g: 10, b: 10, alpha: 1 }, "icon-maskable-512.png");

/* OG share image 1200x630 (audit 2026-12-27): emblem centred on
   brand black with a red base bar, generated at build time. */
{
  const h = 520, w = Math.round((h * 512) / 548);
  const img = await sharp(emblem).resize(w, h).png().toBuffer();
  const bar = await sharp({ create: { width: 1200, height: 12, channels: 4, background: { r: 225, g: 17, b: 17, alpha: 1 } } }).png().toBuffer();
  await sharp({ create: { width: 1200, height: 630, channels: 4, background: { r: 10, g: 10, b: 10, alpha: 1 } } })
    .composite([
      { input: img, left: Math.round((1200 - w) / 2), top: Math.round((630 - h) / 2) },
      { input: bar, left: 0, top: 618 },
    ])
    .png({ compressionLevel: 9 })
    .toFile(join(PUB, "og.png"));
  console.log("icon: og.png 1200x630");
}
