// Draws the lily on a transparent canvas. Drive it through `state` (e.g. with GSAP).
const VS = `
attribute vec3 aPos, aCol, aVec; attribute vec2 aSF;
uniform mat3 uR; uniform float uT, uF, uAsp, uPs, uAlpha, uBias, uHair, uSat;
varying vec4 vC;
vec3 flow(vec3 p, float t){
  return vec3(
    sin(p.y*1.9 + t*0.55) + 0.6*sin(p.z*3.1 + p.x*1.3 + t*0.37),
    sin(p.x*2.2 + t*0.47 + 1.7) + 0.6*sin(p.z*2.7 - t*0.41 + p.y*0.9),
    sin(p.x*2.9 + p.y*1.1 + t*0.43) + 0.6*sin(p.y*2.5 - t*0.52));
}
void main(){
  float s = aSF.x, tip = aSF.y;
  vec3 p = aPos;
  p += 0.045 * flow(p, uT);
  p += 0.012 * flow(p*3.7 + 4.0, uT*1.9);
  p += 0.0035 * vec3(sin(uT*2.3 + s*90.0), cos(uT*2.9 + s*70.0), sin(uT*1.7 + s*50.0));
  vec3 hv = aVec * uHair * (0.7 + 0.5*sin(uT*1.4 + s*40.0));
  hv += length(aVec) * 0.4 * vec3(sin(uT*2.1 + s*61.0), cos(uT*1.7 + s*47.0), sin(uT*1.3 + s*29.0));
  p += tip * hv;
  vec3 q = uR * p;
  float w = 6.0 - q.z;
  gl_Position = vec4(q.x*uF/uAsp, (q.y + 0.22)*uF, (-q.z*0.15 - uBias)*w, w);
  gl_PointSize = uPs * 6.0 / w;
  vec3 col = mix(vec3(dot(aCol, vec3(0.299, 0.587, 0.114))), aCol, uSat);
  vC = vec4(col, uAlpha * (1.0 - 0.45*tip));
}`;
const FS = `precision mediump float; varying vec4 vC; void main(){ gl_FragColor = vC; }`;

export function createRenderer(canvas, data, { quality = 1, preserve = false } = {}) {
  const gl = canvas.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: preserve });
  if (!gl) return null;
  const compile = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  gl.useProgram(prog);

  const attrs = [['aPos', 3, 0], ['aCol', 3, 12], ['aVec', 3, 24], ['aSF', 2, 36]].map(([n, size, off]) => [gl.getAttribLocation(prog, n), size, off]);
  const U = {};
  for (const n of ['uR', 'uT', 'uF', 'uAsp', 'uPs', 'uAlpha', 'uBias', 'uHair', 'uSat']) U[n] = gl.getUniformLocation(prog, n);
  const buffer = (arr) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW); return { b, n: arr.length / 11 }; };
  const B = { pts: buffer(data.pts), hair: buffer(data.hair), conn: buffer(data.conn) };
  const bind = (o) => {
    gl.bindBuffer(gl.ARRAY_BUFFER, o.b);
    for (const [loc, size, off] of attrs) { gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 44, off); }
  };

  const state = { saturation: 1, spin: 0, pointerX: 0, pointerY: 0 };
  const eased = { x: 0, y: 0 };
  let t = 0;

  function resize(width, height) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
  }

  function draw(dt) {
    t += dt;
    eased.x += (state.pointerX - eased.x) * 0.05;
    eased.y += (state.pointerY - eased.y) * 0.05;
    const ay = Math.sin(t * 0.23) * 0.10 + eased.x * 0.28 + state.spin;
    const ax = Math.sin(t * 0.17 + 1) * 0.04 + eased.y * 0.16;
    const cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax);
    const asp = canvas.width / canvas.height;
    gl.depthMask(true);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.uniformMatrix3fv(U.uR, false, [cy, sx * sy, -cx * sy, 0, cx, sx, sy, -sx * cy, cx * cy]);
    gl.uniform1f(U.uT, t);
    gl.uniform1f(U.uAsp, asp);
    gl.uniform1f(U.uF, Math.min(6 / 2.0, (6 * asp) / 1.8));
    gl.uniform1f(U.uPs, Math.max(1.4, (Math.min(canvas.height, canvas.width * 1.2) / 900) * 2.5) / Math.sqrt(quality));
    gl.uniform1f(U.uHair, 1.0 + 0.45 * Math.sin(t * 0.55));
    gl.uniform1f(U.uSat, state.saturation);

    gl.disable(gl.BLEND);
    gl.uniform1f(U.uAlpha, 1);
    gl.uniform1f(U.uBias, 0);
    bind(B.pts);
    gl.drawArrays(gl.POINTS, 0, B.pts.n);

    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.depthMask(false);
    gl.uniform1f(U.uAlpha, 0.2);
    bind(B.conn);
    gl.drawArrays(gl.LINES, 0, B.conn.n);
    gl.uniform1f(U.uAlpha, 0.7);
    gl.uniform1f(U.uBias, 0.004);
    bind(B.hair);
    gl.drawArrays(gl.LINES, 0, B.hair.n);
  }

  return { state, resize, draw };
}
