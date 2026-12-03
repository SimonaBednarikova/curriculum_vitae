import { t, esc, heading } from '../lib/html.js';

export default (c, ctx) => `
<section class="block" data-reveal>
  ${heading(c, 'signs')}
  <ul class="signs">${c.signs.map((s) => `
    <li class="sign card lift" style="--sign:${esc(s.color)}">
      <span class="glyph">${ctx.exists(s.art) ? `<img src="/${esc(s.art)}" alt="" loading="lazy">` : ''}<span aria-hidden="true">${esc(s.glyph)}</span></span>
      <span class="sign-role">${t(s.role)}</span>
      <span class="sign-name">${t(s.name)}</span>
      <span class="sign-pills"><span>${t(s.element)}</span><span>${t(s.dates)}</span></span>
    </li>`).join('')}
  </ul>
</section>`;
