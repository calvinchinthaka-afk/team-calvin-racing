# Team Calvin Racing website: handoff

**As of:** 28 November 2026
**Status:** Live at **https://teamracing.uk** with HTTPS. It deploys automatically on every push and rebuilds daily. Real Instagram photos, reels and audience data are in. Some items are still placeholders (see below).

| | |
| --- | --- |
| Live site | https://teamracing.uk (www and the old github.io address redirect here) |
| Repo | https://github.com/calvinchinthaka-afk/team-calvin-racing (public, branch `main`) |
| Local folder | `~/Desktop/websites/tcr/team-calvin-racing` |
| Strategy / plan | `~/Desktop/websites/tcr/WEBSITE-PLAN.md` (shot list, partner proof, SEO, email list, 90-day roadmap) |
| Brief | "Team Calvin Racing" tab of the Website Briefs doc: https://claude.ai/artifact/5WtJoiLRbVY6bJAQUdNXuS |
| Sister sites | Bang and Fuel and Rare Now are in their own chat tabs. Only Team Calvin Racing is here. |

---

## Accounts and services

| Service | What's set up | Notes |
| --- | --- | --- |
| **GoDaddy** (domain `teamracing.uk`) | DNS: four `A @` records → 185.199.108.153, .109, .110, .111 (GitHub Pages). `CNAME www` → `calvinchinthaka-afk.github.io`. `TXT @ google-site-verification=…` for Search Console. | Don't delete the TXT record or the A records. GoDaddy's own NS, SOA, `_domainconnect` and `_dmarc` records are untouched. No email records yet. |
| **GitHub Pages** | Custom domain `teamracing.uk`, HTTPS enforced. The certificate is auto-issued and auto-renewed. | Repo → Settings → Pages |
| **Google Analytics 4** | Account "Team Calvin Racing", property "teamracing.uk", web stream "Team Calvin Racing website". Measurement ID **`G-FBCPLP9PX7`**. Optional data sharing and marketing emails are off. Terms (including GDPR Data Processing Terms) accepted 28 Nov 2026. | Confirmed working in Realtime. |
| **Google Search Console** | **Domain** property `teamracing.uk` (covers www and http). Verified by DNS TXT. Sitemap submitted: `https://teamracing.uk/sitemap-index.xml` | It said "Couldn't fetch" on the first try, which is normal for a new property. Re-check after a few days. |
| Google account | GA4 and Search Console are both owned by the Google account signed in to Chrome at setup (shows as "Brand Human"). | If that isn't the long-term account, add your main account as an owner. GA4: Admin → Account access. Search Console: Settings → Users and permissions. |
| Formspree | **Not set up.** | Forms won't send until `formEndpoint` in `src/data/site.json` is real. |
| Instagram Graph API | **Not set up.** | Without `INSTAGRAM_TOKEN`, the home page uses the reels listed in Markdown. |

## GitHub Actions variables and secrets

| Name | Type | Value / effect |
| --- | --- | --- |
| `PUBLIC_GA_ID` | Variable | `G-FBCPLP9PX7`. Turns on GA4. |
| `SITE_URL` | Variable | `https://teamracing.uk` (also the default in code) |
| `SITE_BASE` | Variable | `/` (also the default) |
| `INSTAGRAM_TOKEN` | Secret | Not set. Turns on the auto "latest reels" feed. It's a long-lived token: refresh it every 60 days (see README). |
| `CF_DEPLOY_HOOK` | Secret | Not used (Cloudflare only). |

## Quick start

```bash
export PATH=/opt/homebrew/bin:$PATH   # Node was installed with Homebrew
npm install
npm run dev      # http://localhost:4321 (journal drafts visible here)
npm run build    # output in dist/ (drafts left out)
```

**Deploy:** push to `main`. The site is live in about 2 minutes, which you can watch with `gh run watch`. There's also a daily rebuild at 05:00 UTC.

If content changes don't appear locally, delete the content cache: `rm -rf node_modules/.astro .astro`.

Day-to-day "how to add a build log / event / reel / sponsor / article" steps are in [README.md](README.md).

## Stack

