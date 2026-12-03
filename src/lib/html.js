// Small helpers used by the section files. They run at build time, not in the browser.
export const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

const pick = (v, lang) => (v && typeof v === 'object' ? v[lang] ?? v.en : v) ?? '';

/** Text in both languages. CSS shows the active one. Plain strings are printed once. */
export const t = (v) => {
  if (!v || typeof v !== 'object') return esc(v);
  return `<span data-l="en" lang="en">${esc(pick(v, 'en'))}</span><span data-l="sk" lang="sk">${esc(pick(v, 'sk'))}</span>`;
};

/** A translated attribute such as aria-label: the browser swaps it on language change. */
export const attr = (name, v) =>
  `${name}="${esc(pick(v, 'en'))}" data-i18n-attr="${name}" data-en="${esc(pick(v, 'en'))}" data-sk="${esc(pick(v, 'sk'))}"`;

export const join = (en, sk) => ({ en, sk });
export const both = (v, suffix) => ({ en: pick(v, 'en') + pick(suffix, 'en'), sk: pick(v, 'sk') + pick(suffix, 'sk') });
export { pick };

export const heading = (c, key, extra = '') => `<h3 class="label">${extra}${t(c.ui[key])}</h3>`;

/** An image if the file exists in public/, otherwise a quiet placeholder. */
export const media = (ctx, path, { alt = '', label, className = '', width, height, eager = false } = {}) => {
  if (ctx.exists(path)) {
    return `<img class="${className}" src="/${esc(path)}" alt="${esc(pick(alt, 'en'))}"${width ? ` width="${width}" height="${height}"` : ''} ${eager ? '' : 'loading="lazy"'} decoding="async">`;
  }
  return `<span class="placeholder ${className}">${label ? `<span>${t(label)}</span>` : ''}</span>`;
};
