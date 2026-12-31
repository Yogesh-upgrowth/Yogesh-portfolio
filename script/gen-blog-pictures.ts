/**
 * Makes the 480px and 800px copies of every blog picture that cards and phones
 * load, and shrinks any original wider than the 1200px the article header needs.
 *
 * Run after adding a picture to client/src/lib/blog-data.ts:
 *   npx tsx script/gen-blog-pictures.ts
 */
import sharp from "sharp";
import { existsSync, readFileSync, writeFileSync } from "fs";
import path from "path";

const source = readFileSync("client/src/lib/blog-data.ts", "utf8");
const files = [...source.matchAll(/from "@assets\/([^"]+)\.webp"/g)].map((m) => m[1]);

for (const file of files) {
  const full = path.resolve("attached_assets", `${file}.webp`);
  const original = readFileSync(full);
  for (const width of [480, 800]) {
    const copy = full.replace(/\.webp$/, `-${width}.webp`);
    if (!existsSync(copy)) await sharp(original).resize(width).webp({ quality: 72, effort: 6 }).toFile(copy);
  }
  if ((await sharp(original).metadata()).width! > 1200) {
    writeFileSync(full, await sharp(original).resize(1200).webp({ quality: 72, effort: 6 }).toBuffer());
  }
}
console.log(`[pictures] ${files.length} pictures ready`);
