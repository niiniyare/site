#!/usr/bin/env node
/**
 * Regenerates the logo exports in public/brand/ from the owner's original
 * artwork in design/source/. Run by hand after the source logo changes:
 *
 *   node scripts/brand-assets.mjs
 *
 * Uses sharp, which Next.js already installs for image optimisation.
 *
 * Both themed variants come from the light-background source, so the two
 * crops line up pixel for pixel and swapping them never shifts the layout:
 *   - white is turned into transparency ("colour to alpha"),
 *   - the "Systems" line and the ribbon mark are masked out of the header crop,
 *   - the dark-surface variant turns the navy lettering white and keeps the
 *     bright blue ribbon, matching the owner's dark artwork.
 */
import { createRequire } from "node:module";

const sharp = createRequire(import.meta.url)("sharp");
const SOURCE = "design/source/logo-light.png";

const { data, info } = await sharp(SOURCE).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const W = info.width;

/** Source-pixel rules: true when a pixel belongs to something other than the wordmark. */
const isMark = (x, y, c) =>
  (x > 1000 && y < 425) || // the looped mark above the "o"
  (x > 1212 && y < 520) || // its lower loop, right of the "o"
  (x > 1090 && y < 500 && Math.max(...c) > 150); // its bright strand where it crosses the navy "o"
const isSystems = (x, y) => x > 715 && (y >= 638 || (x < 990 && y >= 632));

/**
 * Cuts a rectangle out of the source and returns RGBA pixels.
 * @param {{ left: number, top: number, width: number, height: number }} box
 * @param {(x: number, y: number, colour: number[]) => boolean} drop
 * @param {boolean} onDark
 */
function extract(box, drop, onDark) {
  const out = Buffer.alloc(box.width * box.height * 4);
  for (let y = 0; y < box.height; y++) {
    for (let x = 0; x < box.width; x++) {
      const sx = x + box.left;
      const sy = y + box.top;
      const i = (sy * W + sx) * 3;
      const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
      const o = (y * box.width + x) * 4;
      // Colour to alpha against white
      const a = Math.max(255 - r, 255 - g, 255 - b) / 255;
      if (a < 0.02) continue;
      let c = [r, g, b].map((v) => Math.min(255, Math.max(0, 255 - (255 - v) / a)));
      if (drop(sx, sy, c)) continue;
      if (onDark) {
        const v = Math.max(...c) / 255;
        const t = Math.min(1, Math.max(0, (v - 0.45) / 0.4));
        const s = t * t * (3 - 2 * t);
        c = c.map((ch) => 255 * (1 - s) + ch * s);
      }
      out[o] = c[0];
      out[o + 1] = c[1];
      out[o + 2] = c[2];
      out[o + 3] = Math.round(Math.min(1, a * 1.04) * 255);
    }
  }
  return out;
}

async function write(file, box, drop, onDark, height) {
  const raw = extract(box, drop, onDark);
  await sharp(raw, { raw: { width: box.width, height: box.height, channels: 4 } })
    .resize({ height })
    .png({ compressionLevel: 9, palette: false })
    .toFile(`public/brand/${file}`);
  const meta = await sharp(`public/brand/${file}`).metadata();
  console.log(`${file}: ${meta.width}x${meta.height}`);
}

// "Awo" wordmark only, with even padding so no stroke touches the edge.
const header = { left: 140, top: 258, width: 1085, height: 432 };
await write("logo-header-light.png", header, (x, y, c) => isMark(x, y, c) || isSystems(x, y), false, 160);
await write("logo-header-dark.png", header, (x, y, c) => isMark(x, y, c) || isSystems(x, y), true, 160);

// "Awo Systems" lockup without the tagline, for the footer and structured data.
const lockup = { left: 140, top: 258, width: 1210, height: 492 };
await write("logo-light.png", lockup, isMark, false, 200);
await write("logo-dark.png", lockup, isMark, true, 200);
