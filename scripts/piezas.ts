// Regenera las imágenes a partir de los logos y los datos. Solo macOS: `bun run piezas`.
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pieceTexts } from "../src/data/pieces";
import { site } from "../src/data/site";
import { formatPhone } from "../src/utils/phone";

const root = resolve(import.meta.dirname, "..");
const pub = join(root, "public");
const out = join(pub, "marca");
const work = mkdtempSync(join(tmpdir(), "piezas-"));
mkdirSync(out, { recursive: true });

const brand = "#03298c";
const logos = [
  { suffix: "", width: 800, height: 860 },
  { suffix: "-horizontal", width: 2898, height: 860 },
  { suffix: "-vertical", width: 1253, height: 1104 },
];

// Las versiones blancas salen de las azules.
for (const { suffix } of logos) {
  const svg = readFileSync(join(pub, `logo${suffix}.svg`), "utf8");
  writeFileSync(join(pub, `logo${suffix}-blanco.svg`), svg.replace(/#03298c/gi, "#FFFFFF"));
  for (const file of [`logo${suffix}.svg`, `logo${suffix}-blanco.svg`]) {
    copyFileSync(join(pub, file), join(work, file));
  }
}
copyFileSync(join(pub, "fonts/instrument-sans.woff2"), join(work, "instrument-sans.woff2"));

const tiles = readFileSync(join(root, "src/components/ui/Tiles/Tiles.astro"), "utf8").match(
  /<g id="tiles">[\s\S]*<\/g>/,
)?.[0];
if (!tiles) {
  throw new Error("No encontré las figuras en Tiles.astro");
}

interface Job {
  html: string;
  width: number;
  height: number;
  out: string;
}
const jobs: Job[] = [];
const add = (target: string, width: number, height: number, css: string, body: string) => {
  const html = join(work, `${jobs.length}.html`);
  const base = `@font-face{font-family:I;src:url(instrument-sans.woff2);font-weight:400 700}
*{margin:0}html,body{background:transparent;font-family:I}body{width:${width}px;height:${height}px;overflow:hidden}
.tile-a{fill:#f2f2f2}.tile-b{fill:#e3e3e3}.tile-c{fill:${brand}}`;
  writeFileSync(html, `<!doctype html><meta charset="utf-8"><style>${base}${css}</style>${body}`);
  jobs.push({ html, width, height, out: target });
};

// Logos en PNG, sin fondo.
for (const { suffix, width, height } of logos) {
  const scale = Math.min(1, 1600 / width);
  const [w, h] = [Math.round(width * scale), Math.round(height * scale)];
  for (const [color, end] of [
    ["azul", ""],
    ["blanco", "-blanco"],
  ]) {
    add(
      join(out, `logo${suffix}-${color}.png`),
      w,
      h,
      "",
      `<img src="logo${suffix}${end}.svg" width="${w}" height="${h}" style="display:block">`,
    );
  }
}

// Ícono para "Agregar a inicio" en iPhone.
add(
  join(pub, "apple-touch-icon.png"),
  180,
  180,
  "body{display:grid;place-items:center;background:#fff}",
  '<img src="logo.svg" width="140" height="150">',
);

// Publicación (1080×1080) y estado (1080×1920), en blanco y en azul.
const onBrand = `html,body{background:${brand};color:#fff}
.tile-a{fill:rgb(255 255 255/.06)}.tile-b{fill:rgb(255 255 255/.11)}.tile-c{fill:rgb(255 255 255/.22)}
h1{color:#fff}p{color:rgb(255 255 255/.78)}.w{background:#fff;color:${brand}}`;
const phone = formatPhone(site.phones[0] ?? "");

for (const format of [
  { name: "publicacion", height: 1080, title: 92, padding: 72 },
  { name: "estado", height: 1920, title: 104, padding: 90 },
]) {
  // La de promoción es solo una: publicación en azul.
  const variants = [
    { suffix: "", blue: false, texts: pieceTexts },
    { suffix: "-azul", blue: true, texts: pieceTexts },
    ...(format.name === "publicacion"
      ? [{ suffix: "-promo", blue: true, texts: pieceTexts.promo }]
      : []),
  ];
  for (const { suffix, blue, texts } of variants) {
    const css = `body{display:grid;background:#fff;color:#010c2a}body>*{grid-area:1/1}
.art{width:100%;height:${Math.round(format.height * 0.42)}px;mask-image:linear-gradient(#000 45%,transparent)}
.t{display:grid;align-content:end;justify-items:start;gap:34px;padding:${format.padding}px}
h1{font-size:${format.title}px;line-height:1.05;letter-spacing:-.025em;color:${brand}}
p{font-size:42px;line-height:1.4;color:#525a6e}
.w{background:${brand};color:#fff;border-radius:999px;padding:30px 52px;font-size:40px;font-weight:500}
${blue ? onBrand : ""}`;
    add(
      join(out, `${format.name}${suffix}.png`),
      1080,
      format.height,
      css,
      `<svg class="art" viewBox="300 0 600 400" preserveAspectRatio="xMidYMin slice">${tiles}</svg>
<div class="t"><img src="logo-horizontal${blue ? "-blanco" : ""}.svg" width="364" height="108">
<h1>${texts.title}</h1><p>${texts.lines.join("<br>")}</p><div class="w">WhatsApp ${phone}</div></div>`,
    );
  }
}

// Vista previa al compartir el enlace.
add(
  join(pub, "og.png"),
  1200,
  630,
  `body{display:grid;background:#fff;color:#010d2a}body>*{grid-area:1/1}
.art{width:520px;height:630px;justify-self:end;mask-image:linear-gradient(to left,#000 55%,transparent)}
.text{display:grid;align-content:center;gap:28px;padding-left:80px;width:860px}
.brand{display:flex;align-items:center;gap:18px;font-size:38px;font-weight:700;color:${brand}}
h1{font-size:68px;line-height:1.08;letter-spacing:-.025em}p{font-size:30px;color:#4a5272}`,
  `<svg class="art" viewBox="1100 0 500 600" preserveAspectRatio="xMaxYMid slice">${tiles}
<use href="#tiles" x="800" y="400"/><use href="#tiles" x="-800" y="400"/></svg>
<div class="text"><div class="brand"><img src="logo.svg" width="80" height="86">${site.name.replace("&", "&amp;")}</div>
<h1>${pieceTexts.ogTitle.join("<br>")}</h1><p>${pieceTexts.ogText}</p></div>`,
);

const list = join(work, "jobs.json");
writeFileSync(list, JSON.stringify(jobs));
execFileSync("swift", [join(root, "scripts/snap.swift"), list], { stdio: "inherit" });
rmSync(work, { recursive: true });
console.log(`Listas ${jobs.length} imágenes.`);
