import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    /** Primary editorial track */
    category: z.enum(['ai-era', 'golang', 'modern-ways']),
    tags: z.array(z.string()).default([]),
    /** Drafts are kept out of listings, RSS, and sitemap routes */
    draft: z.boolean().default(false),
    /** Path under /public, e.g. /images/blog/my-post/hero.png */
    heroImage: z.string().optional(),
    heroImageAlt: z.string().optional(),
    /** Original publication URL (e.g. Medium) for attribution / syndication */
    canonicalUrl: z.string().url().optional(),
  }),
});

export const collections = { blog };
