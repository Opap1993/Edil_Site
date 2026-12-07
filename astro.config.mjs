// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import markdoc from '@astrojs/markdoc';
import sitemap from '@astrojs/sitemap';
import keystatic from '@keystatic/astro';
import node from '@astrojs/node';
import tailwindcss from '@tailwindcss/vite';

// The Keystatic admin (/keystatic) runs only during `npm run dev`.
// `npm run build` therefore produces a plain static site in dist/
// that any web server can host (Synology Web Station, Netlify, etc.).
const isDev = process.argv.includes('dev');

export default defineConfig({
  // TODO: change to the real domain before launch
  site: 'https://www.example.gr',
  i18n: {
    defaultLocale: 'el',
    locales: ['el', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    react(),
    markdoc(),
    sitemap({
      i18n: { defaultLocale: 'el', locales: { el: 'el-GR', en: 'en-US' } },
    }),
    ...(isDev ? [keystatic()] : []),
  ],
  ...(isDev ? { adapter: node({ mode: 'standalone' }) } : {}),
  vite: { plugins: [tailwindcss()] },
});
