// This file describes the shape of every piece of content on the site.
// If a club file or a news post has a typo or a missing field, the build stops
// and says exactly which file and which field is wrong.

import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const clubCategories = ["Technical", "Open source", "Alumni", "Social", "Other"] as const;

// One YAML file per club in src/content/clubs.
// The file name (without .yaml) becomes the club id and its page address, for example /clubs/citc/.
const clubs = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/clubs" }),
  schema: z.object({
    // The short name shown on cards and in the page title, for example "CITC".
    name: z.string().min(1),
    // The long name, if the short one is an acronym. Shown on the club page.
    fullName: z.string().optional(),
    category: z.enum(clubCategories).optional(),
    // Lower numbers appear first. Clubs with the same number are sorted by name.
    order: z.number().default(100),
    // One or two sentences. Shown on the card and used as the search engine description.
    // Keep it under 160 characters so Google does not cut it off.
    summary: z.string().max(160, "Keep the summary under 160 characters").default(""),
    // The full explanation shown on the club page. Separate paragraphs with a blank line.
    // A club with an empty description is hidden from search engines until it has one.
    description: z.string().default(""),
    // A short list of things the club does or runs.
    activities: z.array(z.string().min(1)).default([]),
    // The year the club started, if known.
    founded: z.number().int().min(1990).max(2100).optional(),
    // Path to the club logo in public/, for example "/logos/CITC.png".
    logo: z.string().optional(),
    // The colour behind the logo. Use the logo image's own background colour so the panel looks seamless.
    logoBackground: z.string().regex(/^#[0-9a-fA-F]{6}$/, "Use a colour like #ffffff").default("#ffffff"),
    // "contain" shows the whole image. "cover" fills the panel and may crop the edges, for artwork with a gradient background.
    logoFit: z.enum(["contain", "cover"]).default("contain"),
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
    // Where the college is active online. Shown as cards in the "NCIT online" section and in the footer.
    social: z
      .array(
        z.object({
          name: z.string().min(1),
          // For example Facebook, Website or GitHub. Used for the card label and structured data.
          platform: z.string().min(1),
          description: z.string().min(1),
          // Leave as "" until the link is known. The card then shows "Link coming soon".
          url: z.union([z.url(), z.literal("")]).default(""),
        }),
      )
      .default([]),
    repoUrl: z.url(),
  }),
});

export const collections = { clubs, news, site };
