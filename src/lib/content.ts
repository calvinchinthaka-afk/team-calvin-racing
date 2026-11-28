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
