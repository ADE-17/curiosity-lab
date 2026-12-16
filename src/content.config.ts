import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';
import { parse as parseYaml } from 'yaml';

// YAML lists do not need an `id` per item: one is generated from the position.
const list = (text: string) =>
  ((parseYaml(text) as Record<string, unknown>[] | null) ?? []).map((item, i) => ({
    id: String(item.id ?? i + 1),
    ...item,
  }));

const people = defineCollection({
  loader: glob({ base: './src/content/people', pattern: '*.md' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    group: z.enum(['pi', 'postdoc', 'phd', 'staff', 'student', 'alumni']),
    order: z.number().default(100),
    pronouns: z.string().optional(),
    email: z.string().optional(),
    office: z.string().optional(),
    since: z.string().optional(),
    intro: z.string().optional(),
    interests: z.array(z.string()).default([]),
    collaboration: z.string().optional(),
    outside: z.string().optional(),
    links: z.record(z.string(), z.string()).default({}),
  }),
});

const news = defineCollection({
  loader: file('src/content/news.yaml', { parser: list }),
  schema: z.object({
    date: z.string().regex(/^\d{4}-\d{2}$/, 'Use YYYY-MM, in quotes'),
    text: z.string(),
  }),
});

const publications = defineCollection({
  loader: file('src/content/publications.yaml', { parser: list }),
  schema: z.object({
    title: z.string(),
    authors: z.string(),
    venue: z.string(),
    year: z.number(),
    url: z.string().optional(),
    code: z.string().optional(),
    selected: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: file('src/content/projects.yaml', { parser: list }),
  schema: z.object({
    name: z.string(),
    url: z.string().optional(),
    // File name (without extension) of the logo in src/assets/projects/.
    logo: z.string().optional(),
    funder: z.string().optional(),
  }),
});

const research = defineCollection({
  loader: file('src/content/research.yaml', { parser: list }),
  schema: z.object({
    title: z.string(),
    keywords: z.string(),
  }),
});

const openings = defineCollection({
  loader: file('src/content/openings.yaml', { parser: list }),
  schema: z.object({
    title: z.string(),
    deadline: z.string().optional(),
    url: z.string().optional(),
  }),
});

const gallery = defineCollection({
  loader: file('src/content/gallery.yaml', { parser: list }),
  schema: z.object({
    image: z.string(),
    caption: z.string(),
    landing: z.boolean().default(false),
    focus: z.enum(['top', 'center', 'bottom']).default('center'),
  }),
});

const alumni = defineCollection({
  loader: file('src/content/alumni.yaml', { parser: list }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    period: z.coerce.string().optional(),
    url: z.string().optional(),
  }),
});

export const collections = { people, news, publications, projects, research, openings, gallery, alumni };
