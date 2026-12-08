# Sandeep Kumar Das · Portfolio

Finally after years of procrastination, and my rotting figma design with the help of claude we present here my first official portfolio **site → [messiers87.github.io](https://messiers87.github.io)**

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

## What's inside

- **Projects:** a black hole raytracer, eccentric binary pulsar detectability, and pulsar searches with SPOTLIGHT.
- **Notes:** short write-ups on general relativity, pulsars and gravitational waves, with LaTeX rendered by KaTeX.
- **Small extras:** click-to-copy email, and a crewmate that follows your cursor.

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

## Adding content

| To…                               | Edit                                           |
| --------------------------------- | ---------------------------------------------- |
| write a note                      | add `src/content/notes/<slug>.md`              |
| add or edit a project             | `src/content/projects/<slug>.md`               |
| change email / social links       | `src/config/site.ts`                           |
| change colours or spacing         | `src/styles/tokens.css`                        |
| update the CV                     | replace `public/cv.pdf`                        |
| turn off the cursor buddy         | `FEATURES.cursorBuddy` in `src/config/site.ts` |
| tune or turn off the status light | `STATUS` in `src/config/site.ts`               |

Frontmatter is validated by `src/content.config.ts`, so a missing or misspelt field fails the build
with a message pointing at the file.

<details>
<summary>Project structure</summary>

```
src/
├── config/site.ts         # name, email, links, feature flags
├── content.config.ts      # collection schemas (zod)
├── content/               # projects/*.md, notes/*.md
├── layouts/               # BaseLayout: <head>, fonts, nav, footer
├── components/            # layout/, sections/, cards/, illustrations/, ui/, fun/
├── pages/                 # file-based routes: /, /projects/, /notes/, /notes/<slug>/
├── lib/                   # content queries, formatting helpers
└── styles/                # tokens.css, global.css
public/                    # cv.pdf, images (served as-is)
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
