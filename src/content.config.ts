import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const news = defineCollection({
  // id = "el/<slug>" or "en/<slug>"
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/news' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      excerpt: z.string(),
      cover: image().optional().nullable(),
      coverAlt: z.string().optional().nullable(),
    }),
});

const projects = defineCollection({
  // id = "el/<slug>" or "en/<slug>"
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z.string(),
      location: z.string().optional().nullable(),
      year: z.string().optional().nullable(),
      client: z.string().optional().nullable(),
      order: z.number().optional().nullable(),
      summary: z.string(),
      cover: image().optional().nullable(),
      coverAlt: z.string().optional().nullable(),
      gallery: z.array(image()).optional().default([]),
    }),
});

export const collections = { news, projects };
