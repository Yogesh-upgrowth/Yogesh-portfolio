/**
 * Draws the case study charts in client/public/figures/ from
 * client/src/data/case-study-figures.ts.
 *
 * They replace stock photos that had nothing to do with the work. The files are
 * committed, not built on Vercel, for the same reason as the Open Graph cards:
 * resvg uses system fonts, and a build image without them would draw no text.
 *
 * Run after changing a figure:  npx tsx script/gen-case-study-figures.ts
 */
import { Resvg } from "@resvg/resvg-js";
import sharp from "sharp";
import { mkdirSync } from "fs";
import path from "path";
import {
  CASE_STUDY_FIGURES,
  FIGURE_WIDTHS,
  figureSrc,
  type CaseStudyFigure,
} from "../client/src/data/case-study-figures";

const W = 1200;
const H = 675;
const PAD = 64;
/** The site's own body font. It also has the rupee sign, which Liberation Sans
 *  lacks: resvg then sets the whole amount in an unrelated fallback font. */
const FONT = "Inter";
const INK = "#0F172A";
const SOFT = "#475569";
const BEFORE = "#8492A8";
const AFTER = "#2563EB";
const SURFACE = "#F8FAFC";
/** Room to the right of the longest bar for its value. */
const VALUE_SPACE = 210;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** "₹2.4Cr" -> 2.4, "−61%" -> -61, "~1,000" -> 1000 */
function amount(value: string): number {
  const n = Number(value.replace(/,/g, "").match(/\d+(?:\.\d+)?/)![0]);
  return /^[−-]/.test(value) ? -n : n;
}

function text(x: number, y: number, s: string, size: number, fill: string, weight = 400, anchor = "start") {
  return `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(s)}</text>`;
}

/** Square at the baseline, rounded at the data end. */
function bar(x: number, y: number, width: number, height: number, fill: string, left = false) {
  if (width < 1) return `<rect x="${x - 1}" y="${y}" width="3" height="${height}" fill="${fill}"/>`;
  const r = Math.min(6, width);
  return left
    ? `<path d="M${x} ${y}h${-(width - r)}a${r} ${r} 0 0 0 ${-r} ${r}v${height - 2 * r}a${r} ${r} 0 0 0 ${r} ${r}h${width - r}z" fill="${fill}"/>`
    : `<path d="M${x} ${y}h${width - r}a${r} ${r} 0 0 1 ${r} ${r}v${height - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(width - r)}z" fill="${fill}"/>`;
}

function pairs(f: Extract<CaseStudyFigure, { kind: "pairs" }>): string {
  const legendWidth = 42 + f.from.length * 18 + 44;
  const out = [
    `<rect x="${PAD}" y="137" width="26" height="26" rx="4" fill="${BEFORE}"/>`,
    text(PAD + 40, 161, f.from, 32, SOFT),
    `<rect x="${PAD + legendWidth}" y="137" width="26" height="26" rx="4" fill="${AFTER}"/>`,
    text(PAD + legendWidth + 40, 161, f.to, 32, SOFT),
  ];
  const all = f.rows.flatMap((r) => [r.from, r.to]);
  // Percentages share one scale. Anything else is scaled within its own row,
  // because rupees and minutes cannot share an axis.
  const shared = all.every((v) => v.endsWith("%")) ? Math.max(...all.map(amount)) : null;
  if (!shared && f.rows.length > 1) {
    out.push(text(W - PAD, 161, "Each row has its own scale", 28, SOFT, 400, "end"));
  }
  const top = 205;
  const step = (H - 30 - top) / f.rows.length;
  const height = f.rows.length === 1 ? 74 : f.rows.length === 2 ? 48 : 34;
  f.rows.forEach((r, i) => {
    const y = top + i * step + (step - (52 + 2 * height + 6)) / 2;
    const max = shared ?? Math.max(amount(r.from), amount(r.to));
    out.push(text(PAD, y + 32, r.label, 36, INK));
    [[r.from, BEFORE], [r.to, AFTER]].forEach(([value, fill], j) => {
      const w = (amount(value) / max) * (W - 2 * PAD - VALUE_SPACE);
      const by = y + 50 + j * (height + 6);
      out.push(bar(PAD, by, w, height, fill));
      out.push(text(PAD + w + 16, by + height / 2 + 14, value, 40, INK, j ? 700 : 400));
    });
  });
  return out.join("");
}

