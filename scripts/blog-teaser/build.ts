/**
 * Rendert die Blog-Teaser aus `specs.ts`: `pnpm blog:teaser` für alle, `pnpm blog:teaser <slug>`
 * für einen. Schreibt `teaser.png` (1456 × 816, wie die alten hero.png) und `thumb.png` (224 × 224,
 * fürs Blog-Menü in Navbar.astro) neben den Artikel und setzt `image` und `imageAlt` im Frontmatter.
 *
 * Die Blogkarten schneiden auf 16:10, links und rechts fallen je rund 75 px weg. Alles Wichtige
 * bleibt deshalb innerhalb von RAND.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import satori from 'satori';
import { html } from 'satori-html';
import sharp from 'sharp';
import { specs, type Spec } from './specs';

const B = 1456;
const H = 816;
const RAND = 112;

// Nur Farben aus dem CI: das Schieferblau der Marke (brand-300/-400 aus tokens/primitives.css) auf
// dunklem Grund, wie in den OG-Bildern (lib/og.ts). Kein Orange, das kam aus den alten Illustrationen.
const NACHT = '#0d1019';
const NACHT_2 = '#171d2e';
const AKZENT = '#a9bdea';
const HELL = '#f4f4f5';
const BLAU = '#8b9bd4';

const wurzel = process.cwd();
const font = (f: string) => readFileSync(resolve(wurzel, 'public/fonts', f)).buffer as ArrayBuffer;

async function dataUri(pfad: string, breite: number, hoehe?: number, position = 'top'): Promise<string> {
  const buf = await sharp(readFileSync(resolve(wurzel, pfad)))
    .resize(breite, hoehe, { fit: 'cover', position })
    .png()
    .toBuffer();
  return `data:image/png;base64,${buf.toString('base64')}`;
}

async function logo(): Promise<string> {
  const svg = readFileSync(resolve(wurzel, 'src/assets/branding/logomark.svg'), 'utf-8').replace(/fill="#000"/g, `fill="${HELL}"`);
  const buf = await sharp(Buffer.from(svg)).resize(54, 61).png().toBuffer();
  return `data:image/png;base64,${buf.toString('base64')}`;
}

/** satori-html maskiert `&`, satori gibt Text unverändert aus (siehe lib/og.ts). */
function entmaskieren<T>(knoten: T): T {
  if (typeof knoten === 'string') return knoten.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'") as T;
  if (Array.isArray(knoten)) return knoten.map(entmaskieren) as T;
  if (knoten && typeof knoten === 'object' && 'props' in knoten) {
    const k = knoten as { props?: { children?: unknown } };
    if (k.props?.children !== undefined) k.props.children = entmaskieren(k.props.children);
  }
  return knoten;
}

const schild = (art: string) =>
  `<div style="display: flex; padding: 10px 22px; border: 2px solid ${AKZENT}; border-radius: 9999px; color: ${AKZENT}; font-size: 22px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase;">${art}</div>`;

const fuss = (logoUri: string) =>
  `<div style="display: flex; align-items: center; gap: 14px;"><img src="${logoUri}" width="30" height="34" /><div style="display: flex; color: ${BLAU}; font-size: 24px; font-weight: 700;">RocketBase</div></div>`;

async function inhalt(s: Spec): Promise<string> {
  if (s.maske === 'zitat') {
    const portrait = await dataUri(s.portrait, 360, 360, 'centre');
    const gross = s.zitat.length > 60 ? 64 : 76;
    return `
      <div style="display: flex; align-items: center; gap: 72px; flex: 1;">
        <div style="display: flex; flex-direction: column; flex: 1;">
          <div style="display: flex; color: ${HELL}; font-size: ${gross}px; font-weight: 700; line-height: 1.14; letter-spacing: -0.025em;">„${s.zitat}“</div>
          <div style="display: flex; margin-top: 34px; color: ${AKZENT}; font-size: 32px; font-weight: 700;">${s.name}</div>
          <div style="display: flex; margin-top: 6px; color: ${BLAU}; font-size: 26px;">${s.rolle}</div>
        </div>
        <img src="${portrait}" width="360" height="360" style="border-radius: 9999px; border: 6px solid ${AKZENT};" />
      </div>`;
  }
  if (s.maske === 'zahl') {
    const gross = s.zahl.length > 7 ? 190 : s.zahl.length > 5 ? 230 : 290;
    return `
      <div style="display: flex; flex-direction: column; justify-content: center; flex: 1;">
        <div style="display: flex; color: ${AKZENT}; font-size: ${gross}px; font-weight: 700; line-height: 1; letter-spacing: -0.045em;">${s.zahl}</div>
        <div style="display: flex; margin-top: 30px; max-width: 1040px; color: ${HELL}; font-size: 44px; font-weight: 700; line-height: 1.22; letter-spacing: -0.015em;">${s.text}</div>
        <div style="display: ${s.quelle ? 'flex' : 'none'}; margin-top: 18px; color: ${BLAU}; font-size: 24px;">${s.quelle ?? ''}</div>
      </div>`;
  }
  if (s.maske === 'bild') {
    const bild = await dataUri(s.bild, 760, 620);
    return `
      <div style="display: flex; align-items: center; flex: 1;">
        <div style="display: flex; flex-direction: column; width: 520px;">
          <div style="display: flex; color: ${HELL}; font-size: 62px; font-weight: 700; line-height: 1.12; letter-spacing: -0.025em;">${s.zeile}</div>
          <div style="display: ${s.unterzeile ? 'flex' : 'none'}; margin-top: 22px; color: ${AKZENT}; font-size: 30px; font-weight: 700; line-height: 1.3;">${s.unterzeile ?? ''}</div>
        </div>
        <div style="display: flex; position: absolute; left: 620px; top: 16px; width: 760px; height: 620px; border-radius: 22px; border: 4px solid ${AKZENT}; overflow: hidden; transform: rotate(-3deg); box-shadow: 0 30px 80px rgba(0,0,0,0.55);">
          <img src="${bild}" width="760" height="620" />
        </div>
      </div>`;
  }
  const gross = s.namen.length > 2 ? 92 : 128;
  return `
    <div style="display: flex; flex-direction: column; justify-content: center; flex: 1;">
      <div style="display: flex; flex-wrap: wrap; gap: 22px;">
        ${s.namen.map((n) => `<div style="display: flex; padding: 14px 34px; border-radius: 22px; background: ${NACHT_2}; border: 3px solid ${AKZENT}; color: ${AKZENT}; font-size: ${gross}px; font-weight: 700; letter-spacing: -0.035em; line-height: 1.1;">${n}</div>`).join('')}
      </div>
      <div style="display: flex; margin-top: 40px; max-width: 1040px; color: ${HELL}; font-size: 50px; font-weight: 700; line-height: 1.2; letter-spacing: -0.02em;">${s.zeile}</div>
    </div>`;
}

