import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-500.css';
import '@fontsource/inter/latin-ext-400.css';
import '@fontsource/inter/latin-ext-500.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/header.css';
import './styles/work.css';
import './styles/life.css';
import './styles/lily.css';
import { initI18n } from './lib/i18n.js';
import { initAges } from './lib/age.js';
import { initLightbox } from './lib/lightbox.js';
import { initSites } from './lib/sites.js';
import { initMotion, reducedMotion } from './lib/motion.js';
import { initLily } from './lily/index.js';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

initI18n(() => ScrollTrigger.refresh());
initAges();
initLightbox();
initSites();
initMotion();

if (!reducedMotion) {
  // Wait until the page has painted: the still image covers the first moment.
  const start = () => (window.requestIdleCallback ?? setTimeout)(() => initLily());
  document.readyState === 'complete' ? start() : addEventListener('load', start);
}
