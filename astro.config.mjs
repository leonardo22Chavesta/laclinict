// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// TODO: reemplazar por el dominio definitivo de LaClinic
export default defineConfig({
  site: 'https://www.laclinic.pe',
  integrations: [react(), sitemap()],
  vite: { plugins: [tailwindcss()] },
  image: { layout: 'constrained' },
});
