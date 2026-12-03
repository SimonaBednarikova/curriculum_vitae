import { t, esc, heading } from '../lib/html.js';
import icons from '../lib/icons.js';
import { rows } from './timeline.js';

export default (c) => `
<section class="block half" data-reveal>
  ${heading(c, 'experience')}
  ${rows(c.experience)}
  <a class="project card" href="${esc(c.project.url)}" target="_blank" rel="noopener">
    <span class="kicker">${t(c.project.label)}</span>
    <span class="row-title">${t(c.project.title)} ${icons.arrow}</span>
    <span class="muted">${t(c.project.text)}</span>
  </a>
</section>`;
