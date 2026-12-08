// Small helpers that read content and put it in the order the pages need.

import { getCollection, getEntry } from "astro:content";
import type { CollectionEntry } from "astro:content";

export type Club = CollectionEntry<"clubs">;

export async function getSite() {
  const entry = await getEntry("site", "site");
  if (!entry) {
    throw new Error("Missing src/content/site/site.yaml");
  }
  return entry.data;
}

// Clubs sorted by the `order` number, then by name.
export async function getClubs() {
  const clubs = await getCollection("clubs");

  clubs.sort(function (a, b) {
    if (a.data.order !== b.data.order) {
      return a.data.order - b.data.order;
    }
    return a.data.name.localeCompare(b.data.name);
  });

  return clubs;
}

// A club page is only shown to search engines once the club has a real description.
// Until then it stays out of the sitemap and carries a noindex tag.
export function hasContent(club: Club): boolean {
  return club.data.description.trim() !== "";
}

// The text shown on the card. Falls back to an honest note when nobody has written one yet.
export function cardSummary(club: Club): string {
  return club.data.summary !== "" ? club.data.summary : "Details coming soon. You can help by adding them.";
}

// Splits a description into paragraphs at each blank line.
export function paragraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map(function (part) {
      return part.replace(/\s+/g, " ").trim();
    })
    .filter(function (part) {
      return part !== "";
    });
}

// News posts that are not drafts, newest first.
export async function getPublishedNews() {
  const posts = await getCollection("news", function (post) {
    return post.data.draft === false;
  });

  posts.sort(function (a, b) {
    return b.data.date.valueOf() - a.data.date.valueOf();
  });

  return posts;
}
