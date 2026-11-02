/**
 * Darna Concept — media pipeline
 * ------------------------------------------------------------
 * Downloads the temporary, licence-free photography used by the prototype
 * and assembles the cinematic hero loop locally with FFmpeg.
 *
 * All photography: Unsplash (Unsplash License — free for commercial use,
 * no attribution required). See CREDITS.md for the source list.
 *
 * Run with:  npm run media
 *
 * Every asset is replaceable:
 *  - swap a `photo` id below, or
 *  - drop your own file into public/images / public/media and keep the
 *    same filename. No component changes are required.
 */
import { mkdir, writeFile, access, stat } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
import ffmpegPath from "ffmpeg-static";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const imagesDir = path.join(root, "public", "images");
const mediaDir = path.join(root, "public", "media");
const tmpDir = path.join(root, ".media-cache");

const unsplash = (id, { w, h, q = 78, fm = "webp", crop = "entropy" }) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&crop=${crop}&w=${w}&h=${h}&q=${q}&fm=${fm}`;

/* ------------------------------------------------------------------ */
/* 1. Page imagery                                                     */
/* ------------------------------------------------------------------ */

const photos = {
  heroStill1: "1782939355626-8df602c595fb", // moroccan-inspired living room
  heroStill2: "1631679706909-1844bbd07221", // calm living room with mirror
  heroStill3: "1597696929736-6d13bed8e6a8", // ceramic vases, neutral tones
  heroStill4: "1586718520704-f7f9db04b8c0", // sunlit table setting
  heroStill5: "1748183781742-a2473d27a763", // light wood kitchen
  promoDecor: "1771577067936-680c2f795e5f",
  promoTable: "1586718520704-f7f9db04b8c0",
  promoKitchen: "1560185127-2d06c6d08d3d",
  catDecor: "1781032392300-ed3bdf78ef4c",
  catTable: "1579101403194-24b242aa56e2",
  catKitchenTools: "1777499455349-724b6605d0af",
  catAppliances: "1766431066919-9c11fbb6d3da",
  catStorage: "1774578341766-081a4996a067",
  catEssentials: "1731323772647-2adc1d264dd7",
  productCeramicSet: "1551892974-bbb8a5216e07",
  productVase: "1613424777445-f93a2a48e285",
  productBowls: "1572003414130-d1b4632a0d73",
  productTray: "1643408582028-afd16c629907",
  productLantern: "1786437548087-3ff73341a247",
  productWooden: "1773609688714-2f6354ae4f3c",
  productGlasses: "1690715455230-d3aafc7bec00",
  productMug: "1600525517253-e7b1fd63d4f3",
  aboutCraft: "1595351298020-038700609878",
  aboutDetail: "1610701596061-2ecf227e85b2",
  editorialRiad: "1758621668597-8e2e30bf7039",
};

const targets = [
  { key: "heroStill1", file: "hero-poster.webp", w: 1920, h: 1080, poster: true },
  { key: "heroStill1", file: "hero-poster-mobile.webp", w: 1080, h: 1620, poster: true },
  { key: "promoDecor", file: "promo-decor.webp", w: 1800, h: 1200 },
  { key: "promoTable", file: "promo-table.webp", w: 1800, h: 1200 },
  { key: "promoKitchen", file: "promo-kitchen.webp", w: 1800, h: 1200 },
  { key: "catDecor", file: "category-decor.webp", w: 900, h: 1200 },
  { key: "catTable", file: "category-table.webp", w: 900, h: 1200 },
  { key: "catKitchenTools", file: "category-kitchen-tools.webp", w: 900, h: 1200 },
  { key: "catAppliances", file: "category-appliances.webp", w: 900, h: 1200 },
  { key: "catStorage", file: "category-storage.webp", w: 900, h: 1200 },
  { key: "catEssentials", file: "category-essentials.webp", w: 900, h: 1200 },
  { key: "productCeramicSet", file: "product-ceramic-set.webp", w: 900, h: 1125 },
  { key: "productVase", file: "product-vase.webp", w: 900, h: 1125 },
  { key: "productBowls", file: "product-bowls.webp", w: 900, h: 1125 },
  { key: "productTray", file: "product-tray.webp", w: 900, h: 1125 },
  { key: "productLantern", file: "product-lantern.webp", w: 900, h: 1125 },
  { key: "productWooden", file: "product-wooden.webp", w: 900, h: 1125 },
  { key: "productGlasses", file: "product-glasses.webp", w: 900, h: 1125 },
  { key: "productMug", file: "product-mug.webp", w: 900, h: 1125 },
  { key: "aboutCraft", file: "about-craft.webp", w: 1000, h: 1300 },
  { key: "aboutDetail", file: "about-detail.webp", w: 800, h: 900 },
  { key: "editorialRiad", file: "editorial-riad.webp", w: 1920, h: 1100 },
];

/* ------------------------------------------------------------------ */
/* 2. Helpers                                                          */
/* ------------------------------------------------------------------ */

const exists = (p) =>
  access(p)
    .then(() => true)
    .catch(() => false);

async function download(url, dest, { force = false } = {}) {
  if (!force && (await exists(dest)) && (await stat(dest)).size > 20_000) {
    return { skipped: true, size: (await stat(dest)).size };
  }
  const res = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; DarnaConceptPrototype/1.0)" },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const type = res.headers.get("content-type") || "";
  if (!type.startsWith("image/") && !type.startsWith("video/")) {
    throw new Error(`Unexpected content-type ${type} for ${url}`);
  }
  const buffer = Buffer.from(await res.arrayBuffer());
  if (buffer.length < 5_000) throw new Error(`Suspiciously small file for ${url}`);
  await writeFile(dest, buffer);
  return { skipped: false, size: buffer.length };
}

function runFfmpeg(args) {
  const result = spawnSync(ffmpegPath, args, { stdio: "inherit" });
  if (result.status !== 0) throw new Error("FFmpeg failed");
}

/* ------------------------------------------------------------------ */
/* 3. Hero video                                                       */
/* ------------------------------------------------------------------ */

function buildHeroVideo({ sourceFiles, outFile, width, height, clip = 3.2, fade = 0.9, reprise = 1.1 }) {
  const scaleW = Math.round(width * 1.5);
  const scaleH = Math.round(height * 1.5);
  const fadeFrames = Math.round(clip * 30);
  const zoomIn = "min(1.03+0.00055*on,1.16)";
  const zoomAlt = "max(1.09-0.00035*on,1.02)";

  const graphs = sourceFiles.map((_, i) => {
    const z = i % 2 === 0 ? zoomIn : zoomAlt;
    return (
      `[${i}:v]scale=${scaleW}:${scaleH}:force_original_aspect_ratio=increase,crop=${scaleW}:${scaleH},setsar=1,` +
      `zoompan=z='${z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${fadeFrames}:s=${width}x${height}:fps=30,` +
      `trim=duration=${clip},setpts=PTS-STARTPTS[v${i}]`
    );
  });

  // Reprise: a static view of frame 1 so the loop ends exactly where it begins.
  graphs.push(
    `[0:v]scale=${scaleW}:${scaleH}:force_original_aspect_ratio=increase,crop=${scaleW}:${scaleH},setsar=1,` +
      `zoompan=z='1.03':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=${Math.round(reprise * 30)}:s=${width}x${height}:fps=30,` +
      `trim=duration=${reprise},setpts=PTS-STARTPTS[reprise]`,
  );

  let previous = "v0";
  let offset = clip - fade;
  for (let i = 1; i < sourceFiles.length; i++) {
    const out = `x${i}`;
    graphs.push(
      `[${previous}][v${i}]xfade=transition=fade:duration=${fade}:offset=${offset.toFixed(2)}[${out}]`,
    );
    previous = out;
    offset += clip - fade;
  }
  graphs.push(
    `[${previous}][reprise]xfade=transition=fade:duration=${fade}:offset=${offset.toFixed(2)}[out]`,
  );

  const args = ["-y"];
  for (const file of sourceFiles) args.push("-loop", "1", "-t", String(clip + 1), "-i", file);
  args.push(
    "-filter_complex",
    graphs.join(";"),
    "-map",
    "[out]",
    "-an",
    "-r",
    "30",
    "-c:v",
    "libx264",
    "-preset",
    "medium",
    "-crf",
    "26",
    "-profile:v",
    "high",
    "-level",
    "4.0",
    "-pix_fmt",
    "yuv420p",
    "-movflags",
    "+faststart",
    outFile,
  );
  runFfmpeg(args);
}

