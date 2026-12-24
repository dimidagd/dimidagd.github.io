import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const posts = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().optional(), // title for search results, if the page title is too vague
    description: z.string().optional(), // description for search results, if summary is too long or short
    summary: z.string().optional(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    series: z.string().optional(),
    image: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const publications = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/publications" }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    date: z.coerce.date(),
    venue: z.string(),
    description: z.string(), // for search results, about 150 characters
    doi: z.string().optional(),
    pdf: z.string().optional(),
    summary: z.string().optional(),
  }),
});

export const collections = { posts, publications };
