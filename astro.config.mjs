import { defineConfig } from 'astro/config';
import tailwind from '@tailwindcss/vite';

export default defineConfig({
  output: 'static',
  site: process.env.CLOUDLAB_SITE || 'https://imesh12.github.io',
  base: process.env.CLOUDLAB_BASE ?? '/cloudlab-portfolio',
  trailingSlash: 'always',
  vite: { plugins: [tailwind()] },
});
