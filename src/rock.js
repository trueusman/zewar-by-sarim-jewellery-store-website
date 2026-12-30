/* The rough stone of the discount game: a lumpy ball of triangles cut into thick pieces that can move apart.
   Used by components/StoneGame.jsx. Plain triangles, so it is light for phones. */
const PIECES = 13;
export const VIEW = 2.7;   // how much room the picture shows around the middle; the stone itself is about 1 big
const HOLLOW = .6;  // how big the hole for the gem is

const random = n => { const s = Math.sin(n * 91.7 + 13.3) * 47453.21; return s - Math.floor(s); };
const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const times = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const unit = a => times(a, 1 / (Math.hypot(...a) || 1));

/* directions spread over a ball, a little untidy */
const spread = (n, mess, seed) => Array.from({ length: n }, (_, i) => {
  const y = 1 - 2 * (i + .5) / n, r = Math.sqrt(1 - y * y), a = i * 2.4;
  return unit(add([r * Math.cos(a), y, r * Math.sin(a)], [random(i + seed) - .5, random(i + seed + 30) - .5, random(i + seed + 60) - .5], mess));
});

/* how far the surface is from the middle in a direction: a ball with flat broken sides and small bumps */
const FLATS = spread(17, .5, 5).map((n, i) => [n, .8 + random(i + 200) * .17]);
function surface(d) {
  let r = 1.06;
  for (const [n, far] of FLATS) { const c = dot(n, d); if (c > .1) r = Math.min(r, far / c); }
  const bumps = Math.sin(d[0] * 9 + d[1] * 5) * Math.sin(d[1] * 11 - d[2] * 7) * Math.sin(d[2] * 8 + d[0] * 4);
  return r * (1 + bumps * .045);
}

/* a ball of 5120 triangles, moved about a little so that breaks look natural */
function ball() {
  const g = (1 + Math.sqrt(5)) / 2;
  let points = [[-1, g, 0], [1, g, 0], [-1, -g, 0], [1, -g, 0], [0, -1, g], [0, 1, g], [0, -1, -g], [0, 1, -g], [g, 0, -1], [g, 0, 1], [-g, 0, -1], [-g, 0, 1]].map(unit);
  let faces = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  for (let round = 0; round < 4; round++) {
    const seen = {}, half = (a, b) => seen[Math.min(a, b) + "," + Math.max(a, b)] ??= points.push(unit(add(points[a], points[b]))) - 1;
    faces = faces.flatMap(([a, b, c]) => { const x = half(a, b), y = half(b, c), z = half(c, a); return [[a, x, z], [b, y, x], [c, z, y], [x, y, z]]; });
  }
  points = points.map((p, i) => unit(add(p, [random(i) - .5, random(i + 900) - .5, random(i + 1800) - .5], .05)));
  return { points, faces };
}

/* every piece: { out: its direction, middle, start, count } into one list of numbers:
   position 3, normal 3, depth (0 outside, 1 at the hole), shade */
function build() {
  const { points, faces } = ball();
  const seeds = spread(PIECES, .55, 90);
  const outer = points.map(d => times(d, surface(d))), inner = points.map((d, i) => times(d, HOLLOW * (1 + (random(i) - .5) * .14)));
  const owner = faces.map(f => {
    const c = unit(add(add(points[f[0]], points[f[1]]), points[f[2]]));
    const wavy = unit(add(c, [Math.sin(c[1] * 13 + c[2] * 5), Math.sin(c[2] * 12 + c[0] * 6), Math.sin(c[0] * 14 + c[1] * 4)], .07));
    return seeds.reduce((best, s, i) => dot(s, wavy) > dot(seeds[best], wavy) ? i : best, 0);
  });
  const numbers = [];
  const put = (a, b, c, depths, shade) => {
    const n = unit(cross(add(b, a, -1), add(c, a, -1)));
    [a, b, c].forEach((p, i) => numbers.push(...p, ...n, depths[i], shade));
  };
  const pieces = seeds.map((out, i) => {
    const start = numbers.length / 8, edges = new Map();
    faces.forEach((f, k) => {
      if (owner[k] !== i) return;
      const shade = .93 + random(k) * .14;
      put(outer[f[0]], outer[f[1]], outer[f[2]], [0, 0, 0], shade);
      put(inner[f[0]], inner[f[2]], inner[f[1]], [1, 1, 1], shade);
      for (const [a, b] of [[f[0], f[1]], [f[1], f[2]], [f[2], f[0]]]) {
        if (edges.has(`${b},${a}`)) edges.delete(`${b},${a}`); else edges.set(`${a},${b}`, [a, b]);
      }
    });
    /* the broken sides */
    for (const [a, b] of edges.values()) {
      const shade = .8 + random(a * 3 + b) * .3;
      put(outer[a], inner[a], outer[b], [0, 1, 0], shade);
      put(outer[b], inner[a], inner[b], [0, 1, 1], shade);
    }
    return { out, middle: times(out, .8), start, count: numbers.length / 8 - start };
  });
  return { numbers: new Float32Array(numbers), pieces };
}

