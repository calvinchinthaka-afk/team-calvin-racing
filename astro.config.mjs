// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Where the site is hosted.
// - GitHub Pages without a custom domain: SITE_URL=https://calvinchinthaka-afk.github.io SITE_BASE=/team-calvin-racing
//   (set in .github/workflows/deploy.yml)
// - Custom domain or local dev: leave SITE_BASE unset so the site lives at the root.
const SITE_URL = process.env.SITE_URL || 'https://teamcalvinracing.pages.dev';
const SITE_BASE = (process.env.SITE_BASE || '/').replace(/\/$/, '') || '/';

/**
 * When the site is served from a sub-folder (SITE_BASE), prefix every root link
 * written in the pages (href="/projects", src="/og-default.jpg", …) with that folder.
 * Astro already does this for its own images and scripts.
 */
function prefixRootLinks(base) {
  return {
    name: 'prefix-root-links',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        if (base === '/') return;
        const root = fileURLToPath(dir);
        const escaped = base.slice(1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const re = new RegExp(`((?:href|src|action|poster|content)=")\\/(?!\\/|${escaped}(?:\\/|"))`, 'g');
        const walk = async (d) => {
          for (const e of await readdir(d, { withFileTypes: true })) {
            const p = join(d, e.name);
            if (e.isDirectory()) await walk(p);
            else if (e.name.endsWith('.html')) {
              const html = await readFile(p, 'utf8');
              const out = html.replace(re, `$1${base}/`);
              if (out !== html) await writeFile(p, out);
            }
          }
        };
        await walk(root);
      },
    },
  };
}

export default defineConfig({
  site: SITE_URL,
  base: SITE_BASE,
  integrations: [sitemap(), prefixRootLinks(SITE_BASE)],
  vite: { plugins: [tailwindcss()] },
});
