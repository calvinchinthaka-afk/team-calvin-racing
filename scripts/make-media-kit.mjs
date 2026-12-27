// Makes public/media-kit.pdf from the same numbers the site uses.
// Run after changing site.json, partner.json or reel views:  node scripts/make-media-kit.mjs
// Needs Google Chrome. Set CHROME to its path if it isn't in the usual Mac place.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const file = (p) => pathToFileURL(path.join(root, p)).href;
const json = (p) => JSON.parse(readFileSync(path.join(root, p), 'utf8'));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const site = json('src/data/site.json');
const { audience: a, offers } = json('src/data/partner.json');
const pct = (list, label) => list.find((x) => x.label === label).pct;

const num = (v) => parseFloat(v) * (/k$/i.test(v) ? 1e3 : /m$/i.test(v) ? 1e6 : 1);
const dir = path.join(root, 'src/content/media');
const reels = readdirSync(dir).filter((f) => f.startsWith('ig-')).map((f) => {
  const t = readFileSync(path.join(dir, f), 'utf8');
  const get = (k) => t.match(new RegExp(`^${k}: *"?(.*?)"?$`, 'm'))?.[1];
  return { title: get('title'), views: get('views'), url: get('url'), cover: get('cover') };
}).filter((r) => r.cover && r.views).sort((x, y) => num(y.views) - num(x.views)).slice(0, 3);

const stats = [
  [a.followers, 'Instagram followers'],
  [`${(pct(a.age, '25–34') + pct(a.age, '35–44')).toFixed(1)}%`, 'aged 25 to 44'],
  [`${pct(a.countries, 'United Kingdom')}%`, 'in the UK'],
  [`${pct(a.gender, 'Men')}%`, 'men'],
];

const html = `<!doctype html><html lang="en-GB"><meta charset="utf-8"><title>Team Calvin Racing media kit 2027</title><style>
@font-face{font-family:C;src:url(${file('node_modules/@fontsource-variable/commissioner/files/commissioner-latin-flar-normal.woff2')});font-weight:100 900}
@page{size:A4;margin:0}*{box-sizing:border-box;margin:0;padding:0}
body{width:210mm;height:296mm;font:400 10pt/1.45 C,sans-serif;color:#121212;background:#fff;-webkit-print-color-adjust:exact;overflow:hidden}
h1,h2,b{font-weight:450;font-variation-settings:'FLAR' 100;letter-spacing:-.012em;line-height:1.1}
header{position:relative;height:92mm;color:#fff;background:#000}
header img{position:absolute;width:100%;height:100%;object-fit:cover;object-position:50% 60%}
header i{position:absolute;inset:0;background:linear-gradient(0deg,#000d,#0006 45%,#0000 80%)}
header div{position:absolute;left:14mm;right:14mm;bottom:9mm}h1{font-size:33pt}header p{font-size:12pt;margin-top:2mm;max-width:140mm}
main{padding:8mm 14mm 0}h2{font-size:15pt;margin-bottom:3.5mm}
.top{display:grid;grid-template-columns:62mm 1fr;gap:10mm;align-items:end}.top>div>b{display:block;font-size:52pt;color:#1f2fd0;line-height:1}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:4mm}.stats b{display:block;font-size:17pt}
small{display:block;color:#5a5a5e;font-size:8pt;margin-top:3mm}
section{margin-top:7mm}.reels{display:grid;grid-template-columns:repeat(3,1fr);gap:5mm}
.reels a{color:inherit;text-decoration:none}.reels img{width:100%;height:38mm;object-fit:cover;object-position:50% 52%;display:block;margin-bottom:2mm}.reels b{display:block;font-size:13pt}
.ways{display:grid;grid-template-columns:repeat(3,1fr);gap:4mm 6mm;font-size:8.8pt;line-height:1.4}.ways b{display:block;font-size:11pt;margin-bottom:.8mm}
footer{position:absolute;left:0;right:0;top:273mm;height:24mm;background:#1f2fd0;color:#fff;padding:0 14mm;display:flex;justify-content:space-between;align-items:center;font-size:11pt}
footer b{font-size:16pt}footer a{color:#fff}
</style><body>
<header><img src="${file('src/assets/images/hero-impreza.jpg')}" alt="The blue and pink Team Calvin Racing Subaru Impreza WRX"><i></i><div><h1>Team Calvin Racing</h1><p>Custom cars, built nut and bolt and filmed step by step. Taking on brand collaborations for 2027.</p></div></header>
<main>
<div class="top"><div><b>${esc(site.stats[1].value)}</b>Instagram views in 30 days</div><div class="stats">${stats.map(([n, l]) => `<div><b>${esc(n)}</b>${esc(l)}</div>`).join('')}</div></div>
<small>Source: ${esc(a.source)}.</small>
<section><h2>What people watch</h2><div class="reels">${reels.map((r) => `<a href="${r.url}"><img src="${file(path.join('src/content/media', r.cover))}" alt=""><b>${esc(r.views)} views</b>${esc(r.title)}</a>`).join('')}</div><small>Instagram views on ${esc(site.viewsChecked)}.</small></section>
<section><h2>Ways to work together</h2><div class="ways">${offers.map((o) => `<div><b>${esc(o.title)}</b>${esc(o.text)}</div>`).join('')}</div></section>
</main>
<footer><b>Let's work together</b><span><a href="https://teamracing.uk/partner/">teamracing.uk/partner</a><br><a href="${site.socials[0].url}">@teamcalvinracing</a> on Instagram</span></footer>
</body></html>`;

const tmp = mkdtempSync(path.join(tmpdir(), 'tcr-kit-'));
try {
  writeFileSync(path.join(tmp, 'kit.html'), html);
  execFileSync(process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    ['--headless', '--disable-gpu', `--user-data-dir=${path.join(tmp, 'profile')}`, '--no-pdf-header-footer', `--print-to-pdf=${path.join(root, 'public/media-kit.pdf')}`, pathToFileURL(path.join(tmp, 'kit.html')).href],
    { stdio: 'ignore', timeout: 45000 });
  console.log('Made public/media-kit.pdf');
} finally { rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); }
