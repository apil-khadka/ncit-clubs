# Contributing to NCIT Clubs

Thank you for helping. This guide is written so that someone who has never used GitHub before can still send a change, and so that developers know what is expected of a code change.

## The easiest way to help

If you are not comfortable with Git, open an issue with one of the forms in the Issues tab. There is a form for adding or updating a club and one for suggesting a news post. Fill it in, and a maintainer will turn it into a change for you.

If you can edit a file on GitHub, you can do it yourself without installing anything. Open the file you want to change, press the pencil icon, make your edit, and choose to create a pull request when GitHub offers it. The "Suggest an edit to this page" link on every club page on the live site takes you straight to the right file.

## Adding a club

Create a new file in `src/content/clubs` named after the club in lowercase with hyphens, for example `robotics-club.yaml`. The name of the file becomes the club's address on the site, so keep it short and do not change it later. Copy an existing file such as `citc.yaml` and replace the text. A complete entry looks like this.

```yaml
name: "Robotics Club"
fullName: "NCIT Robotics Club"
category: "Technical"
order: 90
founded: 2019
summary: "Builds robots and enters inter college competitions."
description: |
  The Robotics Club builds robots and enters inter college competitions.

  Anyone can join, and no experience is needed. Beginners start with the weekly workshops.
activities:
  - "Weekly build sessions"
  - "An annual robotics expo"
  - "Beginner workshops"
howToJoin: "Fill in the sign up form and come to the next Friday session."
join: "https://example.com/robotics-signup"
links:
  - label: "Facebook"
    url: "https://www.facebook.com/example"
```

Only `name` is required. Everything else can be left out and the site shows "coming soon" for it, which is better than guessing. The `summary` is one or two sentences, under 160 characters, shown on the club's card and used as the description in search results. The `description` is the full explanation on the club's own page, with a blank line between paragraphs. Until a club has a `description`, its page is hidden from search engines. `activities` is a list, and `fullName` and `founded` are optional. The category must be one of Technical, Open source, Alumni, Social or Other. The `order` number decides where the club appears, with smaller numbers first. The `join` link becomes the dark "Join this club" button and the entries under `links` become the outline buttons. Keep the quotation marks around text, because they stop characters such as colons from breaking the file. Only write facts you can check, such as events that really happened.

To add a logo, put the image in `public/logos` and set `logo: "/logos/your-file.png"`. Crop away empty margins first, so the logo shows large, and keep the width around 640 pixels. If the image has a coloured background, set `logoBackground` to that colour, for example `"#161d27"`. Use `logoFit: "cover"` only for artwork with a gradient background, since it may crop the edges.

To update or remove a club, edit or delete its file. Please only describe a club accurately. If you are not part of the club, check with its team before changing how it describes itself.

## Posting news

Create a new file in `src/content/news` named after the post, for example `robotics-expo-2027.md`. Start it with a short block of details between two lines of three hyphens, then write the post underneath in plain paragraphs.

```markdown
---
title: "Robotics Expo returns in March"
date: 2027-03-04
summary: "Student teams will show their robots in the main hall on Friday."
club: robotics-club
---

Write the post here. Leave a blank line between paragraphs.
```

The `title`, `date` and `summary` are required. The summary is one or two sentences that appear in the news list. The optional `club` must match the file name of a club, without `.yaml`, and it shows the club's name on the post. Add `draft: true` to keep a post hidden while you are still writing it. Posts appear newest first. Please keep news factual and relevant to NCIT students, and credit photos and other material to whoever made them.

## Changing the code

Install Node.js 22.23.4 or newer, run `npm install`, and start the site with `npm run dev`. Keep changes small and focused, so that each pull request does one thing and is easy to review. The code is written to be read by beginners, so please prefer plain, explicit code and clear names over clever shortcuts, and add a short comment when the reason for something is not obvious. Styling changes go in `src/styles/global.css`, and new content fields go in `src/content.config.ts` so that they are checked at build time.

Before you open a pull request, run `npm run check` and `npm run build`. Both must pass. If you change how something looks, add a screenshot of the phone view to the pull request, because most students will see the site on a phone.

## Sending your change

Make a copy of the repository with the Fork button, create a branch with a short name that describes the change, and commit your work with a message that says what changed and why. Then open a pull request against the `main` branch and fill in the template. A maintainer will review it, and may ask for small changes before it is merged. The site updates itself shortly after a change is merged.

## Behaving well

Everyone taking part is expected to follow the [Code of Conduct](CODE_OF_CONDUCT.md). If something is unclear or you are stuck, ask in the issue or the pull request. Questions are welcome.
