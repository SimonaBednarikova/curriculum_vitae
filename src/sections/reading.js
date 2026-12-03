import { t, esc, heading, media } from '../lib/html.js';

export default (c, ctx) => `
<section class="block" data-reveal>
  ${heading(c, 'reading')}
  <ul class="books">${c.books.slice(0, 4).map((b) => `
    <li>
      <div class="photo cover">${media(ctx, b.cover, { alt: b.title, label: b.title })}</div>
      <p class="book-title">${t(b.title)}</p>
      <p class="muted">${esc(b.author)}</p>
      ${b.note ? `<p class="meaning">${t(b.note)}</p>` : ''}
    </li>`).join('')}
  </ul>
</section>`;
