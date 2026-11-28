# Team Calvin Racing website — handoff

**As of:** 28 November 2026
**Status:** Live on GitHub Pages, deploys automatically. **No real content yet** (placeholders throughout).
**Live site:** https://teamracing.uk (domain from GoDaddy; DNS: four A records to GitHub Pages 185.199.108–111.153, www CNAME to calvinchinthaka-afk.github.io)
**Repo:** https://github.com/calvinchinthaka-afk/team-calvin-racing (public, branch `main`)
**Local folder:** `~/Desktop/websites/tcr/team-calvin-racing`
**Brief:** "Team Calvin Racing" tab of the Website Briefs doc — https://claude.ai/artifact/5WtJoiLRbVY6bJAQUdNXuS
**Sister sites:** Bang and Fuel and Rare Now were built in the same session and handed off to their own chat tabs ("Bang & Fuel website", "Rare now"). Only Team Calvin Racing is here.

---

## Quick start

```bash
export PATH=/opt/homebrew/bin:$PATH   # Node 26 was installed with Homebrew
npm install
npm run dev      # http://localhost:4321 (journal drafts visible here)
npm run build    # output in dist/ (drafts left out)
```

Day-to-day "how to add a project / build log / event / reel / sponsor / article" instructions are in [README.md](README.md).

## Stack

- **Astro 7** (static output) + **Tailwind CSS 4** (via `@tailwindcss/vite`)
- `@astrojs/sitemap`, `@astrojs/rss`
- Self-hosted fonts: Saira Semi Condensed (display), Inter (body)
- Content: Astro content collections (Markdown + frontmatter) in `src/content/`, schemas in `src/content.config.ts`
- Images: `astro:assets` → WebP, responsive, lazy. All current images are generated placeholders (`node scripts/make-placeholders.mjs`; never overwrites real files)
- Forms: Formspree (endpoint in `src/data/site.json`)
- Hosting: **GitHub Pages** via `.github/workflows/deploy.yml` (every push to `main` + daily at 05:00 UTC). Served from the `/team-calvin-racing/` sub-folder: `astro.config.mjs` reads `SITE_URL` / `SITE_BASE` and a small build step prefixes root links. Local `npm run dev` stays at the root.

## Site map

| Route | What's there |
| --- | --- |
| `/` | Hero ("Built, not bought.", optional muted video loop), count-up stats, sticky "Partner with me", large build cards, community/partner panels, latest 3 reels (auto from Instagram if token set) |
| `/projects`, `/projects/[id]` | Magazine-style build pages: spec sheet side column, before/after slider, dated build-log timeline, "Parts & partners" box, history, related journal posts |
| `/events`, `/events/[id]` | Upcoming vs attended (by date at build time), gallery with lightbox |
| `/community` | Three pillars, Calvin's own words on men's mental health (placeholder), young people & schools route (`/contact?topic=schools`), stories, charity partners |
| `/media` | Best reels (embeds), journalism, podcast appearances, press |
| `/partner` | Who Calvin is, stats, offers, current/past partner logos, showreel slot, media kit PDF, partner enquiry form |
| `/contact` | General form + socials |
| `/journal`, `/journal/[id]`, `/rss.xml` | Topic-clustered articles, Article schema, related posts, linked builds |
| `/privacy` | Analytics explanation + opt-out button (no cookie banner, per brief) |
| `404` | "Wrong turn" |

## Key files

| File | Purpose |
| --- | --- |
| `src/data/site.json` | Headline, stats, socials, Formspree endpoint, hero video, showreel, Bang and Fuel link |
| `src/content.config.ts` | Schemas for projects, buildlog, events, media, sponsors, stories, journal |
| `src/layouts/Base.astro` | SEO/OG tags, Person schema, GA4 loader + opt-out, sticky CTA, click/outbound tracking |
| `src/lib/instagram.ts` | Build-time fetch of latest reels (needs `INSTAGRAM_TOKEN`), falls back to Markdown reels |
| `src/styles/global.css` | Colour tokens (ink, pink, blue, purple), livery stripe, race-number labels, prose styles |
| `.github/workflows/deploy.yml` | GitHub Pages deploy + daily rebuild |
| `.github/workflows/cloudflare-daily-rebuild.yml` | Daily Cloudflare rebuild via `CF_DEPLOY_HOOK` secret |
| `.env.example` | `PUBLIC_GA_ID`, `INSTAGRAM_TOKEN` |

