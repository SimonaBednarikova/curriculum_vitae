import { t, esc } from '../lib/html.js';

export default (c) => `
<footer class="footer wrap">
  <a href="mailto:${esc(c.person.email)}">${esc(c.person.email)}</a>
  <span>${t(c.person.location)}</span>
</footer>`;
