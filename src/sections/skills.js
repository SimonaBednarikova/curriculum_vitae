import { t, heading } from '../lib/html.js';

export default (c) => `
<section class="block" data-reveal>
  ${heading(c, 'skills')}
  <ul class="tags">${c.skills.map((s) => `<li>${t(s)}</li>`).join('')}</ul>
  <h3 class="label sub">${t(c.ui.languages)}</h3>
  <ul class="tags">${c.languages.map((l) => `<li>${t(l.name)} <em>${t(l.level)}</em></li>`).join('')}</ul>
</section>`;
