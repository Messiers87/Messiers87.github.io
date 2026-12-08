# Portfolio site — project context

## Who I am and how to help me
- Sandeep Kumar Das, physics undergraduate. I understand plain HTML/CSS/JS well, as well as have some experience with React and I'm learning Astro.
- **I want to understand the code and write parts of it myself.** Explain *why* before *what*, keep changes small, and when I ask how to do something, show the pattern and let me write it unless I ask you to just do it. Point out Astro-specific concepts as they come up.
- Don't rewrite my design choices. Ask before changing visuals.

## Goal
Turn my Figma portfolio design into an **Astro 6** site hosted on **GitHub Pages** at `https://<username>.github.io`.

## Current state
- The Figma Homepage is already coded as a static site (`index.html` + `assets/`). This is the **source of truth for look and layout** and should be converted into Astro, not redesigned.
- Figma file: https://www.figma.com/design/Q1mJnlloOBKWQFVwhcVEco/portfolio, page "web design", frame **Homepage** (node `14:21`). The other frames on that page (hero/footer/skill ideas, "prototype prj") are inspiration, not spec.

```
index.html               # whole page: inline <style>, markup, small <script>
assets/
  avatar.png             # 404×404, already circular (transparent corners)
  blackhole.png          # featured card background, 1170×502
  btn-github.png, btn-link.png   # 62px glassy round buttons on featured card
  arrow.png              # 25px ↗ icon on project cards
  footer-grid.png        # spacetime-grid bg for footer CTA (40% opacity baked in)
  mail.png, github.png, insta.png, x.png   # footer social icons (44/35px)
  fonts/                 # Space Grotesk 400/500/700, Inter 700 (woff2)
```

## Design spec (from Figma)
**Tokens**
| Token | Value | Use |
|---|---|---|
| page | `#b9eeff` | light-blue 10px gutters between sections |
| bg | `#171311` | section background |
| bg-deep | `#0d0a09` | footer bottom bars |
| green | `#3dcf91` | accent, header underlines, links, buttons |
| btn-dark | `#1d251e` | secondary button fill (1px green border) |
| pink | `#ffcccc` | hero background |
| logo border | `#b78282` | |

**Type:** Space Grotesk (500 body/UI, 700 footer headings, 400 tags). Inter 700 for hero h1 (72px, line-height 1.2, letter-spacing −3%) and "Physics Undergraduate" (48px, −2%).

**Layout:** max width 1469px, 10px gap between sections. Every section has a 67px header bar with a 1px green bottom border and a 32px title. Content is inset about 149px.

**Sections (top → bottom)**
1. **Nav + Hero.** Sticky nav: logo "SANDEEP KUMAR DAS // PORTFOLIO" (PORTFOLIO in green, boxed); links Home/Featured/Projects/Contact (22px). Pink hero: "I'm Sandeep Kumar Das, and I enjoy" (36px) / h1 "Exploring spacetime through computation" / h2 "Physics Undergraduate". Buttons are 311×81: primary green "Projects ↗" and secondary "Curriculm vitae". Circular 404px avatar on the right.
2. **Featured Project.** 1170×502 card, radius 20, 2px white border, blackhole bg. The left 34% is a frosted-glass panel (backdrop blur and a right border) holding the title "Schwarschild BlackHole Raytracer" (36px), the description (20px, 90% opacity) and tags REACT / THREE.JS (38px tall, radius 10, green outline). Round GitHub and link buttons sit top-right.
3. **Projects.** 3 cards, 360×503, radius 20, gap 50. Backgrounds `rgba(239,239,239,.7)` / `#362c28` / `rgba(239,239,239,.7)`. A black radius-20 label bar sits at the bottom with "Project 1" (30px) and ↗. Below the cards: "VIEW ALL PROJECTS >>" (20px green).
4. **Notes & WriteUp.** 5 rows with a green bottom border and a 32px green font: date `[04.2026]` (209px column) plus a description (685px). Below: "VIEW ALL NOTES >>".
5. **Footer (id=contact).** CTA box (white border, top radius 20, grid bg): "Like what you see? Reach out via email to *collaborate*!" (48px bold, "collaborate" green and underlined) and a "Connect" button (341×79). The bottom box (`#0d0a09`, bottom radius 20) has "Explore" plus links and "Socials" plus 4 icons on the left, and "Sandeep / Kumar Das." (48px bold) on the right. A last bar reads "@ 2026 | Created with love by Me!" with "Active" right-aligned.

