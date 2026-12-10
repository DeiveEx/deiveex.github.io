# deiveex.github.io

Personal portfolio and blog of Felipe Cavaco, live at https://deiveex.github.io. Built with [Astro](https://astro.build/), starting from Astro's official portfolio template.

## Setup

You need [Node.js](https://nodejs.org/) 22.12 or newer (an even-numbered version).

```sh
npm install
```

## Preview while you edit

```sh
npm run dev        # http://localhost:4321, the page reloads when you save
```

If port 4321 is busy, the dev server picks the next free port and prints it in the terminal.

Search only works on a built site. To try it:

```sh
npm run build
npm run preview
```

The preview server shows the site as it was at the last build, so rebuild it after editing.

## Write a blog post

1. Create `src/content/posts/<year>/YYYY-MM-DD-my-post.md`. The file must end in `.md`.
   - The file name becomes the URL: `/posts/YYYY-MM-DD-my-post/`.
   - The date at the start of the file name is the post's date, and posts are listed in file-name order, so there's no date to write in the post itself. If a file name doesn't start with a valid date, `npm run build` stops and says which file.
   - Don't rename a post after publishing it, because that breaks its URL.
2. Start the file with:

```yaml
---
title: "My Post Title"
categories: [my-games, development, devlog]
excerpt: "One plain-text line shown under the title and in post lists."
banner:                                   # optional, remove it for a plain header
  image: /assets/images/MyGame/cover.jpg
  filter: 0.6                             # how dark the image gets behind the title, 0 to 1
  # color: "#333"                         # or a flat color instead of an image
actions:                                  # optional buttons in the banner
  - label: "Steam"
    url: https://store.steampowered.com/app/...
---

Normal **Markdown** goes here.
```

- **Categories:** reuse existing ones when possible: `announcement`, `my-games`, `my-tools`, `development`, `games`, `tools`, `devlog`, `growing-horrors`, `contest`, `life`.
- **Image with a caption:**
  ```html
  <figure>
    <img src="/assets/images/MyGame/shot.png" alt="What it shows" />
    <figcaption>Caption text</figcaption>
  </figure>
  ```
- **A plain image:** `![alt text](/assets/images/MyGame/shot.png)`
- **YouTube video:** paste the embed code from YouTube's "Share → Embed". It resizes to the page width on its own.
- **Highlighted note box:** leave blank lines around the text inside the `div`, so the Markdown in it still works:
  ```html
  <div class="notice">

  Wishlist it [on Steam](https://...)!

  </div>
  ```

The new post shows up on the archive, the categories page, the RSS feed and in search without any extra step. Its `banner.image`, if it has one, is also the picture on its card in the archive and categories lists.

## Add or edit a portfolio project

Each project is a folder in `src/content/projects/`. The folder name becomes the URL: `src/content/projects/my-game/` is served at `/portfolio/my-game/`.

```
src/content/projects/my-game/
  index.md          ← the project's details and page text (required)
  cover.jpg         ← card and page image (required, any name; set in index.md)
  hover.mp4         ← short clip played when the card is hovered (optional)
  screenshots/      ← gallery images (optional)
    01-combat.png
    02-night-farming.png
```

`index.md`:

```yaml
---
title: "My Game"
description: "One plain-text sentence for the card and search engines."
img: ./cover.jpg
img_alt: "My Game"
type: personal        # commercial | personal | tools | jam (used by the portfolio filter)
order: 2              # position in the grid, lowest first. Projects are sorted first by type, then by order, so a "commercial" project always appears before a "game jam" project, even if both have order 1
featured: true        # also show it in "Selected Work" on the home page (optional; keep 4 featured for an even grid)
tags: [Roguelike, Multiplayer]
trailer: https://youtu.be/...   # optional, see below
facts:                # optional box next to the text; every line is optional
  role: "Lead programmer: combat, UI and tools"
  client: "Studio or client name"
  engine: [Unity, C#]
  platforms: [PC (Steam), Nintendo Switch]
  year: 2025
  status: Released    # Released | In development | Prototype
  team: "4 people"
links:                # buttons at the bottom of the project page
  - label: "Steam"
    url: https://store.steampowered.com/app/...
---

The project page text, in **Markdown**.
```

- **Cover image:** it's resized and compressed on its own, but never enlarged. Use images at least **1200px wide** so the cards look sharp.
- **Trailer:** a YouTube link in any format (`youtu.be/...`, `youtube.com/watch?v=...`). It's shown instead of the cover on the project page. The video must be **public or unlisted**: YouTube doesn't play *private* videos on other sites. If the video is **age-restricted** (YouTube blocks those on other sites), add `trailer_restricted: true`: the page then shows the cover with a play button that opens the video on YouTube.
- **Screenshots:** drop images (`.png`, `.jpg`, `.webp`) into the `screenshots/` folder. They appear as a gallery in file-name order, so number them (`01-`, `02-`…). The file name becomes the image description: `02-night-farming.png` → "night farming". Clicking one opens it full size.
- **Hover clip:** a `hover.mp4` (or `hover.webm`) in the project folder plays muted while the card is hovered. It doesn't play on phones. Keep it short and light: 3–6 seconds, about 960px wide, no sound, under 2 MB.
- **Card style:** project cards show their name over a dark fade at the bottom of the image. To show it in a bar below the image instead, set `CARD_LABEL` to `'caption'` in [`src/consts.ts`](src/consts.ts).
- **Type:** decides which filter button shows the project and the badge on its card. The filter labels are set in `PROJECT_TYPES` in [`src/consts.ts`](src/consts.ts).
- **Reordering:** `order` is a plain sort number, so you can use gaps (10, 20, 30) to make room for new projects later. Projects are sorted first by type, then by order, so a "commercial" project always appears before a "game jam" project, even if both have order 1
- **Removing a project:** delete its folder.

## Images in posts

- Put images in `public/assets/images/<Project>/`.
- Refer to them without the `public` part: `/assets/images/<Project>/file.png`.
- Clicking an image in a post opens it full size, unless the image is a link.

## Name, links and e-mail

These are all in [`src/consts.ts`](src/consts.ts):

- `SITE`: name, role, description, e-mail, logo and photo.
- `NAV_LINKS`: the links in the top menu.
- `SOCIAL_LINKS`: the social icons in the menu and the links in the footer.

Each link is set only once there.

## Your CV

The "Download my CV" button in the "Interested in working together?" block (home, about, portfolio and every project page) offers the PDF in **`public/cv/`**.

- **Any file name works.** If the folder has several PDFs, the one whose name sorts last is used, so date-prefixed names pick the newest: `2026-12-CV.pdf` wins over `2025-06-CV.pdf`. File dates aren't used.
- **Visitors download it under its own file name**, so name the file the way you want it saved.
- **The button only appears while the folder has a PDF.**
- **Older PDFs left in the folder stay public** at their own URL. Delete the ones you don't want online.

## Page text

| What | File |
|---|---|
| Home page hero (greeting, tagline, the 3 tags under it) | [`src/pages/index.astro`](src/pages/index.astro) |
| The 3 skill boxes on the home page | [`src/components/Skills.astro`](src/components/Skills.astro) |
| About page | [`src/pages/about.astro`](src/pages/about.astro) |
| Portfolio intro text | [`src/pages/portfolio.astro`](src/pages/portfolio.astro) |
| "Interested in working together?" block | [`src/components/ContactCTA.astro`](src/components/ContactCTA.astro) |

These are `.astro` files, which are mostly HTML. Change the text between the tags and leave the rest as it is.

## Colors and fonts

- **Accent color:** the `--accent-*` variables at the top of [`src/styles/global.css`](src/styles/global.css). There's one block for light mode and one for dark mode (`:root.theme-dark`).
- **Fonts:** Sora (headings) and Manrope (text), set in [`astro.config.mjs`](astro.config.mjs). They're downloaded at build time and served by the site itself.
- **Dark mode** is the default. A visitor's choice in the theme toggle is remembered.

## Publish

```sh
npm run build      # optional, catches mistakes such as a missing title or a misspelled field
git add -A
git commit -m "New post: ..."
git push           # GitHub builds and deploys the site in about a minute
```

- **Build errors:** if a front-matter field is missing or misspelled, `npm run build` names the file and the field.
- **Deploy:** every push to `master` runs the workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), and the "Actions" tab on GitHub shows each deploy.
- **GitHub setting:** the repository's **Settings → Pages → Source** must be set to **GitHub Actions**.
