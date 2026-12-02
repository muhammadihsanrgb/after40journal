# After 40 Journal

Static site for **after40journal.com** — built with [Astro](https://astro.build) and deployed free on Cloudflare Pages.

Every push to `main` triggers a new build. No manual uploading.

## Cloudflare Pages settings

| Setting | Value |
|---|---|
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | 22 (from `.nvmrc`) |

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Add a new article

Create a file in `src/content/articles/`, for example `sleep-after-40.md`:

```markdown
---
title: "Your Headline Here"
description: "One or two sentences — this becomes the Google snippet."
pubDate: 2026-12-10
topic: "energy"          # energy | prostate | hormones | guides
hoplink: "https://your-hoplink.clickbank.net"   # optional, only after an offer is chosen
---

Article text in Markdown below the frontmatter.
```

Commit and push. Cloudflare builds and publishes it in about 40 seconds.

## Where things live

| Path | What it is |
|---|---|
| `src/pages/index.astro` | Homepage (featured article + topic strip) |
| `src/pages/articles/` | Article index and the article template |
| `src/pages/topics/[topic].astro` | Per-topic listing pages |
| `src/pages/about.astro` | About page |
| `src/pages/disclaimer.astro` | Medical + affiliate disclaimer |
| `src/pages/privacy.astro` | Privacy policy |
| `src/content/articles/*.md` | The articles |
| `src/content/config.ts` | Frontmatter schema (title, description, pubDate, topic, hoplink) |
| `src/styles/global.css` | All styling — warm paper, serif headlines |
| `src/consts.ts` | Site name, tagline, author, affiliate disclosure text |

## Compliance rules (do not break these)

- The affiliate disclosure sits at the top of every article. Keep it there.
- Never claim a product cures, treats or prevents a disease.
- Affiliate links carry `rel="nofollow sponsored noopener"` — the template does this automatically.
- Add a `hoplink` only after the offer is chosen and its affiliate terms are read.
- The disclaimer page cites the FDA position on supplement claims. Keep it accurate.

## Design notes

The palette and type scale live at the top of `global.css` as CSS variables. To restyle the site,
change `--accent`, `--bg` or `--serif` there — every page follows.
