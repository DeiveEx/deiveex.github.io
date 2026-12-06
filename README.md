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
   - Don't rename a post after publishing it, because that breaks its URL.
2. Start the file with:

```yaml
---
title: "My Post Title"
date: 2026-12-10 12:00:00-0000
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

The new post shows up on the home page, the archive, the categories page, the RSS feed and in search without any extra step.

## Add or edit a portfolio project

Create or edit `src/content/projects/my-game.md`. Its page is `/portfolio/my-game/`.

```yaml
---
title: "My Game"
description: "One plain-text sentence for the card and search engines."
img: /assets/images/Portfolio/MyGame.png
img_alt: "My Game"
order: 2              # position in the grid, lowest first
featured: true        # also show it on the home page (optional)
tags: [Roguelike, Multiplayer]
links:                # buttons at the bottom of the project page
  - label: "Steam"
    url: https://store.steampowered.com/app/...
  - label: "Trailer"
    url: https://youtu.be/...
---

The project page text, in **Markdown**. You can add screenshots and videos here too, the same way as in posts.
```

- **Reordering:** `order` is a plain sort number, so you can use gaps (10, 20, 30) to make room for new projects later.
- **Removing a project:** delete its file.

## Images

- Put images in `public/assets/images/<Project>/`.
- Refer to them without the `public` part: `/assets/images/<Project>/file.png`.
- Use images at least about 1200px wide for portfolio cards, or they'll look blurry.

## Name, links and e-mail

These are all in [`src/consts.ts`](src/consts.ts):

- `SITE`: name, role, description, e-mail, logo and photo.
- `NAV_LINKS`: the links in the top menu.
- `SOCIAL_LINKS`: the social icons in the menu and the links in the footer.

Each link is set only once there.

## Page text

| What | File |
|---|---|
| Home page hero (greeting, tagline, the 3 tags under it) | [`src/pages/index.astro`](src/pages/index.astro) |
| The 3 skill boxes on the home page | [`src/components/Skills.astro`](src/components/Skills.astro) |
| About page | [`src/pages/about.astro`](src/pages/about.astro) |
| Portfolio intro text | [`src/pages/portfolio.astro`](src/pages/portfolio.astro) |
| "Interested in working together?" block | [`src/components/ContactCTA.astro`](src/components/ContactCTA.astro) |

These are `.astro` files, which are mostly HTML. Change the text between the tags and leave the rest as it is.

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
