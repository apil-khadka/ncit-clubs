// The list of pages search engines should crawl. Built automatically from the content.
// Club pages without a description are left out until someone writes one.

import type { APIRoute } from "astro";
import { getClubs, getPublishedNews, hasContent } from "../lib/content";

export const GET: APIRoute = async function ({ site }) {
  const base = site ?? new URL("https://ncit-clubs.vercel.app");
  const clubs = (await getClubs()).filter(hasContent);
  const posts = await getPublishedNews();

  const entries: { path: string; lastmod?: string }[] = [
    { path: "/" },
    ...clubs.map((club) => ({ path: `/clubs/${club.id}/` })),
    { path: "/news/" },
    ...posts.map((post) => ({
      path: `/news/${post.id}/`,
      lastmod: post.data.date.toISOString().slice(0, 10),
    })),
  ];

  const urls = entries
    .map(function (entry) {
      const loc = new URL(entry.path, base).href;
      const lastmod = entry.lastmod ? `<lastmod>${entry.lastmod}</lastmod>` : "";
      return `  <url><loc>${loc}</loc>${lastmod}</url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
