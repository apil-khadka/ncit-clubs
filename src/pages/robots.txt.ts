// Tells search engines they may crawl everything and where the sitemap is.

import type { APIRoute } from "astro";

export const GET: APIRoute = function ({ site }) {
  const base = site ?? new URL("https://ncit-clubs.vercel.app");
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${new URL("/sitemap.xml", base).href}\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
