import { heading } from '../lib/html.js';
import { rows } from './timeline.js';

export default (c) => `
<section class="block half" data-reveal>
  ${heading(c, 'education')}
  ${rows(c.education)}
</section>`;
