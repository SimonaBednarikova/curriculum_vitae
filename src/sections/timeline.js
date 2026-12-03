import { t, heading } from '../lib/html.js';

export const rows = (list) => `<ol class="timeline">${list.map((i) => `
  <li class="row">
    <span class="years">${t(i.years)}</span>
    <div><p class="row-title">${t(i.title)}</p><p class="muted">${t(i.place)}</p></div>
  </li>`).join('')}
</ol>`;
