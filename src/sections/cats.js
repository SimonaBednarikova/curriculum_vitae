import { t, esc, attr, heading, media, join } from '../lib/html.js';
import icons from '../lib/icons.js';
import { ageOn } from '../lib/age.js';

const catAge = (cat) => {
  if (!cat.birthYear) return t(cat.age);
  const n = new Date().getFullYear() - cat.birthYear;
  return `<span data-cat-year="${esc(cat.birthYear)}">${n}</span> ${t(n >= 5 || n === 0 ? join('years old', 'rokov') : n === 1 ? join('year old', 'rok') : join('years old', 'roky'))}`;
};

export default (c, ctx) => `
<section class="block" data-reveal>
  ${heading(c, 'cats', icons.cat)}
  <div class="cats">${c.cats.map((cat) => `
    <article class="cat card">
      <div class="cat-photos">${cat.photos.map((p, i) => {
        const alt = join(`${cat.name}, ${c.ui.photo.en.toLowerCase()} ${i + 1}`, `${cat.name}, ${c.ui.photo.sk.toLowerCase()} ${i + 1}`);
        return `
        <button type="button" class="photo" data-lightbox="cat-${esc(cat.name)}" ${attr('aria-label', alt)}>
          ${media(ctx, p, { alt, label: i === 0 ? c.ui.photo : '' })}
          <template><p class="lb-title">${esc(cat.name)}</p><p class="muted">${catAge(cat)}</p></template>
        </button>`;
      }).join('')}
      </div>
      <h4>${esc(cat.name)}</h4>
      <p class="muted">${catAge(cat)}</p>
      ${cat.meaning ? `<p class="meaning">${t(cat.meaning)}</p>` : ''}
    </article>`).join('')}
  </div>
</section>`;
