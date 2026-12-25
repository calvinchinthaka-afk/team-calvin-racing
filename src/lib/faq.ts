export type Faq = { q: string; a: string };
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** Answers are plain text with optional [links](/page). */
export const faqHtml = (a: string) =>
  esc(a).replace(/\[([^\]]+)\]\(([^)\s"]+)\)/g, (_, t, u) => `<a href="${u}"${u.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`);
export const faqText = (a: string) => a.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
export const faqSchema = (list: Faq[]) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: list.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: faqText(f.a) } })),
});
export const crumbSchema = (site: URL | undefined, list: [string, string][]) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: list.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: new URL(path, site).toString() })),
});
