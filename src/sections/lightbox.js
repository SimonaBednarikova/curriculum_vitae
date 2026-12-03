import { attr } from '../lib/html.js';
import icons from '../lib/icons.js';

export default (c) => `
<dialog class="lightbox">
  <div class="lb-stage"></div>
  <div class="lb-caption" aria-live="polite"></div>
  <button type="button" class="lb-btn lb-close" ${attr('aria-label', c.ui.close)}>${icons.close}</button>
  <button type="button" class="lb-btn lb-prev" ${attr('aria-label', c.ui.prev)}>${icons.prev}</button>
  <button type="button" class="lb-btn lb-next" ${attr('aria-label', c.ui.next)}>${icons.next}</button>
</dialog>`;
