import { t, esc, attr, heading, media } from '../lib/html.js';

export default (c, ctx) => {
  const f = c.favourites;
  const drinks = [...f.drinks, f.sparklyDrink].filter(Boolean);
  return `
<section class="block" data-reveal>
  ${heading(c, 'favourites')}
  <ul class="swatches">${f.colours.map((x) => `
    <li><span class="swatch" style="--c:${esc(x.hex)}" aria-hidden="true"></span><span>${t(x.name)}</span></li>`).join('')}
  </ul>
  <div class="lists">
    <div><h4 class="label sub">${t(c.ui.drinks)}</h4><ul>${drinks.map((d) => `<li>${t(d)}</li>`).join('')}${f.sparklyDrink ? '' : `<li class="soon">✦ ${t(c.ui.soon)}</li>`}</ul></div>
    <div><h4 class="label sub">${t(c.ui.wine)}</h4><ul>${f.wine.map((d) => `<li>${t(d)}</li>`).join('')}</ul></div>
    <div><h4 class="label sub">${t(c.ui.cafes)}</h4><ul>${f.cafes.map((d) => `<li>${esc(d.name)} <span class="muted">· ${esc(d.where)}</span></li>`).join('')}</ul></div>
  </div>
  ${f.clothing.length ? `<h4 class="label sub">${t(c.ui.clothing)}</h4><ul class="books">${f.clothing.map((p) => `<li><div class="photo cover">${media(ctx, p.image, { alt: p.name, label: p.name })}</div><p class="muted">${t(p.name)}</p></li>`).join('')}</ul>` : ''}
</section>`;
};
