# Team Calvin Racing website: handoff

**As of:** 30 December 2026
**Status:** Live at https://teamracing.uk. Everything built so far is published. The logo is the one open design decision.

This file is in a **public** repository. Keep private details (email addresses, insurance, prices not yet announced) out of it.

| | |
| --- | --- |
| Live site | https://teamracing.uk |
| Repo | https://github.com/calvinchinthaka-afk/team-calvin-racing (public, branch `main`) |
| Local folder | `~/Desktop/Calvin Agent Move/websites/tcr/team-calvin-racing` |
| Plan | `../WEBSITE-PLAN.md`, one folder up and deliberately outside the public repo |
| How to add content | [README.md](README.md) |
| Site check to paste into a chat | [WEBSITE-CHECK-INSTRUCTIONS.md](WEBSITE-CHECK-INSTRUCTIONS.md) |

## Goal

A premium, easy site that makes brands and car people want to work with Calvin (@teamcalvinracing) in 2027, found on Google and readable by AI assistants. Phone and iPad layouts matter most.

## Start here

1. **Logo:** Calvin has seen 60 ideas and 36 colour versions and hasn't picked one. See "Logo" below.
2. **Forms:** they don't send yet. This is the biggest gap for winning brand work. See "Waiting on Calvin".
3. Otherwise, wait for Calvin's next request.

## Working rules

- Only work on this website. Leave Rare Now, Bang and Fuel, chinthaka.co.uk and any other site alone.
- Ask before publishing, committing, pushing, deleting, or creating accounts. Calvin's usual yes is "Yes, publish".
- Never enter passwords or codes for Calvin.
- Never invent facts, prices, results, dates or qualifications. Leave them out and list them.
- Other sites Calvin names (Aston Martin, Koenigsegg, Assouline, CarEvents, Rare Now) are inspiration. Don't copy their design, wording or listings.
- Don't carry details over from chinthaka.co.uk, the photography business, until Calvin confirms they apply to racing.
- The no-cookie-banner choice is on hold: Calvin said "Not now". Don't raise it again unless asked.
- British English, short plain sentences, sentence case. No em dashes, middle-dot strings or uppercase labels.

## Run, check and publish

```bash
export PATH=/opt/homebrew/bin:$PATH
npm install
npm run dev      # http://localhost:4321, journal drafts visible
npm run build    # output in dist/, drafts left out
```

- **Preview in the Claude app:** `tcr-site` in `../.claude/launch.json`, port 4331.
- **Publish:** push to `main`. GitHub Actions deploys in about a minute. It also rebuilds daily at 05:00 UTC, which moves past events.
- **Commit files by name, not `git add .`**, so `logo-ideas/` isn't published by accident.
- **Content error 500 in the preview after a schema change:** stop the server, move `.astro/data-store.json` aside, then restart.
- **Before publishing:** build, check internal links, then check 320, 375, 390, 430, 768, 820, 1024, 1280 and 1440 wide for sideways scroll, contrast and cut-off text.

The browser test scripts and logo generators were in a temporary folder (`/private/tmp/claude-502/s/955130941372/scratchpad/pw`). A restart can clear it. They aren't needed to build the site.

## What's been published

| Commit | What changed |
| --- | --- |
| 30 December 2026 | 2027 upgrades: 10 more shows, "UK car shows 2027" guide, cars, steps and FAQs on the partnership page, workshop news on the home page, phone icons, software updates |
| 27 December 2026 | Partnership page with key numbers, packages and media kit, home page numbers, clearer Google titles, `llms-full.txt` |
| `fa31222` | Policies page rewritten with 22 sections and an "On this page" list |
| `f3ad914` | Taller Mini photo on phones |
| `9a11f9e` | Showroom look: white pages, full-screen build slides, centred logo, new menu |
| `75dd92a` | Policies, mission, about and collaborations pages, FAQs, `llms.txt`, phone and iPad fixes |
| `1187ca8` | UK events directory and partnership enquiries page |
| `2d962fc` | 10 car modification guides |
| `c969cfc` | 2027 brand collaborations and real top reels |

