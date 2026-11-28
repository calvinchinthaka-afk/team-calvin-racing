// Generates neon placeholder photos (JPG) + a placeholder media kit PDF.
// Run: node scripts/make-placeholders.mjs
// Replace the generated files with real photos of the same name whenever you're ready.
import sharp from 'sharp';
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const out = (p) => new URL(`../${p}`, import.meta.url);

const palettes = {
  pink: ['#ff2d95', '#7a1cff'],
  blue: ['#1fa2ff', '#12d8fa'],
  purple: ['#8b2cf5', '#ff2d95'],
  mix: ['#1fa2ff', '#ff2d95'],
};

const images = [
  ['src/assets/images/hero-impreza.jpg', 1920, 1080, 'mix', '2005 IMPREZA WRX', 'HERO PHOTO'],
  ['src/assets/images/projects/impreza.jpg', 1600, 1000, 'blue', 'IMPREZA WRX', 'GT300-INSPIRED LIVERY'],
  ['src/assets/images/projects/mini.jpg', 1600, 1000, 'pink', 'CLASSIC MINI', 'NUT & BOLT RESTO'],
  ['src/assets/images/projects/mazda-323.jpg', 1600, 1000, 'purple', 'MAZDA 323 GTX', 'COMING NEXT YEAR'],
  ['src/assets/images/build/impreza-engine-bay.jpg', 1600, 1000, 'purple', 'ENGINE BAY', 'LAMBORGHINI PURPLE'],
  ['src/assets/images/build/impreza-bay-before.jpg', 1600, 1000, 'blue', 'BEFORE', 'ENGINE BAY AS BOUGHT'],
  ['src/assets/images/build/mini-before.jpg', 1600, 1000, 'pink', 'BEFORE', 'MINI AS FOUND'],
  ['src/assets/images/journal/impreza-buying.jpg', 1600, 900, 'blue', 'BUYING GUIDE', 'IMPREZA WRX'],
  ['src/assets/images/journal/rust.jpg', 1600, 900, 'pink', 'RUST', 'REMOVE IT PROPERLY'],
  ['src/assets/images/journal/powder-coat.jpg', 1600, 900, 'purple', 'POWDER COAT', 'VS PAINT'],
  ['src/assets/images/journal/mini-resto.jpg', 1600, 900, 'mix', 'CLASSIC MINI', 'WHERE TO START'],
  ['src/assets/images/journal/car-shows.jpg', 1600, 900, 'blue', 'UK CAR SHOWS', 'CALENDAR'],
  ['src/assets/images/build/impreza-wheels.jpg', 1600, 1000, 'mix', 'SPLIT WHEELS', 'PINK + BLUE POWDER COAT'],
  ['src/assets/images/build/impreza-signed.jpg', 1600, 1000, 'pink', 'SIGNED', 'NOEL GUGLIEMI'],
  ['src/assets/images/build/mini-stripped.jpg', 1600, 1000, 'blue', 'BARE METAL', 'FULL PAINT STRIP'],
  ['src/assets/images/events/midnight-run-1.jpg', 1600, 1000, 'purple', 'MIDNIGHT RUN', 'GALLERY 1'],
  ['src/assets/images/events/midnight-run-2.jpg', 1600, 1000, 'blue', 'MIDNIGHT RUN', 'GALLERY 2'],
  ['src/assets/images/events/show-2026-1.jpg', 1600, 1000, 'pink', 'CAR SHOW', 'GALLERY 1'],
  ['src/assets/images/events/show-2026-2.jpg', 1600, 1000, 'mix', 'CAR SHOW', 'GALLERY 2'],
  ['src/assets/images/community/meet.jpg', 1600, 1000, 'blue', 'COMMUNITY', 'YOUNG DRIVERS MEET'],
  ['src/assets/images/about/calvin.jpg', 1200, 1500, 'purple', 'CALVIN', 'PORTRAIT'],
  ['public/og-default.jpg', 1200, 630, 'mix', 'TEAM CALVIN RACING', 'BUILDS · SHOWS · COMMUNITY'],
];

const esc = (s) => s.replace(/&/g, "&amp;");
const svg = (w, h, [a, b], title, sub) => (title = esc(title), sub = esc(sub), `
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#07070c"/><stop offset="1" stop-color="#14101f"/>
    </linearGradient>
    <filter id="glow"><feGaussianBlur stdDeviation="${w / 120}"/></filter>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <g transform="skewX(-20)" filter="url(#glow)" opacity=".9">
    <rect x="${w * 0.55}" y="0" width="${w * 0.08}" height="${h}" fill="${a}"/>
    <rect x="${w * 0.66}" y="0" width="${w * 0.04}" height="${h}" fill="${b}"/>
    <rect x="${w * 0.73}" y="0" width="${w * 0.02}" height="${h}" fill="#8b2cf5"/>
  </g>
  <g transform="skewX(-20)">
    <rect x="${w * 0.55}" y="0" width="${w * 0.08}" height="${h}" fill="${a}" opacity=".85"/>
    <rect x="${w * 0.66}" y="0" width="${w * 0.04}" height="${h}" fill="${b}" opacity=".85"/>
  </g>
  <!-- Small corner label only, so it never fights with headings laid over the image. -->
  <text x="${w * 0.97}" y="${h * 0.06}" text-anchor="end" font-family="Helvetica, Arial, sans-serif" font-size="${Math.max(12, Math.round(w / 110))}"
        fill="#ffffff55" letter-spacing="1">PLACEHOLDER · ${title} · ${sub}</text>
</svg>`);

const ogSvg = (w, h, pal, title, sub) => svg(w, h, pal, title, sub).replace('</svg>', `
  <text x="${w * 0.06}" y="${h * 0.55}" font-family="Helvetica, Arial, sans-serif" font-weight="900" font-style="italic" font-size="${Math.round(w / 13)}" fill="#fff">${esc(title)}</text>
  <text x="${w * 0.06}" y="${h * 0.55 + w / 20}" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="${Math.round(w / 40)}" fill="${pal[0]}" letter-spacing="3">${esc(sub)}</text>
</svg>`);

for (const [path, w, h, pal, title, sub] of images) {
  const isOg = path.includes('og-default');
  const url = out(path);
  mkdirSync(new URL('.', url), { recursive: true });
  if (existsSync(url) && !process.argv.includes('--force')) continue; // never overwrite real photos
  await sharp(Buffer.from(isOg ? ogSvg(w, h, palettes[pal], title, sub) : svg(w, h, palettes[pal], title, sub))).jpeg({ quality: 82 }).toFile(fileURLToPath(url));
  console.log('wrote', path);
}

// Minimal one-page placeholder PDF for the media kit download.
const pdfPath = out('public/media-kit.pdf');
if (!existsSync(pdfPath) || process.argv.includes('--force')) {
  const stream = 'BT /F1 28 Tf 72 720 Td (Team Calvin Racing - Media Kit) Tj ET\nBT /F1 14 Tf 72 690 Td (Placeholder. Replace public/media-kit.pdf with the real media kit.) Tj ET';
  const objs = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>',
  ];
  let pdf = '%PDF-1.4\n';
  const offsets = [];
  objs.forEach((o, i) => { offsets.push(pdf.length); pdf += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const xref = pdf.length;
  pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
  offsets.forEach((o) => { pdf += `${String(o).padStart(10, '0')} 00000 n \n`; });
  pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  writeFileSync(pdfPath, pdf);
  console.log('wrote public/media-kit.pdf');
}
