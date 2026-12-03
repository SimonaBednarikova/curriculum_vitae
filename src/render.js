// The page layout. To reorder or hide a section, edit the two lists below.
import header from './sections/header.js';
import hero from './sections/hero.js';
import education from './sections/education.js';
import experience from './sections/experience.js';
import websites from './sections/websites.js';
import skills from './sections/skills.js';
import funProjects from './sections/funProjects.js';
import actions from './sections/actions.js';
import lifeHead from './sections/lifeHead.js';
import signs from './sections/signs.js';
import paintings from './sections/paintings.js';
import cats from './sections/cats.js';
import reading from './sections/reading.js';
import favourites from './sections/favourites.js';
import socials from './sections/socials.js';
import footer from './sections/footer.js';
import lightbox from './sections/lightbox.js';
import { t } from './lib/html.js';

const WORK = [education, experience, websites, skills, funProjects];
const LIFE = [signs, paintings, cats, reading, favourites, socials];

export function render(content, ctx) {
  const run = (list) => list.map((s) => s(content, ctx)).join('');
  return `
${header(content)}
<main id="top">
  <div class="room-work" id="work">
    ${hero(content)}
    <div class="room-head wrap" data-reveal>
      <p class="kicker">01 · ${t(content.ui.work)}</p>
      <h2>${t(content.ui.workTitle)}</h2>
    </div>
    <div class="grid wrap">${run(WORK)}</div>
    ${actions(content, ctx)}
  </div>
  <div class="room-life" id="life">
    ${lifeHead(content)}
    <div class="life-body">
      <div class="grid wrap">${run(LIFE)}</div>
      ${footer(content)}
    </div>
  </div>
</main>
<canvas class="lily-canvas" aria-hidden="true"></canvas>
${lightbox(content)}`;
}