The local branches `brand-collabs-2027`, `guides`, `calmer-home` and `showroom-redesign` all point to commits already in `main`.

## Stack and design

- Astro 7 (static), Tailwind CSS 4, Markdown collections with schemas in `src/content.config.ts`, sitemap and RSS.
- White showroom style: full-screen car photos, plenty of space, few words.
- Colours are in the `@theme` block of the stylesheet in `src/styles/`. Text `#121212`, accent cobalt `#1f2fd0`. Pink `#ff2d95`, blue `#1fa2ff` and purple `#8b2cf5` are for the logo only.
- Commissioner Variable for headings (with its flared `FLAR` setting) and text. Archivo for the logo only.
- The header is dark and see-through on the home and build pages, and white everywhere else.

## Pages

| Address | What's there |
| --- | --- |
| `/` | Full-screen build slides and the way in to everything else |
| `/projects`, `/projects/[id]` | Impreza WRX, Classic Mini, Mazda 323 GTX (coming 2027) |
| `/events`, `/events/[id]` | UK events directory with filters, plus shows attended |
| `/events/list-your-event` | Free event listing. Shows an Instagram link until Supabase is set up |
| `/journal`, `/journal/[id]` | 11 published guides, 4 drafts |
| `/partner`, `/collaborations`, `/contact` | Partnership enquiries and contact |
| `/about`, `/mission`, `/community`, `/media` | About Calvin, the mission, community, reels |
| `/policies` | All 22 policies |
| `/privacy`, `/terms`, `/accessibility`, `/environmental-responsibility`, `/image-and-ai-policy` | Separate policy pages |
| `/site-map`, `/llms.txt`, `/llms-full.txt`, `/rss.xml`, 404 | Supporting pages |

## Key files

| File | Purpose |
| --- | --- |
| `src/data/site.json` | Headline, follower stats, social links, form address |
| `src/data/partner.json` | Audience, offers, packages, case studies, testimonials. Packages show without a price until `from` is filled in. Entries marked `"example": true` don't appear on the live page |
| `scripts/make-media-kit.mjs` | Makes `public/media-kit.pdf` from the site's own numbers. Run it after changing `site.json`, `partner.json` or reel views |
| `src/data/links.ts` | Footer and site map links |
| `src/data/listings.json` | Confirmed shows in the events directory |
| `src/pages/policies.astro` | Policies. The `S` map sets the order and numbering |
| `src/layouts/Base.astro` | Titles, sharing details, structured data, analytics |
| `src/components/Header.astro` | Logo and menu |
| `src/components/Cover.astro` | Full-screen build photo. Optional `coverPhone` gives phones a taller one |
| `src/lib/events-directory.ts`, `events-store.ts` | Event areas and listing storage |
| `supabase/events.sql` | Database set-up for event listings |

## Logo (undecided)

The live logo hasn't changed. All ideas are in `logo-ideas/`, which is on this computer only and isn't in Git. Back it up before moving or cleaning the project.

| Numbers | Style | Picture |
| --- | --- | --- |
| 1–12 | First ideas | `12-logo-ideas.png` |
| 13–24 | Black, white and grey | `12-black-and-white-ideas.png` |
| 25–36 | Geometric | `12-geometric-ideas.png` |
| 37–48 | Car badges | `12-car-badge-ideas.png` |
| 39, 40, 41, 42, 46, 48 | Colour versions A–F | `36-colour-versions.png` |
| 49–60 | Completely different styles | `12-new-styles.png` |

- **Feedback so far:** "not happy" twice. Calvin asked for something closer to car logos, then more colour, then a completely different look. No comment yet on 49–60.
- **Next:** when Calvin names a number or style, develop it and show it on the site, a T-shirt, a sticker and the car.
- **Before using one:** no trade mark checks have been done on any of them.

## Early 2027 launch plan

The site is already live, so this is about promoting it.