- **Astro 7** (static) + **Tailwind CSS 4** (`@tailwindcss/vite`), plus `@astrojs/sitemap` and `@astrojs/rss`.
- **Fonts:** Saira Semi Condensed (display) and Inter, both self-hosted.
- **Content:** Markdown collections in `src/content/`. Schemas are in `src/content.config.ts`. Files starting with `_` are templates and never published.
- **Images:** `astro:assets` makes responsive WebP. The hero uses a `<picture>` element with a separate portrait crop for phones.
- **Hosting:** GitHub Pages via `.github/workflows/deploy.yml` (withastro/action, Node 24). `astro.config.mjs` still supports a sub-folder base (`prefixRootLinks`) in case the domain is ever removed.

## Design system (editorial, Koenigsegg-inspired)

- Dark `ink` background with one light `#eeedf2` section per page. Pink / blue / purple livery accents.
- Staggered two-line headlines: the second line is indented `pl-[1em]`, often pink. Small labels use `text-[11px] tracking-[.3em]` uppercase.
- Rounded `PillLink` buttons. The header floats transparent over full-screen heroes (home and build pages) and turns solid on scroll.
- The sticky "Partner with me" button sits bottom-left on desktop and is hidden on `/partner`.

## Site map

| Route | What's there |
| --- | --- |
| `/` | Full-screen Impreza hero ("Built, not bought."), build tab switcher, "Real cars. / Real audience." count-up stats, studio story, "Your brand, on the build." offers, latest reels |
| `/projects` | "Every build. / Nut and bolt.", one full-width row per build |
| `/projects/[id]` | Full-screen hero, spec strip, story, dated build log, light "How it got here" history, parts & partners, journal links, next-build link. Before/after shows only when real pairs exist. |
| `/events`, `/events/[id]` | Upcoming vs attended, reels and galleries |
| `/community` | Pillars, mental-health words (placeholder), schools route (`/contact?topic=schools`), stories, charities |
| `/media` | Top reels (Instagram + TikTok embeds), press, podcasts |
| `/partner` | Pitch, stats, top 3 reels by views, real Instagram audience (age, gender, countries), four offers, packages, case studies, studio, enquiry form |
| `/contact`, `/privacy`, `/journal`, `/rss.xml`, `404` | As named. Privacy page has the analytics opt-out; no cookie banner, per the brief. |

## Key files

| File | Purpose |
| --- | --- |
| `src/data/site.json` | Headline, stats (followers 4,740 as of 27 Nov 2026), socials (Instagram + TikTok), Formspree endpoint, hero video, showreel, Bang and Fuel link |
| `src/data/partner.json` | Everything on the Partner page: audience data, offers, packages, case studies, testimonials. Items with `"example": true` show an "Example" tag. |
| `src/content/media/*.md` | Reels and press. `views` sorts the Partner page's top reels; `featured: true` puts a reel on the home page. |
| `src/layouts/Base.astro` | SEO/OG, Person schema, GA4 loader + opt-out, sticky CTA, click tracking |
| `src/components/Header.astro` | Nav ("Builds", Events, Community, Media, Journal, Contact) and the overlay header logic |
| `src/lib/instagram.ts` | Build-time Instagram feed, falls back to Markdown |
| `scripts/make-placeholders.mjs` | Makes text-free placeholder images. Never overwrites real photos. |

## Analytics events (GA4)

| Event | Fires when |
| --- | --- |
| `partner_enquiry` | Partner form sent |
| `contact_enquiry` | Contact form sent |
| `media_kit_download` | Media kit downloaded |
| `partner_click` | A "Partner with me" button is clicked |
| `outbound_click` | A link to another site is clicked; `destination` says where |
| `build_view` | A build page is opened; `project` says which |

**To do in GA4:** once the first enquiry has come in, mark `partner_enquiry` and `contact_enquiry` as **key events** (Admin → Events), and link Search Console (Admin → Product links).

## Real content in the site

- **Photos** (from Instagram):
  - Impreza #61 at TRAX: hero, Impreza cover, TRAX event, link preview image.
  - Mini sparks frame: Mini cover and build log.
  - Neon studio: Home, Partner and Community.
  - Midnight Run: Community and that event.
  - Noel Gugliemi signing: that build log entry.
