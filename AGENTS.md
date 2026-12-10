# AGENTS.md — deiveex.github.io

Personal portfolio and blog of Felipe Cavaco at https://deiveex.github.io. Astro 7 site with Pagefind search; no linter, no tests.

## Setup & commands

```sh
npm install              # Node ≥ 22.12 (odd versions unsupported)
npm run dev              # dev server, http://localhost:4321
npm run build            # build into dist/ then run Pagefind (catches front-matter errors)
npm run preview          # serve dist/ locally — search only works here
```

Deployed on every push to `master` via `.github/workflows/deploy.yml` (GitHub Pages, Actions source).

## Architecture

- **`src/consts.ts`** — site metadata, nav links, social links, project types. Edit once, reflected everywhere.
- **`src/content.config.ts`** — Zod schemas for `projects` and `posts` collections.
- **`src/pages/`** — routes. Home (`index.astro`), portfolio grid, project detail (`portfolio/[slug].astro`), blog post (`posts/[slug].astro`), archive, categories, search, about, 404.
- **`src/components/`** — Nav, Footer, PostCard, PostBrowser, ProjectFacts, Gallery, Lightbox, PortfolioPreview, Skills, ContactCTA, etc.
- **`src/lib/`** — `posts.ts` (date from filename, newest-first sort), `youtube.ts` (id extraction), `cv.ts` (picks newest CV PDF).
- **`src/styles/global.css`** — CSS vars for light/dark themes, `.prose` styles, utility classes.
- **`public/`** — static assets. Post images in `public/assets/images/<Project>/`, CV PDFs in `public/cv/`.

## Content conventions

### Blog posts
Path: `src/content/posts/<year>/YYYY-MM-DD-slug.md`. The file name becomes the URL (`/posts/YYYY-MM-DD-slug/`) and the post date. **Never rename a post after publishing** — it breaks the URL.

```yaml
---
title: "Title"
categories: [devlog, my-games]       # reuse existing: announcement, my-games, my-tools, development, games, tools, devlog, growing-horrors, contest, life
excerpt: "One-line plain text summary."
banner:                               # optional
  image: /assets/images/MyGame/cover.jpg
  filter: 0.6                         # 0–1 dark overlay
actions:                              # optional buttons
  - label: "Steam"
    url: https://...
---
```

### Projects
Path: `src/content/projects/<slug>/index.md` (folder name = URL at `/portfolio/<slug>/`). Next to it: `cover.*`, optional `hover.mp4|webm`, optional `screenshots/`.

```yaml
---
title: "Game Name"
description: "One-line summary."
img: ./cover.jpg
type: personal        # commercial | personal | tools | jam
order: 5              # grid position, lowest first
featured: true        # also on home page (keep 4 for even 2×2 grid)
tags: [Roguelike, PC]
trailer: https://youtu.be/...       # optional
trailer_restricted: true            # optional; age-restricted videos
facts:                              # optional box
  role: "Lead programmer"
  engine: [Unity, C#]
  platforms: [PC (Steam)]
  year: 2025
  status: Released                  # Released | In development | Prototype
links:                              # buttons on the page
  - label: "Steam"
    url: https://...
---
```

## Pitfalls

- **Post dates come from the filename**, not front matter. A filename without a valid date stops the build.
- **`getPosts()` is the only way** to fetch posts — it injects `data.date` from the filename. Never call `getCollection('posts')` directly.
- **`public/cv/` holds real CVs — never delete or overwrite files there.** The download button auto-picks the PDF whose name sorts last.
- **Search requires a build** (`npm run build` + `npm run preview`). It does not work in dev.
- **Featured projects: keep 4** on the home page for an even 2×2 grid.
- **Trailer videos must be public or unlisted.** Private/age-restricted videos don't embed; use `trailer_restricted: true` for the latter.
- **Font config lives in `astro.config.mjs`** — changing fonts requires a dev server restart.
