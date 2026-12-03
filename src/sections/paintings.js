import { t, esc, attr, heading, media, pick, join } from '../lib/html.js';

export default (c, ctx) => `
<section class="block" data-reveal>
  ${heading(c, 'paint')}
  <div class="paintings">${c.paintings.map((p, i) => {
    const fallback = join(`${c.ui.painting.en} ${i + 1}`, `${c.ui.painting.sk} ${i + 1}`);
    const title = p.title || fallback;
    const meta = [p.year, p.medium].filter(Boolean);
    const caption = meta.length ? join(meta.map((m) => pick(m, 'en')).join(' · '), meta.map((m) => pick(m, 'sk')).join(' · ')) : c.ui.soon;
    return `
    <button type="button" class="photo painting" data-lightbox="paintings" ${attr('aria-label', title)}>
      ${media(ctx, p.image, { alt: title, label: title })}
      <template><p class="lb-title">${t(title)}</p><p class="muted">${t(caption)}</p></template>
    </button>`;
  }).join('')}
  </div>
</section>`;