## Environment variables / secrets

| Name | Where | Effect |
| --- | --- | --- |
| `PUBLIC_GA_ID` | GitHub → Settings → Secrets and variables → Actions → **Variables** | Turns on GA4 |
| `SITE_URL`, `SITE_BASE` | GitHub Actions **variables** (optional) | Set to `SITE_URL=https://teamracing.uk`, `SITE_BASE=/` (also the defaults) |
| `INSTAGRAM_TOKEN` | GitHub Actions **secret** | Home page pulls latest 3 reels; long-lived token, refresh every 60 days (see README) |
| `CF_DEPLOY_HOOK` | GitHub Actions secret | Daily Cloudflare rebuild (only if using Cloudflare) |

## Analytics events (GA4)

`partner_enquiry`, `contact_enquiry`, `media_kit_download`, `partner_click`, `outbound_click` (`destination`: instagram / youtube / tiktok / facebook / bang_and_fuel), `build_view` (`project`).

## Placeholders still in the site

- **All photos** (neon placeholders) and `public/og-default.jpg`
- `public/media-kit.pdf` (one-page placeholder)
- Domain: teamracing.uk (GoDaddy), custom domain set in GitHub Pages
- `site.json`: social handles (`YOUR_HANDLE`), `formEndpoint` (`YOUR_FORM_ID`), `heroVideo`, `showreel`, `bangAndFuel` (example.com)
- Projects: timeline dates ("Year TBC"), Mini/Mazda years, Impreza power ("TBC"), **Parts & partners rows are examples**
- Example content to edit or delete: `events/example-spring-show-2027.md`, all `media/example-*.md`
- Community page: `[CALVIN: …]` quote on mental health
- Journal: 5 articles are `draft: true` with `[CALVIN: …]` notes (prices, photos, show dates left blank on purpose)
- Sponsors and stories folders contain only `_example` templates (empty sections show friendly messages; the build warns "collection is empty", which is harmless)

## Not done / not verified

- No custom domain connected
- Formspree, GA4 and the Instagram feed are **untested** (no keys yet)
- Search Console and GA4 setup steps are documented in the README but not done
- Privacy: no cookie banner by request; UK rules on analytics cookies are changing, so check current ICO guidance before launch

## Suggested next steps

1. Buy the domain. Then: add `public/CNAME` with the domain, point DNS at GitHub Pages (A records `185.199.108.153`–`185.199.111.153`), set it in repo Settings → Pages → Custom domain, set the repo variables `SITE_URL` and `SITE_BASE=/`, and update `public/robots.txt`.
2. Fill `site.json` (handles, Formspree, Bang and Fuel URL) and swap in real photos.
3. Set `PUBLIC_GA_ID`; then Search Console (see README).
4. Get an Instagram token for the auto-reels feed.
5. Finish and publish the journal drafts, 1–2 a week.

## Open questions from the brief

- Domain name
- Current sponsor names and logos
- Charity / organisation partners for community and mental-health work
- Podcast hosting platform (Spotify, Apple, YouTube)

## Google Analytics & Search Console (set up 28 Nov 2026)
- **GA4:** account "Team Calvin Racing", property "teamracing.uk", Measurement ID `G-FBCPLP9PX7` (set as the `PUBLIC_GA_ID` repo variable). Optional data sharing turned off.
- **Search Console:** Domain property `teamracing.uk`, verified by a `google-site-verification` TXT record in GoDaddy DNS (don't delete it). Sitemap submitted: https://teamracing.uk/sitemap-index.xml
- Both are owned by the Google account signed in to Chrome at setup time.
