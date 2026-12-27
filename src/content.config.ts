/**
 * Content collections — typed Markdown content.
 * Docs: https://docs.astro.build/en/guides/content-collections/
 *
 * Each collection points a `glob()` loader at a folder of Markdown files and
 * validates every file's frontmatter against a zod schema. A typo such as a
 * missing `date` fails the build with a clear error instead of silently
 * rendering a broken page.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { ILLUSTRATIONS } from './components/illustrations/registry';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  // `image` is a helper Astro passes in: it validates that the path points to a
  // real image file and lets astro:assets optimise it at build time.
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Short caption for the card's label bar. Falls back to `title`. */
      label: z.string().optional(),
      summary: z.string(),
      tags: z.array(z.string()).default([]),
      /** Sticker illustration shown on the project card. */
      illustration: z.enum(ILLUSTRATIONS).optional(),
      /** Card colour scheme from the Figma design. */
      theme: z.enum(['light', 'dark']).default('light'),
      /** Full-bleed image for the featured card, relative to the .md file (e.g. src/assets/images/…). */
      cover: image().optional(),
      /** Looping, muted video that plays over the cover on the featured card (a file in public/, e.g. "/demo.mp4"). */
      video: z.string().optional(),
      repo: z.string().optional(),
      demo: z.string().optional(),
      /** Link to a paper or report, if there is one. */
      paper: z.string().optional(),
      /** Exactly one project should be featured on the homepage. */
      featured: z.boolean().default(false),
      /** Lower numbers come first. */
      order: z.number().default(100),
      draft: z.boolean().default(false),
    }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, notes };