/* ------------------------------------------------------------------ */
/* 4. Main                                                             */
/* ------------------------------------------------------------------ */

async function main() {
  await mkdir(imagesDir, { recursive: true });
  await mkdir(mediaDir, { recursive: true });
  await mkdir(tmpDir, { recursive: true });

  console.log("→ Downloading page imagery…");
  for (const target of targets) {
    const dest = path.join(imagesDir, target.file);
    const url = unsplash(photos[target.key], { w: target.w, h: target.h });
    const { skipped, size } = await download(url, dest, { force: process.argv.includes("--force") });
    console.log(`  ${skipped ? "·" : "✓"} ${target.file} (${Math.round(size / 1024)} KB)`);
  }

  console.log("→ Preparing video stills…");
  const keys = ["heroStill1", "heroStill2", "heroStill3", "heroStill4", "heroStill5"];
  const desktopStills = [];
  const mobileStills = [];
  for (const [i, key] of keys.entries()) {
    const desktop = path.join(tmpDir, `still-${i + 1}-desktop.jpg`);
    const mobile = path.join(tmpDir, `still-${i + 1}-mobile.jpg`);
    await download(
      unsplash(photos[key], { w: 2560, h: 1440, q: 88, fm: "jpg", crop: "entropy" }),
      desktop,
      { force: process.argv.includes("--force") },
    );
    await download(
      unsplash(photos[key], { w: 1152, h: 2048, q: 88, fm: "jpg", crop: "entropy" }),
      mobile,
      { force: process.argv.includes("--force") },
    );
    desktopStills.push(desktop);
    mobileStills.push(mobile);
  }

  console.log("→ Encoding desktop hero loop…");
  buildHeroVideo({
    sourceFiles: desktopStills,
    outFile: path.join(mediaDir, "hero-desktop.mp4"),
    width: 1920,
    height: 1080,
  });

  console.log("→ Encoding mobile hero loop…");
  buildHeroVideo({
    sourceFiles: mobileStills,
    outFile: path.join(mediaDir, "hero-mobile.mp4"),
    width: 1080,
    height: 1920,
  });

  console.log("→ Done. Media ready in public/images and public/media.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
