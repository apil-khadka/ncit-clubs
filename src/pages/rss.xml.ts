// An RSS feed of club news, so subscribers and aggregators can follow new posts.
// Built from the same published posts as the news pages.

import type { APIRoute } from "astro";
import { getPublishedNews } from "../lib/content";
import { HOME_DESCRIPTION, SITE_NAME } from "../lib/seo";

function escapeXml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export const GET: APIRoute = async function ({ site }) {
  const base = site ?? new URL("https://ncit-clubs.vercel.app");
  const posts = await getPublishedNews();
  const homeUrl = new URL("/", base).href;
  const feedUrl = new URL("/rss.xml", base).href;
  const lastBuild = posts.length > 0 ? `<lastBuildDate>${posts[0].data.date.toUTCString()}</lastBuildDate>` : "";

  const items = posts
    .map(function (post) {
      const url = new URL(`/news/${post.id}/`, base).href;
      return [
        "    <item>",
        `      <title>${escapeXml(post.data.title)}</title>`,
        `      <link>${escapeXml(url)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(url)}</guid>`,
        `      <pubDate>${post.data.date.toUTCString()}</pubDate>`,
        `      <description>${escapeXml(post.data.summary)}</description>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(SITE_NAME)} — News from the clubs</title>`,
    `    <link>${escapeXml(homeUrl)}</link>`,
    `    <description>${escapeXml(HOME_DESCRIPTION)}</description>`,
    "    <language>en-NP</language>",
    `    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />`,
    ...(lastBuild ? [`    ${lastBuild}`] : []),
    ...(items ? [items] : []),
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");

  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
};
