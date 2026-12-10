import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.date(),
    lang: z.string().default('en'),
    tags: z.array(z.string()).default([]),
    readTime: z.string().default('5 min read'),
  }),
});

export const collections = {
  blog,
};
