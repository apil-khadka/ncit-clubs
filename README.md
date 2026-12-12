# NCIT Clubs

NCIT Clubs is a small website that lists every student club at Nepal College of Information Technology, what each club does and how to join it. Each club has a card on the home page and its own page with a full explanation. The home page also links to where the college is active online, such as the NCIT Society Facebook page. A small news section for club announcements is reachable from the footer.

The site is built with Astro and is completely static, which makes it fast, cheap to host and easy to move. All of the content lives in plain text files, so you can improve it without writing any code.

## Changing the content

Every club is one YAML file in `src/content/clubs`, and every news post is one Markdown file in `src/content/news`. The file name becomes the address, so `src/content/clubs/citc.yaml` is the club page at `/clubs/citc/`. Settings that apply to the whole site, such as the NCIT Society Facebook link in the "NCIT online" list, are in `src/content/site/site.yaml`.

If you only want to fix a typo or add a link, open the club's page on the live site and use the "Suggest an edit to this page" link on its club page. GitHub opens the right file in its editor and walks you through sending the change for review. The full steps for adding a club or a news post are in [CONTRIBUTING.md](CONTRIBUTING.md).

The content is checked every time the site builds. If a club has a wrong category, a link that is not a real address or a news post with no summary, the build stops and says which file and which field to fix, so mistakes cannot reach the live site.

## Search engines

The site is built to be found on Google. Each club page has its own title and description (taken from the club's `summary`), a canonical address, social sharing tags and structured data (JSON-LD): a WebSite and CollegeOrUniversity record, a club list, breadcrumbs, an Organization record per club, and a FAQPage on the home page whose answers are the same text visitors see (both come from `HOME_FAQS` in `src/lib/seo.ts`). `sitemap.xml` (including club logos as page images, for image search), `robots.txt` and an RSS feed of news (`/rss.xml`) are generated at build time. A club whose `description` is still empty stays out of the sitemap and carries a `noindex` tag, so unfinished pages never appear in search results. The wording helpers are in `src/lib/seo.ts`, and the security and caching headers are in `vercel.json`. The site already carries its Google verification file. After a content change, submit `/sitemap.xml` in Google Search Console and request indexing for the changed pages, so crawlers pick them up sooner.

## Running it on your computer

You need Node.js 22.23.4 or newer. Install the packages once with `npm install`, then start the site with `npm run dev` and open the address it prints. Changes to any file show up in the browser straight away. Before sending a change, run `npm run check` and `npm run build`. Both must finish without errors, and the same two commands run automatically on every pull request.

## How the project is laid out

The content collections and their rules are defined in `src/content.config.ts`. Pages are in `src/pages`, the pieces they share are in `src/components` and `src/layouts`, and the small helpers that read and sort content are in `src/lib`. All of the styling is in `src/styles/global.css`, and the colours and fonts are set once at the top of that file.

## Hosting

Any static host works. On Vercel, import the repository and keep the defaults, since Astro is detected automatically. To host it yourself, for example with Dokploy, use the included Dockerfile. It builds the site and serves it with nginx on port 80. If the site moves to a new address, update `site` in `astro.config.mjs` and `repoUrl` in `src/content/site/site.yaml`.

## Contributing and license

Everyone at NCIT is welcome to help, whether you run a club, write posts or build features. Please read [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md) first. The project is released under the [MIT License](LICENSE).
