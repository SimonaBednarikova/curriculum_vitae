// Builds the geometry off the main thread so scrolling never stutters.
import { build } from './scene.js';
self.onmessage = (e) => {
  const data = build(e.data);
  self.postMessage(data, [data.pts.buffer, data.hair.buffer, data.conn.buffer]);
};
