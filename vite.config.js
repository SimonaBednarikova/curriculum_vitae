import { defineConfig } from 'vite';
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const root = import.meta.dirname;
const json = (file, fallback) => (existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : fallback);

// Turns content.json + src/sections into the static HTML of the page.
function page() {
  return {
    name: 'page-from-content',
    transformIndexHtml: {
      order: 'pre',
      async handler(html, { server }) {
        const { render } = server ? await server.ssrLoadModule('/src/render.js') : await import('./src/render.js');
        const { esc } = await import('./src/lib/html.js');
        const content = json(resolve(root, 'content.json'));
        const embed = json(resolve(root, 'public/images/sites/embed.json'), {});
        const ctx = {
          exists: (p) => Boolean(p) && existsSync(resolve(root, 'public', p)),
          embeddable: (url) => embed[url] !== false,
        };
        return html
          .replaceAll('%TITLE%', esc(content.meta.title))
          .replaceAll('%DESCRIPTION%', esc(content.meta.description))
          .replace('<!--app-->', () => render(content, ctx));
      },
    },
    configureServer(server) {
      server.watcher.add([resolve(root, 'content.json'), resolve(root, 'public')]);
      const reload = (file) => { if (/content\.json$|\/public\/|\/src\/(sections|render|lib\/(html|icons))/.test(file)) server.ws.send({ type: 'full-reload' }); };
      server.watcher.on('change', reload).on('add', reload).on('unlink', reload);
    },
  };
}

export default defineConfig({ plugins: [page()] });
