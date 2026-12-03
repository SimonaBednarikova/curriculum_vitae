import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

function reveals() {
  const blocks = gsap.utils.toArray('[data-reveal]');
  gsap.set(blocks, { opacity: 0, y: reducedMotion ? 0 : 20 });
  ScrollTrigger.batch(blocks, {
    start: 'top 80%',
    once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: reducedMotion ? 0.3 : 0.7, ease: 'power3.out', stagger: 0.06, overwrite: true, clearProps: 'transform' }),
  });
  // Anything at the very bottom can never reach the 80% line, so show it at the end.
  ScrollTrigger.create({ start: 'max', onEnter: () => gsap.to(blocks, { opacity: 1, y: 0, duration: 0.4 }) });
}

function rooms() {
  const links = document.querySelectorAll('[data-room]');
  const set = (room) => {
    document.documentElement.dataset.room = room;
    links.forEach((a) => (a.dataset.room === room ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  };
  ScrollTrigger.create({ trigger: '#life', start: () => `top ${document.querySelector('.header').offsetHeight + 1}`, onEnter: () => set('life'), onLeaveBack: () => set('work') });
}

/** Work stays put at its last screen while the plum sheet slides over it (CSS sticky). */
function sheet() {
  if (reducedMotion) return;
  const work = document.getElementById('work');
  const update = () => work.style.setProperty('--stick', `${Math.min(0, window.innerHeight - work.offsetHeight)}px`);
  new ResizeObserver(() => { update(); ScrollTrigger.refresh(); }).observe(work);
  addEventListener('resize', update);
  work.classList.add('is-sticky');
}

export function initMotion() {
  sheet();
  reveals();
  rooms();
}
