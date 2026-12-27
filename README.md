# Sandeep Kumar Das · Portfolio

Finally after years of procrastination, and my design rotting in figma about 1-2 years with the help of claude, I present here my first official portfolio!

<!--
  TODO(you): 2–3 sentences in your own voice. Who you are, what you work on,
  what a visitor will find here. Example shape (rewrite it!):
  "I'm a physics undergraduate working on pulsar searches and numerical
   relativity. This site collects my projects and notes on compact objects
   and gravitational waves."
-->

<!-- TODO(you): add a screenshot once you like how ver0 looks:
     save it as docs/screenshot.png and uncomment the next line. -->
<!-- ![Homepage screenshot](docs/screenshot.png) -->

## What's inside?
Checkout yourself **here → [messiers87.github.io](https://messiers87.github.io)**

## Built with

[Astro 6](https://astro.build) (static output, zero JS by default) · Markdown content collections ·
remark-math + rehype-katex · Astro Fonts API (Space Grotesk, Inter) · GitHub Pages via GitHub Actions.

## Run it locally

Requires **Node 22.12+** (an LTS release such as 22 or 24).

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static site → dist/
npm run preview   # serve the build locally
```

<details>
<summary>Project structure</summary>

```
src/
├── config/site.ts         # name, email, nav and social links, feature flags
├── content.config.ts      # collection schemas (zod)
├── content/               # projects/*.md, notes/*.md
├── layouts/               # BaseLayout: <head>, fonts, nav, footer
├── components/
│   ├── layout/            # Nav, Footer
│   ├── sections/          # Hero, SkillsRibbon, Featured, Projects, Journey, Notes
│   ├── cards/             # FeaturedCard, ProjectCard, NoteRow
│   ├── experience/        # Journey pulse-train diagram + its event data
│   ├── illustrations/     # per-project SVG art
│   ├── backgrounds/       # SpacetimeGrid canvas
│   ├── ui/                # Button, SectionBar, TagList, Icon, StatusLight, …
│   └── fun/               # CursorBuddy
├── pages/                 # routes: /, /about/, /projects/, /projects/<id>/,
│                          #         /notes/, /notes/<slug>/, /404, /status.json
├── lib/                   # content queries, formatting helpers
├── assets/                # fonts and images processed by Astro
└── styles/                # tokens.css, global.css, prose.css
public/                    # cv.pdf, staticBH.mp4, robots.txt, images (served as-is)
```

</details>

## Deployment

Every push to `main` builds the site and publishes it with `.github/workflows/deploy.yml`
(repo **Settings → Pages → Source: GitHub Actions**).

## Contact

<!-- TODO(you): decide what you want public here. -->

- Email: sandeep.kumardas@students.iiserpune.ac.in
- GitHub: [@Messiers87](https://github.com/Messiers87) · X: [@Messiers87](https://x.com/Messiers87)

## License

@ Sandeep Kumar Das, all rights reserved.
<!-- TODO(you): pick one (see the guide in chat) and add a LICENSE file. -->
