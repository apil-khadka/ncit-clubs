import { defineConfig } from "astro/config";

// The site is fully static. Change `site` if the project moves to another address.
// Every address ends in a slash (/clubs/citc/) so each page has exactly one URL.
export default defineConfig({
  site: "https://ncit-clubs.vercel.app",
  trailingSlash: "always",
});
