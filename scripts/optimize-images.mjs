/**
 * Pre-generates resized, compressed WebP copies of every image in public/assets
 * into public/_img, so the static export (Cloudflare Workers) serves small,
 * right-sized images without a runtime image optimiser.
 *
 *   public/assets/ventures/byten.webp → public/_img/ventures/byten-640.webp, -1080, …
 *
 * Runs automatically before `npm run dev` and `npm run build`.
 */
import { readdir, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { IMAGE_WIDTHS, IMAGE_QUALITY, OUT_DIR } from "../lib/image-config.mjs";

const SRC = path.resolve("public/assets");
const OUT = path.resolve("public", OUT_DIR);
const EXT = /\.(webp|png|jpe?g|avif)$/i;

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (EXT.test(e.name)) yield p;
  }
}

let made = 0, skipped = 0, bytesIn = 0, bytesOut = 0;
for await (const file of walk(SRC)) {
  const rel = path.relative(SRC, file).replace(EXT, "");
  const srcStat = await stat(file);
  bytesIn += srcStat.size;
  for (const w of IMAGE_WIDTHS) {
    const out = path.join(OUT, `${rel}-${w}.webp`);
    try {
      const o = await stat(out);
      if (o.mtimeMs >= srcStat.mtimeMs) { skipped++; bytesOut += o.size; continue; } // up to date
    } catch {}
    await mkdir(path.dirname(out), { recursive: true });
    const info = await sharp(file)
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: IMAGE_QUALITY, effort: 6, alphaQuality: 90, smartSubsample: true })
      .toFile(out);
    bytesOut += info.size;
    made++;
  }
}
console.log(
  `[images] ${made} generated, ${skipped} up to date → public/${OUT_DIR} ` +
    `(sources ${(bytesIn / 1024).toFixed(0)} KB, variants ${(bytesOut / 1024).toFixed(0)} KB total)`,
);
