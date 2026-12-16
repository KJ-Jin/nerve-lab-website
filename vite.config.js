import { cpSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { HomePage } from './src/pages/home.js';

// Images live in images/, next to index.html, and content files refer to them as 'images/…'.
// Those paths work under `vite`, `vite preview` and any plain static server (Live Server,
// GitHub Pages, …). The build copies the folder into dist/ unchanged so they keep working there.
function copyImages() {
  return {
    name: 'copy-images',
    apply: 'build',
    writeBundle({ dir }) {
      cpSync(fileURLToPath(new URL('images', import.meta.url)), join(dir, 'images'), { recursive: true });
    },
  };
}

// Render the homepage into the built HTML so it is readable before JavaScript runs.
function prerenderHome() {
  return {
    name: 'prerender-home',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(source) {
        const marker = '<main id="site-content"></main>';
        if (!source.includes(marker)) throw new Error('Homepage prerender target missing');
        return source.replace(marker, '<main id="site-content"><div class="page active" id="page-home">' + String(HomePage()) + '</div></main>');
      },
    },
  };
}

export default defineConfig({
  // Relative asset paths, so the built site works from any folder on any host.
  base: './',
  plugins: [copyImages(), prerenderHome()],
});
