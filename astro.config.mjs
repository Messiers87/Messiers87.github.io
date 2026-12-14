// @ts-check
import { defineConfig, envField, fontProviders } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

import sitemap from '@astrojs/sitemap';

/**
 * Astro configuration.
 * Docs: https://docs.astro.build/en/reference/configuration-reference/
 *
 * Deployment note: the repo is named `messiers87.github.io`, so the site is
 * served from the domain root and NO `base` option is needed. If you ever
 * deploy from a differently named repo, add `base: '/<repo-name>'` or every
 * CSS/image URL will 404.
 */
export default defineConfig({
  site: 'https://messiers87.github.io',
  output: 'static',

  // Typed environment variables (astro:env). `secret` + `server` means the
  // value can only be imported in build-time code (never shipped to browsers).
  // GH_STATUS_TOKEN lets src/pages/status.json.ts see private-repo activity;
  // in CI it comes from the repo secret of the same name. Optional: without it
  // the status falls back to public repos only.
  env: {
    schema: {
      GH_STATUS_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),
    },
  },

  // Markdown: `$…$` / `$$…$$` in notes is parsed by remark-math and rendered
  // to HTML by rehype-katex at build time (no client-side JS needed).
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
  },

  // Astro 6 Fonts API: Astro generates the @font-face rules and preload links
  // from these files. Fonts are exposed as CSS variables and loaded in
  // `src/layouts/BaseLayout.astro` with the <Font /> component.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Space Grotesk',
      cssVariable: '--font-grotesk',
      fallbacks: ['system-ui', 'sans-serif'],
      // Metric-matched fallback generation can't parse these woff2 files
      // ("Unknown font format"), so use the plain fallback stack instead.
      optimizedFallbacks: false,
      options: {
        variants: [
          { src: ['./src/assets/fonts/space-grotesk-latin-400-normal.woff2'], weight: 400, style: 'normal' },
          { src: ['./src/assets/fonts/space-grotesk-latin-500-normal.woff2'], weight: 500, style: 'normal' },
          { src: ['./src/assets/fonts/space-grotesk-latin-700-normal.woff2'], weight: 700, style: 'normal' },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--font-inter',
      fallbacks: ['system-ui', 'sans-serif'],
      // Metric-matched fallback generation can't parse these woff2 files
      // ("Unknown font format"), so use the plain fallback stack instead.
      optimizedFallbacks: false,
      options: {
        variants: [
          { src: ['./src/assets/fonts/inter-latin-700-normal.woff2'], weight: 700, style: 'normal' },
        ],
      },
    },
  ],

  integrations: [sitemap()],
});
