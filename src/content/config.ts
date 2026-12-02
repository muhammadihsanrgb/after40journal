import { defineCollection, z } from 'astro:content';

const articles = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    topic: z.enum(['energy', 'prostate', 'hormones', 'guides']).default('energy'),
    draft: z.boolean().default(false),
    /** Set this once a ClickBank offer is chosen. */
    hoplink: z.string().optional(),
  }),
});

export const collections = { articles };
