import { t, esc } from '../lib/html.js';
import { ageOn } from '../lib/age.js';

export default (c) => `
<div class="seam">
  <div class="seam-work" aria-hidden="true">
    <p class="kicker">01 · ${t(c.ui.work)}</p>
    <p class="seam-title">${t(c.ui.workTitle)}</p>
    <p class="muted">${c.skills.slice(0, 4).map(esc).join(' · ')}</p>
  </div>
  <div class="seam-life">
    <p class="kicker">02 · ${t(c.ui.life)}</p>
    <h2>${t(c.ui.lifeTitle)}</h2>
    <p class="muted">${t(c.ui.lifeTagline)}</p>
    <p class="age"><strong data-age="${esc(c.person.birthDate)}">${ageOn(c.person.birthDate)}</strong> <span>${t(c.ui.age)}</span></p>
  </div>
  <div class="seam-lily" data-lily-slot="life">
    <img class="lily-still" src="/lily/lily-still.webp" alt="" width="640" height="784" loading="lazy">
  </div>
</div>`;
