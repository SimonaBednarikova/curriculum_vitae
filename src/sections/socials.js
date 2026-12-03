import { t, esc, heading, media } from '../lib/html.js';
import icons from '../lib/icons.js';

const names = { instagram: 'Instagram', spotify: 'Spotify', substack: 'Substack' };

export default (c, ctx) => `
<section class="block" data-reveal>
  ${heading(c, 'find')}
  <ul class="socials">${Object.entries(names).map(([key, name]) => {
    const l = c.links[key];
    const inner = `
      <span class="avatar">${media(ctx, l.avatar)}<span class="badge badge-${key}">${icons[key]}</span></span>
      <span><span class="row-title">${name}</span><span class="muted">${l.url ? esc(l.handle) : t(c.ui.soon)}</span></span>`;
    return `<li>${l.url ? `<a class="social lift" href="${esc(l.url)}" target="_blank" rel="noopener">${inner}</a>` : `<div class="social">${inner}</div>`}</li>`;
  }).join('')}
  </ul>
</section>`;
