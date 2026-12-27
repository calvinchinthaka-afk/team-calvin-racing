// Plain summary of the site for AI tools, rebuilt from the real content on every publish.
import type { APIContext } from 'astro';
import { getJournal } from '../lib/journal';
import { getProjects, fmtDate } from '../lib/content';
import { faqText } from '../lib/faq';
import { upcoming, when, type Listing } from '../lib/events-directory';
import official from '../data/listings.json';
import { policies } from '../data/policies';
import site from '../data/site.json';

export async function GET({ site: root }: APIContext) {
  const url = (p: string) => new URL(p, root).toString();
  const posts = (await getJournal()).filter((p) => !p.data.draft);
  const text = `# ${site.name}

> Team Calvin Racing is run by Calvin, a UK motoring journalist, car podcaster and content creator who builds custom cars. The site covers the builds, UK car events, practical guides to modifying cars, and partnership enquiries for 2027.

## Key pages

- [Full text](${url('/llms-full.txt')}): the builds, guides, events and partnership details in one file
- [Builds](${url('/projects/')}): the cars, with specs and dated build logs
- [UK car events](${url('/events/')}): shows, meets and club events by region and town
- [List your event](${url('/events/list-your-event/')}): free listings for car clubs and organisers
- [Partnership enquiries](${url('/partner/')}): how brands can work with Calvin, with packages and audience figures. [Media kit](${url('/media-kit.pdf')})
- [Journal](${url('/journal/')}): guides and opinions
- [Community](${url('/community/')}): young people, the motor trade and men's mental health
- [About](${url('/about/')}): who Calvin is and what Team Calvin Racing does
- [Our mission](${url('/mission/')}): getting more people building cars
- [Collaborations](${url('/collaborations/')}): for garages, makers, creators, car clubs, schools and colleges
- [Contact](${url('/contact/')})

## Builds

${(await getProjects()).map((p) => `- [${p.data.title}](${url(`/projects/${p.id}/`)}): ${p.data.summary}`).join('\n')}

## Guides

${posts.map((p) => `- [${p.data.title}](${url(`/journal/${p.id}/`)}): ${p.data.question ? p.data.question + ' ' : ''}${faqText(p.data.answer ?? p.data.description)} Updated ${fmtDate(p.data.updated ?? p.data.date)}.`).join('\n')}

## Upcoming UK events listed

${upcoming(official as Listing[]).map((e) => `- ${e.title}: ${when(e)}, ${e.venue}, ${e.region}${e.link ? `. ${e.link}` : ''}`).join('\n')}

## Policies

${policies.pages.map((p) => `- [${p.label}](${url(p.href + (p.href.endsWith('/') ? '' : '/'))})`).join('\n')}

## Social

${site.socials.map((s) => `- ${s.name}: ${s.url}`).join('\n')}
`;
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
