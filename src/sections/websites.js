import { t, esc, attr, both, join, heading } from '../lib/html.js';

const domain = (url) => new URL(url).hostname.replace(/^www\./, '');

export default (c, ctx) => `
<section class="block" data-reveal>
  ${heading(c, 'websites')}
  <ul class="sites">${c.websites.map((s) => {
    const shot = ctx.exists(s.shot);
    const live = s.url && ctx.embeddable(s.url);
    const inner = `
      <span class="browser">
        <span class="browser-bar"><i></i><i></i><i></i><span class="browser-url">${s.url ? esc(domain(s.url)) : esc(s.name)}</span></span>
        <span class="browser-view"${live ? ` data-live="${esc(s.url)}"` : ''}>
          ${shot ? `<img class="shot" src="/${esc(s.shot)}" alt="" loading="lazy" decoding="async">` : `<span class="placeholder"><span>${s.url ? esc(domain(s.url)) : t(c.ui.soon)}</span></span>`}
        </span>
      </span>
      <span class="site-name">${esc(s.name)}</span>
      <span class="muted">${s.text ? t(s.text) : s.url ? '&nbsp;' : t(c.ui.soon)}</span>`;
    return `<li>${s.url
      ? `<a class="site lift" href="${esc(s.url)}" target="_blank" rel="noopener" ${attr('aria-label', both(join(s.name, s.name), both(join(', ', ', '), c.ui.open)))}>${inner}</a>`
      : `<div class="site">${inner}</div>`}</li>`;
  }).join('')}
  </ul>
</section>`;
