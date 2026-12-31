/**
 * Makes the 480px copy of every blog picture that cards and phones load, and
 * shrinks any original wider than the 1200px the article header needs.
 *
 * Run after adding a picture to client/src/lib/blog-data.ts:
 *   npx tsx script/gen-blog-pictures.ts
 */
import sharp from "sharp";
import { readFileSync, writeFileSync } from "fs";
import path from "path";

const source = readFileSync("client/src/lib/blog-data.ts", "utf8");
const files = [...source.matchAll(/from "@assets\/([^"]+?)(-480)?\.webp"/g)].filter((m) => !m[2]).map((m) => m[1]);

for (const file of files) {
  const full = path.resolve("attached_assets", `${file}.webp`);
  const original = readFileSync(full);
  await sharp(original).resize(480).webp({ quality: 72, effort: 6 }).toFile(full.replace(/\.webp$/, "-480.webp"));
  if ((await sharp(original).metadata()).width! > 1200) {
    writeFileSync(full, await sharp(original).resize(1200).webp({ quality: 72, effort: 6 }).toBuffer());
  }
}
console.log(`[pictures] ${files.length} pictures ready`);