- **Reels:** Instagram (154k radiator paint, 94k engine bay, 73k Mini de-seam and others) and TikTok. View counts are shown on the Partner page.
- **Audience** (Instagram Insights, 30 days to 27 Nov 2026):
  - 4,740 followers (+14.3%).
  - 76% men; mostly aged 25–44.
  - Top countries: UK 52.5%, US 14.3%.
  - Most active: Mondays around 6pm.
- **Case study:** Bang Customs × ProXL PlastiGrip (11.3k views).

## Still placeholder / to do

- [ ] **Formspree:** set up the form endpoint in `site.json`. Until then, forms don't send.
- [ ] **Partner prices:** fill in the package prices in `partner.json` (currently "From £XXX"); then remove `"example": true`.
- [ ] **Partner proof:** add two more case studies and a real testimonial (currently examples).
- [ ] **Media kit:** replace `public/media-kit.pdf` with the real one.
- [ ] **Bang and Fuel link:** the `site.json` link still points to example.com.
- [ ] **Hero video and showreel:** both empty. They're optional; empty means hidden.
- [ ] **Photos still to supply:**
  - Mazda 323 GTX cover.
  - Events with no photo: Gravity, Porsche Drive Club, Battlesbridge.
  - `events/show-2026-*` and the journal covers.
  - A sharp **landscape** Impreza photo for the desktop hero. The current one is a frame from phone video.
- [ ] **Before/after:** add real before/after pairs (e.g. the purple engine bay) to bring the slider back.
- [ ] **Build details:** the Mini/Mazda years, the Impreza power figure and the timeline dates show "TBC"; the parts & partners rows are examples.
- [ ] **Example content:** delete `events/example-spring-show-2027.md`, `media/example-article.md` and `media/example-podcast.md`.
- [ ] **Community page:** replace the `[CALVIN: …]` mental-health quote.
- [ ] **Journal:** the 5 articles are `draft: true` with `[CALVIN: …]` notes. Finish them and publish 1–2 a week.
- [ ] **Sponsors and stories:** currently only `_example` templates.
- [ ] **Instagram token:** set one up for the auto-reels feed.
- [ ] **Socials:** add YouTube and Facebook links if wanted (only Instagram and TikTok are listed).

## Not verified

- Forms, the media kit download and the Instagram feed are untested (no keys yet).
- Search Console hasn't read the sitemap yet ("Couldn't fetch" right after submission).
- **Privacy:** there's no cookie banner, by request. UK rules on analytics cookies are changing, so check current ICO guidance.

## Suggested next steps

1. Set up Formspree, and fill in the partner package prices plus the real media kit. That makes the Partner page ready for brands.
2. In a few days, check that Search Console has read the sitemap, then use URL inspection → Request indexing on the home, Partner and build pages.
3. Get a landscape Impreza photo and a Mazda cover.
4. Publish the journal drafts (SEO), and post new reels as build-log entries.
5. Refresh the Instagram stats monthly in `site.json` and `partner.json`.

## Open questions

- Package prices (Spotlight / Build partner / Season).
- Current sponsor names and logos; charity partners.
- Podcast platform.
- Email on the domain (e.g. hello@teamracing.uk). This would need MX records in GoDaddy.

## Event listings (draft, not live yet)
- `/events` shows the confirmed shows in `src/data/listings.json` plus approved listings from Supabase. Areas and towns are in `src/lib/events-directory.ts`.
- `/events/list-your-event` is the free sign-in and dashboard. In `npm run dev` it runs in practice mode, in one browser only.
- To switch it on: create a Supabase project, run `supabase/events.sql`, add `https://teamracing.uk/events/list-your-event` as a sign-in redirect URL, connect an email sender (SMTP), set `PUBLIC_SUPABASE_URL` and `PUBLIC_SUPABASE_KEY` as GitHub repository variables, then give the site owner `role: admin` in `app_metadata`. Without the two variables the live page shows an Instagram message link instead.
- The partner and contact forms copy the message and open Instagram until `formEndpoint` in `src/data/site.json` is set.