const VERTEX = `attribute vec3 place,normal;attribute vec2 more;
uniform mat3 turn,roll;uniform vec3 middle,move;uniform float size;
varying vec3 n,at;varying vec2 m;
void main(){
  vec3 p=turn*(roll*(place-middle)*size+middle+move);
  n=turn*roll*normal;at=place;m=more;
  float far=6.-p.z;
  gl_Position=vec4(p.xy*(6./${VIEW}),-p.z*.2*far,far);
}`;
const FRAGMENT = `precision highp float;
varying vec3 n,at;varying vec2 m;uniform vec3 light;uniform float glow;
float dice(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float soft(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
  return mix(mix(mix(dice(i),dice(i+vec3(1,0,0)),f.x),mix(dice(i+vec3(0,1,0)),dice(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(dice(i+vec3(0,0,1)),dice(i+vec3(1,0,1)),f.x),mix(dice(i+vec3(0,1,1)),dice(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){
  float grain=soft(at*9.)*.5+soft(at*24.+3.)*.32+soft(at*60.)*.18;
  vec3 k=normalize(n+(vec3(soft(at*17.),soft(at*17.+7.),soft(at*17.+13.))-.5)*.55);
  float sun=max(dot(k,normalize(vec3(-.55,.7,.62))),0.),side=max(dot(k,normalize(vec3(.9,.05,.15))),0.);
  vec3 stone=mix(vec3(.13,.13,.14),vec3(.56,.55,.55),grain)*m.y;
  /* a pale vein here and there, like silver in rock */
  float vein=smoothstep(.045,.0,abs(soft(at*3.1+5.)-.5));
  stone=mix(stone,vec3(.86,.88,.92),vein*.55*(1.-m.x));
  vec3 c=stone*(.13+sun*1.05+side*.3);
  /* inside, the rock turns to crystal in the colour of the gem */
  float inside=smoothstep(.12,.8,m.x);
  vec3 crystal=light*(.25+sun*.7+.6*pow(soft(at*30.),3.));
  c=mix(c,crystal,inside*.85)+light*glow*(inside*.75+.1*m.x);
  gl_FragColor=vec4(pow(c,vec3(.62)),1.);
}`;

const rotation = (x, y, z) => {
  const [a, b, c, d, e, f] = [Math.cos(x), Math.sin(x), Math.cos(y), Math.sin(y), Math.cos(z), Math.sin(z)];
  return [c * e, a * f + b * d * e, b * f - a * d * e, -c * f, a * e - b * d * f, b * e + a * d * f, d, -b * c, a * c];
};
/* 0 to 1 with a small overshoot */
const spring = t => t <= 0 ? 0 : 1 - Math.exp(-9 * t) * Math.cos(16 * t);
const smooth = (from, to, x) => { const t = Math.min(1, Math.max(0, (x - from) / (to - from))); return t * t * (3 - 2 * t); };

/* gives draw({ size, time, since, light }) or null where the browser cannot do this.
   since: seconds since the first, second and third hit (below 0: not yet)      light: colour inside, 0 to 1 */
export function rockPainter(canvas) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: true, preserveDrawingBuffer: true });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, text] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, text);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  const { numbers, pieces } = build();
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, numbers, gl.STATIC_DRAW);
  [["place", 3, 0], ["normal", 3, 12], ["more", 2, 24]].forEach(([name, count, from]) => {
    const spot = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(spot);
    gl.vertexAttribPointer(spot, count, gl.FLOAT, false, 32, from);
  });
  const at = Object.fromEntries(["turn", "roll", "middle", "move", "size", "light", "glow"].map(name => [name, gl.getUniformLocation(program, name)]));
  gl.enable(gl.DEPTH_TEST);

  return {
    draw({ size, time, since: [one, two, three], light }) {
      if (canvas.width !== size) canvas.width = canvas.height = size;
      gl.viewport(0, 0, size, size);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      if (three > 1.1) return;
      const jolt = [one, two].reduce((sum, t) => sum + (t > 0 ? Math.exp(-t * 7) * Math.sin(t * 38) : 0), 0);
      gl.uniformMatrix3fv(at.turn, false, rotation(.16 + jolt * .05, time * .32, jolt * .09));
      gl.uniform3fv(at.light, light);
      gl.uniform1f(at.glow, smooth(0, .3, one) * .9 + smooth(0, .3, two) * .5);
      pieces.forEach(({ out, middle, start, count }, i) => {
        const own = .55 + random(i + 7) * .9;
        let far = (.06 * spring(one) + .11 * spring(two)) * own, drop = 0, shrink = 1, spin = [0, 0, 0];
        spin = [1, 2, 3].map(k => (random(i * 3 + k) - .5) * .3 * spring(two));
        if (three > 0) {
          far += (1.9 + own) * (1 - Math.exp(-three * 2.6)) * .75;
          drop = 2.3 * three * three;
          shrink = 1 - smooth(.35, 1.05, three);
          spin = spin.map((s, k) => s + (random(i * 5 + k) - .5) * 9 * three);
        }
        gl.uniform3fv(at.middle, middle);
        gl.uniform3fv(at.move, add(times(out, far), [0, -drop, 0]));
        gl.uniform1f(at.size, Math.max(shrink, .001));
        gl.uniformMatrix3fv(at.roll, false, rotation(...spin));
        gl.drawArrays(gl.TRIANGLES, start, count);
      });
    }
  };
}
