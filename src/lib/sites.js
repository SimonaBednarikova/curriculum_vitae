// Live website miniatures: a 1280×800 iframe scaled into the browser frame.
// The screenshot stays underneath, so a slow or blocked site never leaves a hole.
const TIMEOUT = 9000;

function mount(view) {
  const frame = document.createElement('iframe');
  Object.assign(frame, { src: view.dataset.live, tabIndex: -1, title: '', width: 1280, height: 800 });
  frame.setAttribute('aria-hidden', 'true');
  frame.setAttribute('scrolling', 'no');
  frame.setAttribute('sandbox', 'allow-scripts allow-same-origin');
  const timer = setTimeout(() => frame.remove(), TIMEOUT);
  frame.addEventListener('load', () => { clearTimeout(timer); setTimeout(() => frame.classList.add('ready'), 600); });
  view.append(frame);
}

export function initSites() {
  const views = document.querySelectorAll('.browser-view');
  const fit = new ResizeObserver((entries) => entries.forEach(({ target, contentRect }) => {
    target.style.setProperty('--fit', contentRect.width / 1280);
    target.style.setProperty('--h', `${contentRect.height}px`);
  }));
  const near = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    near.unobserve(e.target);
    mount(e.target);
  }), { rootMargin: '150px' });
  const saveData = navigator.connection?.saveData;
  views.forEach((v) => { fit.observe(v); if (v.dataset.live && !saveData) near.observe(v); });
}
