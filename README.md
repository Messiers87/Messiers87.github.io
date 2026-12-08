# Sandeep Kumar Das — Portfolio

Personal portfolio built with [Astro 6](https://astro.build), deployed to GitHub Pages at
**https://messiers87.github.io**.

## Quick start

Requires **Node 22.12+** (an even-numbered LTS such as 22 or 24 is recommended).

```sh
npm install
npm run dev       # http://localhost:4321 with hot reload
npm run build     # static site → dist/
npm run preview   # serve dist/ locally
npm run check     # type-check .astro/.ts files
npm run format    # prettier
```

## Project structure

```
├── .github/workflows/deploy.yml   # CI: build + publish to GitHub Pages on push to main
├── astro.config.mjs               # site URL, Markdown (KaTeX) and Fonts API config
├── public/                        # copied as-is to the site root
│   ├── cv.pdf                     # → /cv.pdf
│   └── images/                    # avatar, featured cover, footer grid
├── src/
│   ├── assets/fonts/              # woff2 files consumed by the Fonts API
│   ├── config/site.ts             # name, email, nav + social links  ← edit me first
│   ├── content.config.ts          # content collection schemas (zod)
│   ├── content/
│   │   ├── projects/*.md          # one file per project (featured: true → featured card)
│   │   └── notes/*.md             # one file per note (supports $LaTeX$)
│   ├── lib/
│   │   ├── content.ts             # getProjects / getFeaturedProject / getNotes
│   │   └── format.ts              # date + link helpers
│   ├── styles/
│   │   ├── tokens.css             # design tokens (colours, spacing, inset)
│   │   └── global.css             # reset, base elements, shared utilities
│   ├── layouts/BaseLayout.astro   # <html>/<head>, fonts, nav, footer
│   ├── components/
│   │   ├── layout/                # Nav, Footer
│   │   ├── sections/              # Hero, FeaturedSection, ProjectsSection, NotesSection
│   │   ├── cards/                 # FeaturedCard, ProjectCard, NoteRow
│   │   ├── illustrations/         # sticker SVGs for project cards (+ registry.ts: keys & accent colours)
│   │   ├── fun/                   # CursorBuddy (crewmate that follows the mouse)
│   │   └── ui/                    # Button, CopyEmailButton, Icon, SectionBar
│   └── pages/                     # file-based routing
│       ├── index.astro            # /
│       ├── projects/index.astro   # /projects/
│       ├── notes/index.astro      # /notes/
│       ├── notes/[...slug].astro  # /notes/<file-name>/
│       └── 404.astro
└── _legacy/                       # original static index.html (reference only, not built)
```

### Where things live

| I want to…                        | Edit                                            |
| --------------------------------- | ----------------------------------------------- |
| change email / social links       | `src/config/site.ts`                            |
| add a note                        | new `src/content/notes/<slug>.md`               |
| add / edit a project              | `src/content/projects/<slug>.md`                |
| change a colour or the page inset | `src/styles/tokens.css`                         |
| update the CV                     | replace `public/cv.pdf`                         |
| add a project-card illustration   | `src/components/illustrations/` + `registry.ts` |
| turn the cursor crewmate off      | `FEATURES.cursorBuddy` in `src/config/site.ts`  |

Frontmatter fields are validated by `src/content.config.ts`; a missing or misspelt field fails the
build with a message pointing to the file.

## Deployment

1. Create a GitHub repo named **`Messiers87.github.io`** and push this project to `main`.
2. On GitHub: **Settings → Pages → Source: GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml` and publishes the site.

If the repo is ever renamed, add `base: '/<repo-name>'` to `astro.config.mjs`.
