import { getCollection } from 'astro:content';

export const clusters: Record<string, string> = {
  'getting-started': 'Getting into car modification',
  impreza: 'Subaru Impreza',
  restoration: 'Restoration',
  'engine-bays': 'Engine bays & detailing',
  'classic-mini': 'Classic Mini',
  'car-shows': 'UK car shows',
  careers: 'Motor trade careers',
  'mental-health': "Men's mental health",
};

/** Published articles, newest first. Drafts are included only in `npm run dev`. */
export const getJournal = async () =>
  (await getCollection('journal', (j) => import.meta.env.DEV || !j.data.draft))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
