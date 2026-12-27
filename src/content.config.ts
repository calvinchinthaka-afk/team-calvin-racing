import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Shown at the top and bottom of guides and build pages, and sent to Google as FAQ data.
const qa = {
  question: z.string().optional(),
  answer: z.string().optional(), // 40 to 60 words
  faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
};

// Every collection is a folder of Markdown files in src/content/<name>/.
// The file name becomes the URL slug, e.g. projects/impreza-wrx.md -> /projects/impreza-wrx

const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Clearer title for Google and the browser tab (optional) */
      seoTitle: z.string().optional(),
      year: z.number().optional(),
      status: z.enum(['in-progress', 'complete', 'coming-soon']),
      summary: z.string(),
      cover: image(),
      /** Taller photo for phones (optional) */
      coverPhone: image().optional(),
      coverAlt: z.string(),
      order: z.number().default(99),
      highlights: z.array(z.string()).default([]),
      // Spec sheet shown in the side column
      specs: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      // Before / after sliders
      beforeAfter: z
        .array(z.object({ before: image(), after: image(), caption: z.string() }))
        .default([]),
      // "Parts and partners" box – credits brands whose products went into the build.
      // `sponsor` = file name of a sponsor in src/content/sponsors (optional) to show their logo/link.
      parts: z
        .array(z.object({ product: z.string(), brand: z.string(), usedFor: z.string().optional(), sponsor: z.string().optional(), url: z.string().url().optional() }))
        .default([]),
      timeline: z
        .array(z.object({ date: z.string(), title: z.string(), text: z.string().optional() }))
        .default([]),
      updated: z.coerce.date().optional(),
      ...qa,
    }),
});

const buildlog = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/buildlog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      project: reference('projects'),
      date: z.coerce.date(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      reel: z.string().url().optional(),
    }),
});

const events = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/events' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      location: z.string(),
      summary: z.string(),
      link: z.string().url().optional(),
      reel: z.string().url().optional(), // Instagram / TikTok / YouTube link, embedded on the event page
      gallery: z.array(z.object({ src: image(), alt: z.string() })).default([]),
    }),
});

const media = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/media' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    type: z.enum(['journalism', 'podcast', 'reel', 'press']),
    date: z.coerce.date(),
    outlet: z.string().optional(),
    url: z.string().url().optional(),
    // For reels: which platform the url is on, so the right embed is used.
    platform: z.enum(['instagram', 'youtube', 'tiktok', 'facebook']).optional(),
    featured: z.boolean().default(false),
    cover: image().optional(), // portrait still from the reel; shows it as a card linking to Instagram
    views: z.string().optional(), // e.g. "154k" — shown on the Partner page
  }),
});

const sponsors = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/sponsors' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      logo: image().optional(),
      url: z.string().url().optional(),
      current: z.boolean().default(true),
      // 'sponsor' = brand partner, 'charity' = community / mental-health partner
      kind: z.enum(['sponsor', 'charity']).default('sponsor'),
    }),
});

const stories = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/stories' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    theme: z.enum(['young-people', 'start-your-journey', 'mental-health']),
    summary: z.string(),
  }),
});

const journal = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/journal' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(), // ~150 characters, used for Google and social previews
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      author: z.string().default('Calvin'),
      cluster: z.enum(['getting-started', 'impreza', 'restoration', 'engine-bays', 'classic-mini', 'car-shows', 'careers', 'mental-health']),
      pillar: z.boolean().default(false), // the in-depth "main" article of its cluster
      cover: image(),
      coverAlt: z.string(),
      projects: z.array(reference('projects')).default([]), // builds this article links to
      target: z.array(z.string()).default([]), // searches this article aims at (notes only, not shown)
      ...qa,
      draft: z.boolean().default(false), // drafts show in `npm run dev` but are left out of the live site
    }),
});

export const collections = { projects, buildlog, events, media, sponsors, stories, journal };
