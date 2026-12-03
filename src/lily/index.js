// One lily canvas that travels: hero → header mark → edge of the Life sheet.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { createRenderer } from './renderer.js';

const lerp = (a, b, t) => a + (b - a) * t;
const mixRect = (a, b, t) => ({ x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), width: lerp(a.width, b.width, t), height: lerp(a.height, b.height, t) });

/** False without WebGL, or when it would run on the CPU: the still image stays then. */
function hasFastWebGL() {
  const gl = document.createElement('canvas').getContext('webgl', { failIfMajorPerformanceCaveat: true });
  gl?.getExtension('WEBGL_lose_context')?.loseContext();
  return Boolean(gl);
}

export function initLily() {
  if (!window.Worker || !hasFastWebGL()) return;
  const quality = Math.min(innerWidth, innerHeight) < 700 ? 0.55 : 1;
  const worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
  worker.onmessage = ({ data }) => { worker.terminate(); run(data, quality); };
  worker.postMessage(quality);
}

function run(data, quality) {
  const canvas = document.querySelector('.lily-canvas');
  const capture = new URLSearchParams(location.search).has('capture'); // used by scripts/lily-still.mjs
  const lily = createRenderer(canvas, data, { quality, preserve: capture });
  if (!lily) return;

  const slot = (name) => document.querySelector(`[data-lily-slot="${name}"]`);
  const hero = slot('hero'), header = slot('header'), life = slot('life'), mark = header.querySelector('img');
  const progress = { dock: 0, grow: 0 };
  let size = { width: 1, height: 1 };

  const resize = () => {
    const w = Math.max(hero.offsetWidth, life.offsetWidth, 2);
    size = { width: w, height: (w * 784) / 640 };
    canvas.style.width = `${size.width}px`;
    canvas.style.height = `${size.height}px`;
    lily.resize(size.width, size.height);
  };
  resize();
  addEventListener('resize', resize);

  // hero → header
  gsap.to(progress, { dock: 1, ease: 'none', scrollTrigger: { start: 0, end: () => hero.offsetTop + hero.offsetHeight * 0.8, scrub: 0.4, invalidateOnRefresh: true } });
  // header → plum sheet
  gsap.to(progress, { grow: 1, ease: 'none', scrollTrigger: { trigger: '#life', start: 'top 95%', end: 'top 20%', scrub: 0.6 } });

  addEventListener('pointermove', (e) => {
    lily.state.pointerX = (e.clientX / innerWidth) * 2 - 1;
    lily.state.pointerY = (e.clientY / innerHeight) * 2 - 1;
  }, { passive: true });

  const ease = gsap.parseEase('power2.out');
  let frames = 0;
  gsap.ticker.add((time, delta) => {
    const { dock, grow } = progress;
    const from = header.getBoundingClientRect();
    let rect, opacity;
    if (grow > 0) {
      // grows out of the plum sheet and rises onto its edge, without crossing the CV text
      const eased = ease(grow);
      const to = life.getBoundingClientRect();
      const seed = { x: to.x + to.width * 0.3, y: to.y + to.height * 0.55, width: to.width * 0.4, height: to.height * 0.4 };
      rect = mixRect(seed, to, eased);
      opacity = Math.min(1, grow * 2.5);
      lily.state.saturation = lerp(0.55, 1, eased);
      lily.state.spin = (1 - eased) * -0.5;
    } else {
      // the hero slot scrolls with the page; use its resting place so the flight stays smooth
      const h = hero.getBoundingClientRect();
      const rest = { x: h.x, y: Math.max(h.y, from.y), width: h.width, height: h.height };
      rect = mixRect(rest, from, dock);
      opacity = 1 - Math.max(0, (dock - 0.75) / 0.25);
      lily.state.saturation = lerp(1, 0.55, dock);
      lily.state.spin = 0;
    }
    mark.style.setProperty('--mark', 1 - opacity);
    canvas.style.zIndex = grow > 0 ? 29 : 31; // above the header only while docking into it

    const visible = opacity > 0.01 && rect.y < innerHeight && rect.y + rect.height > 0 && !document.hidden;
    canvas.style.visibility = visible ? 'visible' : 'hidden';
    if (!visible) return; // rendering pauses while off-screen
    canvas.style.opacity = opacity;
    canvas.style.transform = `translate3d(${rect.x}px, ${rect.y}px, 0) scale(${rect.width / size.width})`;
    lily.draw(Math.min(0.05, delta / 1000));
    if (++frames === 2) { document.documentElement.classList.add('lily-live'); if (capture) window.lilyCanvas = canvas; }
  });
  ScrollTrigger.refresh();
}
