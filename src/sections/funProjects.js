import { t, esc, heading } from '../lib/html.js';

export default (c) => `
<section class="block" data-reveal>
  ${heading(c, 'funProjects')}
  <ul class="tags">${c.funProjects.length
    ? c.funProjects.map((p) => `<li>${p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener">${t(p.title)}</a>` : t(p.title)}</li>`).join('')
    : `<li class="soon">${t(c.ui.soon)}</li>`}</ul>
</section>`;
