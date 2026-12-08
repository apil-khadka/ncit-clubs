// This file describes the shape of every piece of content on the site.
// If a club file or a news post has a typo or a missing field, the build stops
// and says exactly which file and which field is wrong.

import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const clubCategories = ["Technical", "Open source", "Alumni", "Social", "Other"] as const;

// One YAML file per club in src/content/clubs.
// The file name (without .yaml) becomes the club id and the page anchor, for example /#citc.
const clubs = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/clubs" }),
  schema: z.object({
    name: z.string().min(1),
    category: z.enum(clubCategories).optional(),
    // Lower numbers appear first. Clubs with the same number are sorted by name.
    order: z.number().default(100),
    description: z.string().default(""),
    activities: z.string().default(""),
    howToJoin: z.string().default(""),
    // The main sign up link. It becomes the dark "Join this club" button.
    join: z.url().optional(),
    // Any other links, shown as outline buttons in the order written.
    links: z
      .array(
        z.object({
          label: z.string().min(1),
          url: z.url(),
        }),
      )
      .default([]),
  }),
});

// One Markdown file per post in src/content/news.
const news = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/news" }),
  schema: z.object({
    title: z.string().min(1),
    date: z.coerce.date(),
    // One or two sentences shown on the news list and on the home page.
    summary: z.string().min(1),
    // Optional. The id of the club that wrote the post, for example citc.
    club: reference("clubs").optional(),
    // Set to true to keep a post out of the site while it is being written.
    draft: z.boolean().default(false),
  }),
});

// A single file with settings that are used across the whole site.
const site = defineCollection({
  loader: glob({ pattern: "site.yaml", base: "./src/content/site" }),
  schema: z.object({
    facebookName: z.string().min(1),
    // Leave as "" until the page link is known. The Facebook buttons show as unavailable.
    facebookUrl: z.union([z.url(), z.literal("")]).default(""),
    repoUrl: z.url(),
  }),
});

export const collections = { clubs, news, site };
