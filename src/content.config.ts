import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * One Markdown file per case study. Every field follows the site plan's
 * template: Problem, What I built, Stack, Scale, Status, What I learned.
 * Quoted phrases are David's own words and must stay verbatim.
 */
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    short: z.string(),
    order: z.number(),
    pitch: z.string(),
    context: z.string().optional(),
    status: z.enum(['running', 'progress', 'planned']),
    statusLabel: z.string(),
    problem: z.string(),
    built: z.array(z.string()),
    stack: z.array(z.string()),
    scale: z.string(),
    /** Only David's own words. Leave it out rather than guess; the row is then hidden. */
    learned: z.string().optional(),
    /** Optional link to an isolated public demo (synthetic data only). */
    demo: z
      .object({
        label: z.string(),
        href: z.url(),
        note: z.string().optional(),
      })
      .optional(),
    /** Optional link to a public source repository (used for this portfolio's own repo). */
    repo: z
      .object({
        label: z.string(),
        href: z.url(),
        note: z.string().optional(),
      })
      .optional(),
    featured: z.boolean().default(false),
    /** Drafts render in dev only (the deployment sheet waits for launch). */
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects };
