// Small helpers that read content and put it in the order the pages need.

import { getCollection, getEntry } from "astro:content";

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
