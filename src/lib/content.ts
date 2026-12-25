import { getCollection } from 'astro:content';

export const fmtDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/London' });

export const getProjects = async () =>
  (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);

export const getEvents = async () => {
  const all = (await getCollection('events')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  // "Upcoming" is worked out at build time; redeploys (every push) keep it fresh.
  const today = new Date(new Date().toDateString());
  return {
    upcoming: all.filter((e) => e.data.date >= today).reverse(),
    past: all.filter((e) => e.data.date < today),
  };
};

export const getMedia = async () =>
  (await getCollection('media')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

/** Split a title into two lines for staggered headlines: "2005 Subaru Impreza WRX" -> ["2005 Subaru", "Impreza WRX"]. */
export const splitTitle = (t: string): [string, string] => {
  const w = t.split(' ');
  if (w.length < 2) return [t, ''];
  const k = Math.floor(w.length / 2);
  return [w.slice(0, k).join(' '), w.slice(k).join(' ')];
};

export const statusLabel = { 'in-progress': 'Build in progress', complete: 'Complete', 'coming-soon': 'Coming in 2027' } as const;

/** "154k" -> 154000, so reels can be ranked by real views. */
export const viewsNum = (v = '') => {
  const m = v.replace(/,/g, '').match(/([\d.]+)\s*([km])?/i);
  return m ? parseFloat(m[1]) * (m[2] ? (m[2].toLowerCase() === 'k' ? 1e3 : 1e6) : 1) : 0;
};

/** Reels with a cover image, most-viewed first. */
export const getTopReels = async (limit = 9) =>
  (await getMedia())
    .flatMap(({ data: d }) => (d.type === 'reel' && d.url && d.cover ? [{ title: d.title, url: d.url, cover: d.cover, views: d.views }] : []))
    .sort((a, b) => viewsNum(b.views) - viewsNum(a.views))
    .slice(0, limit);
