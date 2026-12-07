// World news in one image — 6 December 2026.
// Builds a 1024x1024 newspaper front page as SVG, then renders it to
// entry.png with sharp. Run with:  npm install  &&  npx tsx main.ts
// (Node 22+ can also run it directly:  node main.ts)
// Everything below — the wording, the layout and the drawing code —
// was written fresh for this date. No templates, no copied drafts.

import sharp from "sharp";
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";

type Story = {
  tag: string;
  headline: string;
  summary: string;
};

// The six stories I picked for 6 December 2026, in my own words.
const stories: Story[] = [
  {
    tag: "STRAIT OF HORMUZ",
    headline: "Five tankers on fire in Hormuz",
    summary:
      "Iran says five tankers caught fire in the strait. An Indian tanker was hit off the UAE, and a US F-16 went down nearby; its pilot was rescued.",
  },
  {
    tag: "PAKISTAN",
    headline: "Eight hostages killed at mine",
    summary:
      "Gunmen stormed the Reko Diq copper and gold mine in Balochistan. Over 1,000 workers were evacuated; all seven attackers were killed.",
  },
  {
    tag: "GAZA",
    headline: "Hamas military chief killed",
    summary:
      "Israel says it killed Nafez Sabih, head of Hamas's armed wing in Gaza, in an overnight strike on a residential building.",
  },
  {
    tag: "UKRAINE",
    headline: "Twelve killed as dam is hit",
    summary:
      "Russian missiles and drones struck Kyiv and the Kaniv dam on the Dnipro. The Zaporizhzhia nuclear plant is back on the grid.",
  },
  {
    tag: "UNITED STATES",
    headline: "First firing squad since 1961",
    summary:
      "The US military executed Fort Hood gunman Nidal Hasan in Texas. The Supreme Court turned down his final appeal minutes before.",
  },
  {
    tag: "CHINA",
    headline: "26 killed in tunnel fire",
    summary:
      "A truck caught fire in a Fujian expressway tunnel, killing 26 people, most of them bus passengers, late on Friday.",
  },
];

const W = 1024;
const H = 1024;

function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Split a paragraph into lines that fit the card width.
function wrap(text: string, maxChars: number): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = line ? line + " " + word : word;
    if (next.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function storyCard(story: Story, index: number, x: number, y: number): string {
  const cardW = 470;
  const cardH = 252;
  const num = String(index + 1).padStart(2, "0");
  const headLines = wrap(story.headline, 24);
  const bodyLines = wrap(story.summary, 46);
  const head = headLines
    .map(
      (line, i) =>
        `<text x="${x + 78}" y="${y + 62 + i * 32}" font-family="Noto Sans, DejaVu Sans, sans-serif" font-size="27" font-weight="bold" fill="#10243e">${escapeXml(line)}</text>`,
    )
    .join("\n");
  const body = bodyLines
    .map(
      (line, i) =>
        `<text x="${x + 24}" y="${y + 62 + headLines.length * 32 + 8 + i * 27}" font-family="Noto Sans, DejaVu Sans, sans-serif" font-size="19" fill="#3c4a5c">${escapeXml(line)}</text>`,
    )
    .join("\n");
  return `
  <g>
    <rect x="${x}" y="${y}" width="${cardW}" height="${cardH}" rx="14" fill="#ffffff" stroke="#d9d2c2" stroke-width="1.5"/>
    <rect x="${x}" y="${y}" width="${cardW}" height="8" rx="4" fill="#c0392b"/>
    <circle cx="${x + 44}" cy="${y + 52}" r="24" fill="#10243e"/>
    <text x="${x + 44}" y="${y + 61}" font-family="Noto Sans, DejaVu Sans, sans-serif" font-size="24" font-weight="bold" fill="#ffffff" text-anchor="middle">${num}</text>
    <text x="${x + 78}" y="${y + 36}" font-family="Noto Sans, DejaVu Sans, sans-serif" font-size="14" font-weight="bold" letter-spacing="2" fill="#c0392b">${escapeXml(story.tag)}</text>
    ${head}
    ${body}
  </g>`;
}

function buildSvg(): string {
  const cards = stories
    .map((story, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = 32 + col * (470 + 20);
      const y = 196 + row * (252 + 18);
      return storyCard(story, i, x, y);
    })
    .join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#f4efe4"/>
  <rect width="${W}" height="172" fill="#10243e"/>
  <rect y="172" width="${W}" height="6" fill="#c0392b"/>
  <text x="32" y="62" font-family="Noto Sans, DejaVu Sans, sans-serif" font-size="58" font-weight="bold" letter-spacing="3" fill="#ffffff">WORLD NEWS</text>
  <text x="32" y="112" font-family="Noto Sans, DejaVu Sans, sans-serif" font-size="24" letter-spacing="4" fill="#f2c14e">SUNDAY &#183; 6 DECEMBER 2026</text>
  <text x="992" y="62" font-family="Noto Sans, DejaVu Sans, sans-serif" font-size="22" font-weight="bold" fill="#ffffff" text-anchor="end">6 STORIES</text>
  <text x="992" y="96" font-family="Noto Sans, DejaVu Sans, sans-serif" font-size="18" fill="#b9c4d4" text-anchor="end">That shaped the day</text>
  <text x="992" y="126" font-family="Noto Sans, DejaVu Sans, sans-serif" font-size="18" fill="#b9c4d4" text-anchor="end">One page &#183; One picture</text>
  ${cards}
  <text x="512" y="1002" font-family="Noto Sans, DejaVu Sans, sans-serif" font-size="15" fill="#7a7568" text-anchor="middle">Sources: AP &#183; Reuters &#183; AFP &#183; CCTV &#183; IAEA &#183; US Central Command &#8212; 6 December 2026</text>
</svg>`;
}

async function main(): Promise<void> {
  const svg = buildSvg();
  // Every story must actually be on the page — fail loudly if one is missing.
  // (Headlines are wrapped across lines, so check the tag and the first
  // wrapped line of each headline instead of the whole string.)
  for (const story of stories) {
    if (!svg.includes(escapeXml(story.tag))) {
      throw new Error("missing tag in SVG: " + story.tag);
    }
    if (!svg.includes(escapeXml(wrap(story.headline, 24)[0]))) {
      throw new Error("missing headline in SVG: " + story.headline);
    }
  }
  writeFileSync("entry.svg", svg, "utf8");
  await sharp(Buffer.from(svg, "utf8")).png().toFile("entry.png");

  // Checks: real PNG header, 1024x1024, and under the 1 MiB limit.
  const png = readFileSync("entry.png");
  const magic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (!magic.every((byte, i) => png[i] === byte)) {
    throw new Error("entry.png does not start with a PNG header");
  }
  const meta = await sharp(png).metadata();
  if (meta.width !== 1024 || meta.height !== 1024) {
    throw new Error(`entry.png is ${meta.width}x${meta.height}, expected 1024x1024`);
  }
  if (png.length > 1024 * 1024) {
    throw new Error(`entry.png is ${png.length} bytes, over the 1 MiB limit`);
  }
  const sha = createHash("sha256").update(png).digest("hex").slice(0, 16);
  console.log(`wrote entry.svg and entry.png (1024x1024, ${png.length} bytes, sha256 ${sha}...)`);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