**Behaviour already built:** smooth scroll; the active nav link turns green via IntersectionObserver; hover lift on buttons and cards. Below 900px: menu hidden, hero stacks (avatar above text), featured card becomes a tall card with the glass panel on top, project cards wrap, footer wraps.

## Decisions made
- **Framework: Astro 6** (static output). Chosen over Next.js because the site is mostly content, it ships zero JS by default, it deploys cleanly to GitHub Pages (Next.js would need static export), and notes can be written in Markdown.
- **Hosting: GitHub Pages** via the official `withastro/action` workflow (`.github/workflows/deploy.yml`, Settings → Pages → Source: GitHub Actions).
- Repo named `<username>.github.io` so that **no `base`** setting is needed. Set `site: 'https://<username>.github.io'` in `astro.config.mjs`. If the repo name differs, `base: '/repo-name'` is required, or CSS and images break.

## Planned Astro structure
```
src/
  layouts/Base.astro          # <html>, fonts, global tokens CSS
  components/Nav.astro, Hero.astro, SectionBar.astro, FeaturedCard.astro,
             ProjectCard.astro, NoteRow.astro, Footer.astro
  content/notes/*.md          # one file per note: title, date, description
  content/projects/*.md       # title, image, link, tags, featured?
  content.config.ts           # collection schemas (zod)
  pages/index.astro           # homepage = sections composed
  pages/notes/[...slug].astro # note pages
  pages/projects/...          # "view all" pages later
public/                       # static images (move assets/ here)
```
- Notes use `remark-math` + `rehype-katex` so LaTeX renders.
- Later: the raytracer becomes a React/Three.js island loaded with `client:visible` on the featured card.
- Fonts: use Astro 6's built-in **Fonts API** (configured in `astro.config.mjs`) in place of the hand-bundled woff2 files.

## Astro 6 gotchas
- Requires **Node 22+** (`node -v`). Start a fresh project (`npm create astro@latest`, minimal template) rather than reviving my old attempt.
- `Astro.glob()` was removed; use `import.meta.glob()` or content collections. Older tutorials are out of date on this.
- Collections config lives in `src/content.config.ts` (content layer API).

## TODO / placeholders to fill
- Links that are still `#`: CV, GitHub, Instagram, X, the raytracer's repo and demo buttons, project cards, notes, and the "view all" links.
- here are the links
github: https://github.com/Messiers87
X : https://x.com/Messiers87 
Instagram : https://www.instagram.com/mrhappy_79/
CV i have added now into this folder
- Email in Connect/mail links: `sandeep.kumardas@students.iiserpune.ac.in`. I may switch to a personal address.
- Real content for the 3 project cards and the 5 notes.
- Typos copied from the design (fix or keep): "Curriculm vitae", "simplfied", "photo ring" (→ photon ring?), "Schwarschild".
- Design ideas I was given (not yet applied, my call): the pink hero clashes with the dark sections; the section headers are small.

### important NOTES
1. this is the ver0 of my site i will make lots of iterations till it satifies my inner creative
2. i dont want that gutter blue color that i just used for help in figma but i want it removed on the side and the individual pages completely fill the screen
3. for the home/landing page background i was not sure earlier what to put and even now i am not but for now keep it the same color as rest of the pages
4. i see claude used images for featured project button but i guess thats very unprofessional use actuall buttons and make the css look like glassmorphism
5. the headers of each page much align perfectly in the html version it is not
6. for the projects page cards i have already use the project_inspiration image in assets and recreate those effects for now let the captions be project 1 2 3 only but let the minimal illustration of each be first blackhole, binary pulsars, isolated pulsars
7. suggest what should happen when a person click connect?
8. and where will the notes be stored? although i am not sure if i want to keep this notes idea still or not but lets keep it for ver0 now