| When | What |
| --- | --- |
| By 15 January | Form link, package prices, fresh audience numbers, real Mazda and Mini photos |
| 18 to 31 January | Test enquiries on a real iPhone and iPad, choose the logo, send the media kit to a first list of brands |
| February | Launch post and links in the Instagram and TikTok bios, before Race Retro (19 to 21 February) and Car Culture UK (27 to 28 February) |
| March | Mazda reveal if the car is ready, results from the first month, Tunerfest South (29 March) |

## Accounts and services

| Service | State |
| --- | --- |
| GoDaddy (`teamracing.uk`) | DNS points to GitHub Pages. Keep the four A records, the `www` CNAME and the Google verification TXT record |
| GitHub Pages | Custom domain with HTTPS |
| Google Analytics 4 | On, using the `PUBLIC_GA_ID` repository variable |
| Google Search Console | Recorded as verified, with the sitemap submitted, on 28 November 2026. Google hadn't read it then and it hasn't been checked since |
| Formspree | Not set up. Forms copy the message and open Instagram instead |
| Supabase | Not set up. Needed for event listing sign-in |
| Instagram feed token | Not set up. Reels come from Markdown files |

**To switch on event listings:**

1. Create a Supabase project (ask Calvin first) and run `supabase/events.sql`.
2. Add `https://teamracing.uk/events/list-your-event` as a sign-in redirect address.
3. Connect an email sender.
4. Set `PUBLIC_SUPABASE_URL` and `PUBLIC_SUPABASE_KEY` as GitHub repository variables.
5. Give Calvin's account `role: admin` in `app_metadata`.

## Waiting on Calvin

**For brand work**
- [ ] Form address from Formspree, for `formEndpoint` in `site.json`
- [ ] Package prices (the page says to ask for one)
- [ ] Two more case studies and a real testimonial

**For policies**
- [ ] Whether the ICO registration covers Team Calvin Racing
- [ ] Whether the insurance covers cars, workshop visits and displays
- [ ] Whether to mention a DBS check for school and college visits
- [ ] A contact email for the privacy page

**For content**
- [ ] Photos: a wide, sharp Impreza, the whole Mini and the real Mazda
- [ ] The shows Calvin will attend in 2027
- [ ] Impreza power figure and parts list, and build dates for the Impreza and Mini
- [ ] Mini and Impreza stories, and Calvin's own words on mental health
- [ ] Missing details in the 4 draft guides, marked `[CALVIN: …]`: buying an Impreza, starting a Mini restoration, removing rust, powder coating vs painting

**Regular jobs**
- [ ] Add the Japfest and TRAX 2027 dates when they're announced, to `listings.json` and the show guide
- [ ] Check the 2027 show dates again each month. The guide's table is typed in by hand, so change it when `listings.json` changes
- [ ] Check Search Console has read `https://teamracing.uk/sitemap-index.xml`
- [ ] Refresh the follower numbers in `site.json` and `partner.json` (last updated 27 November 2026), then run `node scripts/make-media-kit.mjs`

## Checks

**30 December 2026:** all 39 pages checked from 320 to 1440 wide, with accessibility checks at 390 and 820. No layout faults or broken internal links. `npm audit` still reports issues inside the SVG tool Astro uses while building. It only handles this site's own files and isn't sent to visitors, so wait for Astro's own fix and don't run `npm audit fix --force`, which would install an older Astro.

**27 December 2026, before publishing:** all 38 pages checked from 320 to 1440 wide with no layout faults or broken internal links.

**26 December 2026:** the policies page loads, the sitemap lists 37 pages, the latest daily deploy succeeded, and no placeholder text was found on the partner, community, media, contact, collaborations, about, Impreza or Mini pages.

**25 December 2026, when the last changes were published:** no broken internal links, and the policies page was clean from 320 to 1440 wide. The showroom look was checked live at phone and iPad sizes, including the menu, slides and events filter.

**Not tested:** a real iPhone or iPad, Safari, form sending, and live event listing sign-in.