function bars(f: Extract<CaseStudyFigure, { kind: "bars" }>): string {
  const values = f.rows.map((r) => amount(r.value));
  const max = Math.max(0, ...values);
  const min = Math.min(0, ...values);
  const leftSpace = min < 0 ? VALUE_SPACE - 60 : 0;
  const scale = (W - 2 * PAD - VALUE_SPACE - leftSpace) / (max - min);
  const zero = PAD + leftSpace - min * scale;
  const top = 150;
  const step = (H - 30 - top) / f.rows.length;
  const height = f.rows.length > 3 ? 46 : f.rows.length === 3 ? 62 : 84;
  const out: string[] = [];
  f.rows.forEach((r, i) => {
    const v = values[i];
    const y = top + i * step + (step - (52 + height)) / 2;
    const by = y + 48;
    const w = Math.abs(v) * scale;
    out.push(text(PAD, y + 32, r.label, 36, INK));
    out.push(bar(zero, by, w, height, AFTER, v < 0));
    out.push(v < 0
      ? text(zero - w - 16, by + height / 2 + 14, r.value, 40, INK, 700, "end")
      : text(zero + w + 16, by + height / 2 + 14, r.value, 40, INK, 700));
  });
  if (min < 0) out.push(`<rect x="${zero - 1}" y="${top + 40}" width="2" height="${H - 60 - top}" fill="#CBD5E1"/>`);
  return out.join("");
}

function wrap(s: string, size: number, width: number): string[] {
  const limit = Math.floor(width / (size * 0.52));
  return s.split(" ").reduce<string[]>((lines, word) => {
    const last = lines[lines.length - 1];
    if (last && `${last} ${word}`.length <= limit) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
    return lines;
  }, []);
}

function stats(f: Extract<CaseStudyFigure, { kind: "stats" }>): string {
  const [hero, ...rest] = f.rows;
  const out = [
    `<rect x="${PAD}" y="170" width="10" height="196" rx="5" fill="${AFTER}"/>`,
    text(PAD + 42, 300, hero.value, 150, INK, 700),
    text(PAD + 46, 360, hero.label, 38, SOFT),
  ];
  const col = (W - 2 * PAD) / rest.length;
  rest.forEach((r, i) => {
    const x = PAD + i * col;
    out.push(`<rect x="${x}" y="430" width="${col - 40}" height="2" fill="#CBD5E1"/>`);
    out.push(text(x, 512, r.value, 68, INK, 700));
    wrap(r.label, 34, col - 50).forEach((line, j) => out.push(text(x, 562 + j * 42, line, 34, SOFT)));
  });
  return out.join("");
}

function draw(f: CaseStudyFigure): string {
  const body = f.kind === "pairs" ? pairs(f) : f.kind === "bars" ? bars(f) : stats(f);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<rect width="${W}" height="${H}" fill="${SURFACE}"/>${text(PAD, 102, f.title, 54, INK, 700)}${body}</svg>`;
}

const only = new Set(process.argv.slice(2));
mkdirSync(path.resolve("client/public/figures"), { recursive: true });
for (const [slug, figure] of Object.entries(CASE_STUDY_FIGURES)) {
  if (only.size && !only.has(slug)) continue;
  const png = new Resvg(draw(figure), { font: { loadSystemFonts: true, defaultFontFamily: FONT } })
    .render()
    .asPng();
  if (png.length < 12000) throw new Error(`${slug}: the chart drew almost nothing. Are the fonts installed?`);
  for (const size of ["small", "large"] as const) {
    await sharp(png)
      .resize(FIGURE_WIDTHS[size])
      .webp({ quality: 90, effort: 6 })
      .toFile(path.resolve("client/public" + figureSrc(slug, size)));
  }
}
console.log(`[figures] wrote ${only.size || Object.keys(CASE_STUDY_FIGURES).length} charts to client/public/figures/`);
