import { t, esc } from '../lib/html.js';

export default (c) => `
<div class="hero wrap">
  <div class="hero-lily enter" data-lily-slot="hero">
    <img class="lily-still" src="/lily/lily-still.webp" alt="" width="640" height="784" fetchpriority="high">
  </div>
  <div class="hero-text">
    <p class="kicker enter">${t(c.ui.kicker)}</p>
    <h1 class="enter">${esc(c.person.name).replace(' ', '<br>')}</h1>
    <p class="tagline enter">${t(c.person.tagline)}</p>
  </div>
</div>`;
