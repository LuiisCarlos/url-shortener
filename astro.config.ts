import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { links } from './src/data/links';

import netlify from '@astrojs/netlify';

// Build the `/slug -> destination URL` redirect map straight from the single
// source of truth — this is the only place slugs get registered as routes.
const redirects = Object.fromEntries(
  links.map((link) => [`/${link.slug}`, link.url]),
);

export default defineConfig({
  site: 'https://links.luisworks.dev',
  redirects,
  integrations: [react()],

  vite: {
    plugins: [tailwindcss()],
  },

  adapter: netlify(),
});