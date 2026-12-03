// The initial language is set by the inline script in index.html, before first paint.
const root = document.documentElement;

function apply(lang) {
  root.lang = lang;
  document.querySelectorAll('[data-i18n-attr]').forEach((el) => el.setAttribute(el.dataset.i18nAttr, el.dataset[lang]));
  document.querySelectorAll('[data-set-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.setLang === lang));
}

export function initI18n(onChange) {
  apply(root.lang === 'sk' ? 'sk' : 'en');
  let timer;
  document.querySelectorAll('[data-set-lang]').forEach((button) => button.addEventListener('click', () => {
    const lang = button.dataset.setLang;
    try { localStorage.setItem('lang', lang); } catch {}
    root.classList.add('lang-fading');
    clearTimeout(timer);
    timer = setTimeout(() => { apply(lang); root.classList.remove('lang-fading'); onChange?.(); }, 150);
  }));
}
