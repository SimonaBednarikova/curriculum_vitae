import { t, esc } from '../lib/html.js';
import icons from '../lib/icons.js';

export default (c, ctx) => {
  const en = c.cv.en;
  const sk = ctx.exists(c.cv.sk) ? c.cv.sk : en; // falls back to English until a Slovak PDF exists
  return `
<div class="actions wrap" data-reveal>
  <a class="button" href="/${esc(en)}" data-i18n-attr="href" data-en="/${esc(en)}" data-sk="/${esc(sk)}" download>${icons.download}${t(c.ui.download)}</a>
  <a class="chip" href="${esc(c.links.linkedin.url)}" target="_blank" rel="noopener"><span class="brand-linkedin">${icons.linkedin}</span>LinkedIn</a>
  <a class="chip" href="${esc(c.links.github.url)}" target="_blank" rel="noopener">${icons.github}GitHub</a>
</div>`;
};