async function rendern(s: Spec): Promise<Buffer> {
  const markup = entmaskieren(
    html(`
    <div style="box-sizing: border-box; display: flex; flex-direction: column; width: ${B}px; height: ${H}px; padding: 64px ${RAND}px 56px; background: linear-gradient(140deg, ${NACHT} 0%, ${NACHT_2} 60%, ${NACHT} 100%); font-family: 'Inter'; position: relative;">
      <div style="display: flex; position: absolute; right: -220px; bottom: -300px; width: 560px; height: 560px; border-radius: 9999px; background: rgba(139,155,212,0.10);"></div>
      <div style="display: flex;">${schild(s.art)}</div>
      <div style="display: flex; flex: 1; position: relative;">${await inhalt(s)}</div>
      ${fuss(await logo())}
    </div>`),
  );
  const svg = await satori(markup as Parameters<typeof satori>[0], {
    width: B,
    height: H,
    fonts: [
      { name: 'Inter', data: font('inter-latin-400-normal.ttf'), weight: 400, style: 'normal' },
      { name: 'Inter', data: font('inter-latin-700-normal.ttf'), weight: 700, style: 'normal' },
    ],
  });
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}

/** Quadrat fürs Blog-Menü (dort 56 px): nur das große Element, ohne Schild und Fuß. */
async function thumb(s: Spec): Promise<Buffer> {
  const K = 224;
  if (s.maske === 'zitat' && s.logo) {
    // Logo auf weißer Kachel, mit Rand, damit es im Menü nicht an die Kante stößt.
    const logoBild = await sharp(readFileSync(resolve(wurzel, s.logo)), { density: 300 }).resize(K - 28, K - 28, { fit: 'inside' }).png().toBuffer();
    return sharp({ create: { width: K, height: K, channels: 4, background: '#f1f3f8' } }).composite([{ input: logoBild, gravity: 'centre' }]).png().toBuffer();
  }
  if (s.maske === 'zitat') return sharp(readFileSync(resolve(wurzel, s.portrait))).resize(K, K, { fit: 'cover' }).png().toBuffer();
  if (s.maske === 'bild') return sharp(readFileSync(resolve(wurzel, s.bild))).resize(K * 3, null).extract({ left: 0, top: 0, width: K, height: K }).png().toBuffer();
  const wort = s.maske === 'zahl' ? (s.kurz ?? s.zahl) : s.namen[0];
  const gross = Math.min(132, Math.floor(196 / (wort.length * 0.62)));
  const markup = entmaskieren(
    html(`<div style="display: flex; align-items: center; justify-content: center; width: ${K}px; height: ${K}px; background: linear-gradient(140deg, ${NACHT} 0%, ${NACHT_2} 100%); font-family: 'Inter'; color: ${AKZENT}; font-size: ${gross}px; font-weight: 700; letter-spacing: -0.04em;">${wort}</div>`),
  );
  const svg = await satori(markup as Parameters<typeof satori>[0], {
    width: K,
    height: K,
    fonts: [{ name: 'Inter', data: font('inter-latin-700-normal.ttf'), weight: 700, style: 'normal' }],
  });
  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
}

function frontmatter(mdx: string, alt: string) {
  const text = readFileSync(mdx, 'utf-8');
  const neu = text
    .replace(/^image: .*$/m, `image: './teaser.png'`)
    .replace(/^imageAlt: .*$/m, `imageAlt: '${alt.replace(/'/g, "''")}'`);
  if (neu !== text) writeFileSync(mdx, neu);
}

const wunsch = process.argv.slice(2);
const auswahl = wunsch.length ? specs.filter((s) => wunsch.includes(s.slug)) : specs;
if (!auswahl.length) {
  console.error(`Kein Eintrag in specs.ts für: ${wunsch.join(', ')}`);
  process.exit(1);
}
for (const s of auswahl) {
  const ordner = resolve(wurzel, 'src/content/blog/de', s.slug);
  if (!existsSync(ordner)) {
    console.error(`Artikel fehlt: ${s.slug}`);
    process.exitCode = 1;
    continue;
  }
  writeFileSync(resolve(ordner, 'teaser.png'), await rendern(s));
  writeFileSync(resolve(ordner, 'thumb.png'), await thumb(s));
  frontmatter(resolve(ordner, 'index.mdx'), s.alt);
  console.log(`${s.maske.padEnd(6)} ${s.slug}`);
}
