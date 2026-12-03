import { t, attr, esc } from '../lib/html.js';

export default (c) => `
<header class="header">
  <a class="brand" href="#top">
    <span class="brand-mark" data-lily-slot="header"><img src="/lily/lily-mark.webp" alt="" width="30" height="36"></span>
    <span class="brand-name">${esc(c.person.name)}</span>
  </a>
  <div class="header-tools">
    <nav class="pill rooms">
      <a href="#top" data-room="work" aria-current="true">${t(c.ui.work)}</a>
      <a href="#life" data-room="life">${t(c.ui.life)}</a>
    </nav>
    <div class="pill langs" role="group" ${attr('aria-label', c.ui.language)}>
      <button type="button" data-set-lang="sk" aria-pressed="false">SK</button>
      <button type="button" data-set-lang="en" aria-pressed="true">ENG</button>
    </div>
  </div>
</header>`;
