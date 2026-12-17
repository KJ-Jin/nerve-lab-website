import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import { routes, routeForPath } from './src/lib/routes.js';
import { renderDocument, renderSitemap } from './src/render-document.js';

const root = fileURLToPath(new URL('.', import.meta.url));

function staticPages() {
  return {
    name: 'static-pages',
    configureServer(server) {
      // Simulate the production directory pages while editing with Vite.
      server.middlewares.use(async (req, res, next) => {
        if (req.method !== 'GET' && req.method !== 'HEAD') return next();
        const url = new URL(req.url, 'http://localhost');
        const id = routeForPath(url.pathname);
        if (!id) return next();
        if (url.pathname !== '/' && !url.pathname.endsWith('/') && !url.pathname.endsWith('.html')) {
          res.writeHead(302, { Location: url.pathname + '/' + url.search });
          return res.end();
        }
        try {
          const shell = readFileSync(join(root, 'index.html'), 'utf8');
          const transformed = await server.transformIndexHtml('/index.html', shell);
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(req.method === 'HEAD' ? undefined : renderDocument(transformed, id));
        } catch (error) { next(error); }
      });
    },
    writeBundle({ dir }) {
      cpSync(join(root, 'images'), join(dir, 'images'), { recursive: true });
      // Vite first writes the shared shell with bundled asset references.
      const shell = readFileSync(join(dir, 'index.html'), 'utf8');
      for (const [id, { path }] of Object.entries(routes)) {
        const folder = join(dir, path);
        mkdirSync(folder, { recursive: true });
        writeFileSync(join(folder, 'index.html'), renderDocument(shell, id));
      }
      writeFileSync(join(dir, 'sitemap.xml'), renderSitemap());
    },
  };
}

export default defineConfig({
  // Relative paths support both the UW directory and GitHub Pages.
  base: './',
  plugins: [staticPages()],
});
