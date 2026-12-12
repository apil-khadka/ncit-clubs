// The list of pages search engines should crawl. Built automatically from the content.
// Club pages without a description are left out until someone writes one.
// Club logos are listed as page images so they can appear in image search.

import type { APIRoute } from "astro";
import { getClubs, getPublishedNews, hasContent } from "../lib/content";

function escapeXml(text: string): string {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export const GET: APIRoute = async function ({ site }) {
  const base = site ?? new URL("https://ncit-clubs.vercel.app");
  const clubs = (await getClubs()).filter(hasContent);
  const posts = await getPublishedNews();
  const latestPost = posts.length > 0 ? posts[0].data.date.toISOString().slice(0, 10) : undefined;

  const entries: { path: string; lastmod?: string; image?: string; imageTitle?: string }[] = [
    { path: "/", lastmod: latestPost },
    ...clubs.map((club) => ({
      path: `/clubs/${club.id}/`,
      image: club.data.logo,
      imageTitle: `${club.data.fullName ?? club.data.name} logo`,
    })),
    { path: "/news/", lastmod: latestPost },
    ...posts.map((post) => ({
      path: `/news/${post.id}/`,
      lastmod: post.data.date.toISOString().slice(0, 10),
    })),
  ];

  const urls = entries
    .map(function (entry) {
      const loc = escapeXml(new URL(entry.path, base).href);
      const lastmod = entry.lastmod ? `<lastmod>${entry.lastmod}</lastmod>` : "";
      const image =
        entry.image && entry.imageTitle
          ? `<image:image><image:loc>${escapeXml(new URL(entry.image, base).href)}</image:loc><image:title>${escapeXml(entry.imageTitle)}</image:title></image:image>`
          : "";
      return `  <url><loc>${loc}</loc>${lastmod}${image}</url>`;
    })
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`;

  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
