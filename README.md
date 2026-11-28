# Team Calvin Racing — website

Static site built with [Astro](https://astro.build) + Tailwind CSS. All content lives in Markdown files, so adding a build update, event or sponsor is just adding a file.

## Run it on your computer

```bash
npm install        # first time only
npm run dev        # opens http://localhost:4321 and live-reloads as you edit
npm run build      # builds the finished site into dist/
```

## Where things live

| What | Where |
|---|---|
| Stats (followers, views…), social links, form address | `src/data/site.json` |
| Projects (one file per car) | `src/content/projects/` |
| Build log entries | `src/content/buildlog/` |
| Events / car shows | `src/content/events/` |
| Reels, articles, podcast appearances, press | `src/content/media/` |
| Sponsors **and** charity partners | `src/content/sponsors/` |
| Community stories | `src/content/stories/` |
| Journal articles | `src/content/journal/` |
| Photos | `src/assets/images/…` (automatically resized and converted to WebP) |
| Media kit PDF | `public/media-kit.pdf` |

The **file name becomes the web address**: `src/content/projects/impreza-wrx.md` → `/projects/impreza-wrx`. Use lowercase and dashes.

Files that start with `_` (like `_example-sponsor.md`) are templates and are ignored by the site — copy them, drop the underscore, and fill them in.

---

## How to add…

### A new project

Create `src/content/projects/my-new-car.md`:

```markdown
---
title: Mazda 323 GTX
year: 1988                      # optional
status: in-progress             # in-progress | complete | coming-soon
order: 3                        # position in the grid (1 = first)
summary: One line shown on the project card.
cover: ../../assets/images/projects/mazda-323.jpg
coverAlt: Describe the photo for screen readers
highlights:
  - Short spec bullet
  - Another one
timeline:
  - date: "2027"
    title: Bought the car
    text: Optional extra detail
---

The full story of the car, in normal Markdown.
```

### A build log entry

Create `src/content/buildlog/2027-01-turbo-fitted.md`:

```markdown
---
title: Turbo fitted
project: impreza-wrx             # file name of the project (without .md)
date: 2027-01-14
image: ../../assets/images/build/turbo.jpg     # optional
imageAlt: New turbo on the engine stand        # optional
reel: https://www.instagram.com/reel/ABC123/   # optional – embeds the reel
---

What happened, what went wrong, what's next.
```

It appears on that project's page automatically, newest first.

### An event

Create `src/content/events/japfest-2027.md`:

```markdown
---
title: Japfest
date: 2027-05-02
location: Silverstone
summary: One or two lines for the events list.
link: https://example.com/event            # optional
gallery:
  - src: ../../assets/images/events/japfest-1.jpg
    alt: The Impreza on the stand
---

Optional write-up.
```

Events dated in the future show under **Upcoming**; past ones move to **Shows attended** automatically each time the site rebuilds.

### A reel, article, podcast episode or press mention

Create a file in `src/content/media/`:

```markdown
---
title: Engine bay reveal
type: reel                 # reel | journalism | podcast | press
platform: instagram        # reels only: instagram | youtube | tiktok | facebook
url: https://www.instagram.com/reel/ABC123/
outlet: Magazine or show name   # articles / podcasts / press
date: 2026-11-20
---
```

Paste the normal share link — the site turns it into an embed. The three newest reels appear on the home page.

### A sponsor or charity partner

Put the logo in `src/assets/images/sponsors/`, then create `src/content/sponsors/brand-name.md`:

```markdown
---
name: Brand Name
logo: ../../assets/images/sponsors/brand-name.png   # optional; name shows if no logo
url: https://brand.com
current: true          # false = shows under "Past partners"
kind: sponsor          # sponsor = Partner page, charity = Community page
---
```

### A community story

Create `src/content/stories/first-build.md`:

```markdown
---
title: Jordan's first build
date: 2026-12-01
theme: young-people     # young-people | start-your-journey | mental-health
summary: Shown on the Community page.
---

The story.
```

### A journal article

Create `src/content/journal/my-article.md`:

```markdown
---
title: "How to Remove Rust from a Car Properly"
description: "~150 characters. Shown on Google and when shared."
date: 2027-02-01
cluster: restoration      # impreza | restoration | engine-bays | classic-mini | car-shows | careers | mental-health
pillar: false             # true for the one big guide in each cluster
cover: ../../assets/images/journal/rust.jpg
coverAlt: Describe the photo
projects: [classic-mini]  # builds to link to (optional)
target: ["how to remove rust from a car"]   # searches it's aiming for (notes only)
draft: true               # visible in `npm run dev`, hidden on the live site until you set false
---

The article, in Markdown. Link to builds like [this](/projects/impreza-wrx).
```

The 5 launch articles are already written as **drafts**. Each has `[CALVIN: …]` notes where your own experience, photos and prices go. Fill those in, then change `draft: true` to `draft: false`.

Aim for 1–2 articles a week. Every article automatically gets an author byline, publish date, Article schema, related posts, a place in the RSS feed (`/rss.xml`) and the sitemap.

### Updating stats

Edit the numbers in `src/data/site.json` and the `statsUpdated` month. They update everywhere (home, partner page, page descriptions).

### Hero video and showreel

- **Home page video:** put a short, muted MP4 loop (10–20 s, 1080p, under ~8 MB) in `public/video/` and set `heroVideo` in `site.json` to e.g. `/video/impreza-loop.mp4`. Slow connections and reduced-motion users get the photo instead.
- **Partner showreel:** paste a YouTube or Instagram link into `showreel` in `site.json`.

### Swapping placeholder photos

Every image in `src/assets/images/` is a neon placeholder. Replace any file with a real photo **using the same file name** and it'll be picked up. Large JPGs straight from the camera are fine — Astro resizes them. `public/og-default.jpg` (1200×630) is the preview image used when the site is shared on social media.

---

## Contact form (free)

1. Create a free account at [formspree.io](https://formspree.io) and make a new form.
2. Copy its endpoint (looks like `https://formspree.io/f/abcdwxyz`).
3. Paste it into `formEndpoint` in `src/data/site.json`.

Both the Contact and Partner forms use it. The free plan covers 50 submissions a month.

## Deploying (free)

Push the project to a GitHub repository, then pick **one**:

**Option A — Cloudflare Pages (recommended):** Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → choose the repo.
Build command `npm run build`, output directory `dist`. Every push to `main` redeploys. Add the domain under *Custom domains*.

**Option B — GitHub Pages:** Repo → Settings → Pages → Source: *GitHub Actions*. The included `.github/workflows/deploy.yml` builds and deploys on every push to `main`. Add the domain under Settings → Pages → Custom domain.

When the domain is live, change `site:` in `astro.config.mjs` and the `Sitemap:` line in `public/robots.txt` to the real address.

## Latest Instagram reels (automatic)

The home page pulls your 3 latest Instagram reels every time the site builds. The site rebuilds every morning, so it stays fresh without you doing anything.

1. You need an Instagram **professional** account (creator or business).
2. In [Meta for Developers](https://developers.facebook.com/), create an app, add **Instagram API with Instagram Login**, and generate a long-lived access token for your account.
3. Add it as `INSTAGRAM_TOKEN` — Cloudflare: Pages project → Settings → Variables and secrets. GitHub Pages: repo → Settings → Secrets → Actions.
4. Daily rebuilds: on GitHub Pages this is already set up. On Cloudflare, create a deploy hook (Pages project → Settings → Builds → Deploy hooks) and save it as a GitHub repo secret called `CF_DEPLOY_HOOK`.

Long-lived tokens last 60 days. Refresh yours before then by opening
`https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=YOUR_TOKEN` and saving the new token.
Without a token, the site uses the reels listed in `src/content/media/`.

## Google Analytics and Search Console

**Google Analytics 4**
1. Create a GA4 property at [analytics.google.com](https://analytics.google.com) and copy the measurement ID (`G-XXXXXXXXXX`).
2. Add it as `PUBLIC_GA_ID` — Cloudflare: Settings → Variables. GitHub Pages: repo → Settings → Variables → Actions.
3. Redeploy. Analytics only loads when this is set.

Events tracked automatically:

| Event | When |
| --- | --- |
| `partner_enquiry` | Partner form sent |
| `contact_enquiry` | Contact form sent |
| `media_kit_download` | Media kit downloaded |
| `partner_click` | Any "Partner with me" button clicked |
| `outbound_click` | Link to Instagram, YouTube, TikTok, Facebook or Bang and Fuel (see `destination`) |
| `build_view` | A build page is viewed (see `project`) |

In GA4, mark `partner_enquiry` and `contact_enquiry` as **key events** (Admin → Events) so they show as conversions.

**Search Console**
1. Go to [search.google.com/search-console](https://search.google.com/search-console) → Add property → **Domain**.
2. Add the TXT record it gives you at your domain registrar's DNS settings, then click Verify.
3. Sitemaps → submit `sitemap-index.xml`.
4. After launch, use URL Inspection to check every page and journal article is indexed.
5. Link it to GA4: GA4 Admin → Product links → Search Console links.

**Where to find reports**
- Visitors, top pages, where they came from: GA4 → Reports → Engagement → Pages and screens / Acquisition.
- Form sends, media kit downloads, outbound clicks: GA4 → Reports → Engagement → Events.
- What people searched on Google to find you, and your ranking: Search Console → Performance.
- Pages Google can't index: Search Console → Indexing → Pages.

**Privacy:** `/privacy` explains the analytics and lets visitors turn it off. There is no cookie banner, as the brief asks. UK rules on analytics cookies are changing, so it's worth checking the ICO's current guidance before launch.

## Still to fill in

- Real domain (`astro.config.mjs`, `public/robots.txt`)
- Social handles (`src/data/site.json` → `socials`)
- Formspree endpoint (`src/data/site.json` → `formEndpoint`)
- Real photos, media kit PDF, reel links, sponsor and charity logos
- Project timeline dates (currently "Year TBC") and the example event / media entries
- Spec sheets, "Parts & partners" rows (currently example rows) and before/after photos in each project file
- Your own words on the Community page (`src/pages/community.astro`, look for `[CALVIN:`)
- The `[CALVIN: …]` notes in the 5 draft journal articles
- Hero video, showreel, Bang and Fuel link (`site.json`)
- `PUBLIC_GA_ID` and `INSTAGRAM_TOKEN`
