// The builds, guides, events and partnership details in one plain text file for AI tools.
// Rebuilt from the real content on every publish, so it always matches the site. Drafts are left out.
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { getJournal } from '../lib/journal';
import { getProjects, getEvents, getTopReels, fmtDate, statusLabel } from '../lib/content';
import { upcoming, when, type Listing } from '../lib/events-directory';
import official from '../data/listings.json';
import { policies } from '../data/policies';
import partner from '../data/partner.json';
import site from '../data/site.json';

export async function GET({ site: root }: APIContext) {
  const url = (p: string) => new URL(p, root).toString();
  // Site links become full addresses, and headings sit below the page's own heading.
  const md = (s = '') => s.replace(/\]\((\/[^)]*)\)/g, (_, p) => `](${url(p)})`).replace(/^(#{1,4}) /gm, '##$1 ').trim();
  const list = (items: string[]) => items.map((i) => `- ${i}`).join('\n');
  const qa = (d: { question?: string; answer?: string }) => d.question && d.answer ? `**${d.question}** ${md(d.answer)}` : '';
  const faqs = (d: { faqs: { q: string; a: string }[] }) => d.faqs.length ? `#### Questions\n\n${d.faqs.map((f) => `**${f.q}** ${md(f.a)}`).join('\n\n')}` : '';
  const join = (parts: (string | false | undefined)[]) => parts.filter(Boolean).join('\n\n');

  const logs = (await getCollection('buildlog')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  const posts = (await getJournal()).filter((p) => !p.data.draft);
  const reels = await getTopReels(10);
  const { past } = await getEvents();
  const a = partner.audience;
  const share = (l: { label: string; pct: number }[]) => l.map((x) => `${x.label} ${x.pct}%`).join(', ');

  const builds = (await getProjects()).map((p) => {
    const d = p.data;
    const log = logs.filter((l) => l.data.project.id === p.id);
    return join([
      `### ${d.title}`,
      `Page: ${url(`/projects/${p.id}/`)}\nStatus: ${statusLabel[d.status]}`,
      d.summary, qa(d), md(p.body),
      d.specs.length > 0 && list(d.specs.map((s) => `${s.label}: ${s.value}`)),
      log.length > 0 && `#### Build log\n\n${log.map((l) => `**${fmtDate(l.data.date)}: ${l.data.title}.** ${md(l.body)}`).join('\n\n')}`,
      faqs(d),
    ]);
  });

  const guides = posts.map((p) => join([
    `### ${p.data.title}`,
    `Page: ${url(`/journal/${p.id}/`)}\nBy ${p.data.author}, updated ${fmtDate(p.data.updated ?? p.data.date)}`,
    qa(p.data), md(p.body), faqs(p.data),
  ]));

  const text = join([
    `# ${site.name}: full text`,
    `> Team Calvin Racing is run by Calvin, a UK motoring journalist, car podcaster and content creator who builds custom cars. This file holds the builds, guides, events and partnership details from ${url('/')}. For a short summary, see ${url('/llms.txt')}.`,
    `## Work with Calvin\n\nPage: ${url('/partner/')}\nMedia kit: ${url('/media-kit.pdf')}`,
    `Calvin is taking on brand collaborations for 2027: paint, parts and kit, unboxed, applied and tested on a real build, on camera.`,
    `### Ways to work together\n\n${list(partner.offers.map((o) => `${o.title}: ${o.text}`))}`,
    partner.packages.items.length > 0 && `### Packages\n\nPrices are given on request.\n\n${list(partner.packages.items.map((k) => `${k.name}: ${k.summary} Includes: ${k.includes.join(', ')}.`))}`,
    `### Audience\n\nSource: ${a.source}.\n\n${list([`${site.stats[1].value} views in 30 days`, `${a.followers} Instagram followers`, `Age: ${share(a.age)}`, `Gender: ${share(a.gender)}`, `Top countries: ${share(a.countries)}`])}`,
    `### Most-watched reels\n\nInstagram views on ${site.viewsChecked}.\n\n${list(reels.map((r) => `[${r.title}](${r.url}): ${r.views} views`))}`,
    `## Builds`, ...builds,
    `## Guides`, ...guides,
    `## Upcoming UK car events\n\nCheck dates with the organiser before you travel. Full directory: ${url('/events/')}`,
    list(upcoming(official as Listing[]).map((e) => `${e.title}: ${when(e)} ${e.starts.slice(0, 4)}, ${e.venue}, ${e.region}. ${e.summary}${e.link ? ` ${e.link}` : ''}`)),
    `## Shows and meets so far\n\n${list(past.map((e) => `${e.data.title}, ${fmtDate(e.data.date)}, ${e.data.location}. ${e.data.summary} ${url(`/events/${e.id}/`)}`))}`,
    `## Policies\n\n${list(policies.pages.map((p) => `[${p.label}](${url(p.href + (p.href.endsWith('/') ? '' : '/'))})`))}`,
    `## Contact\n\n${list([`Contact page: ${url('/contact/')}`, ...site.socials.map((s) => `${s.name}: ${s.url}`)])}`,
  ]);
  return new Response(text + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
