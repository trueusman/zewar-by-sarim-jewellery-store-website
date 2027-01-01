/* Draws cut stones the way light really moves through them: every pixel follows a ray that enters the stone,
   bounces between its flat faces and leaves towards the lights. A stone is only a list of planes
   (direction and distance), so there are no 3D files to download. Used by Stones.jsx and snap.js. */
const MAX = 64;

const VERTEX = "attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}";
const FRAGMENT = `precision highp float;
varying vec2 v;
uniform vec4 planes[${MAX}];
uniform int count;
uniform mat3 turn;      // stone to room
uniform vec3 absorb;    // how much of each colour the stone swallows
uniform float zoom;

/* the room: dark, with a few bright lamps, like a jeweller's counter */
float lamp(vec3 d,vec3 to,float size,float soft){return smoothstep(size-soft,size+soft,dot(d,normalize(to)));}
vec3 room(vec3 d){
  float up=d.y*.5+.5;
  vec3 c=mix(vec3(.07,.07,.08),vec3(.62,.63,.68),up*up);
  c+=vec3(5.,4.9,4.7)*lamp(d,vec3(-.5,.8,.7),.93,.02);
  c+=vec3(3.4,3.5,3.8)*lamp(d,vec3(.85,.5,.45),.95,.02);
  c+=vec3(2.6)*lamp(d,vec3(.1,.35,1.),.972,.012);
  c+=vec3(1.7,1.7,1.8)*lamp(d,vec3(-.9,-.1,.5),.95,.03);
  c+=vec3(1.5)*lamp(d,vec3(.3,-.7,.6),.95,.03);
  c+=vec3(2.2)*lamp(d,vec3(.2,1.,-.3),.92,.03);
  return c;
}
/* leaves the stone at the nearest face ahead */
float leave(vec3 o,vec3 d,out vec3 n){
  float t=1e5;n=vec3(0.,0.,1.);
  for(int i=0;i<${MAX};i++){if(i>=count)break;vec4 q=planes[i];float s=dot(q.xyz,d);
    if(s>1e-4){float k=(q.w-dot(q.xyz,o))/s;if(k<t){t=k;n=q.xyz;}}}
  return max(t,0.);
}
float mirror(float c){float r=.078;return r+(1.-r)*pow(1.-clamp(c,0.,1.),5.);}
void main(){
  vec3 eye=vec3(0.,0.,7.),ray=normalize(vec3(v*zoom,-7.));
  vec3 o=eye*turn,d=ray*turn;    // room to stone
  float near=-1e5,far=1e5;vec3 n=vec3(0.);
  for(int i=0;i<${MAX};i++){if(i>=count)break;vec4 q=planes[i];float s=dot(q.xyz,d),k=(q.w-dot(q.xyz,o))/s;
    if(s<0.){if(k>near){near=k;n=q.xyz;}}else far=min(far,k);}
  if(near>=far){gl_FragColor=vec4(0.);return;}
  float f=mirror(-dot(n,d));
  vec3 color=room(turn*reflect(d,n))*f*.5,light=vec3(1.-f);
  vec3 at=o+d*near;d=refract(d,n,1./1.77);
  for(int b=0;b<7;b++){
    vec3 m;float t=leave(at,d,m);
    light*=exp(-absorb*t);at+=d*t;
    vec3 out1=refract(d,-m,1.755);
    if(dot(out1,out1)>0.){
      float g=mirror(dot(out1,m));
      /* red and blue bend a little differently: the small rainbow sparks */
      vec3 r=refract(d,-m,1.72),bl=refract(d,-m,1.79);
      vec3 c=room(turn*out1);
      if(dot(r,r)>0.)c.r=room(turn*r).r;
      if(dot(bl,bl)>0.)c.b=room(turn*bl).b;
      color+=light*(1.-g)*c;light*=g;
    }
    d=reflect(d,-m);at-=m*1e-4;
  }
  color+=light*vec3(.2);
  color*=1.35;color=color*(1.+color*.12)/(1.+color*.55);
  gl_FragColor=vec4(pow(color,vec3(.4545)),1.);
}`;

/* ---------- the cuts ---------- */
const plane = (x, y, z, d) => { const l = Math.hypot(x, y, z); return [x / l, y / l, z / l, d / l]; };
const around = (n, start = 0) => Array.from({ length: n }, (_, i) => (i + start) / n * 2 * Math.PI);

/* a brilliant cut (table, 8 star, 8 main and 16 upper faces, and 24 below) for any outline.
   edge(a): how far the outline reaches in the direction a */
function brilliant(edge) {
  const top = .3, deep = .84, list = [plane(0, 0, 1, top)];
  const add = (angles, drop, fromEdge) => angles.forEach(a => {
    const h = edge(a), run = h * drop;
    list.push(plane(top * Math.cos(a), top * Math.sin(a), run, fromEdge ? top * h : top * h * .62 + run * top));
  });
  add(around(8), .44, true);
  add(around(16, .5), .37, true);
  around(8, .5).forEach(a => { const h = edge(a) * .63; list.push(plane(.4 * Math.cos(a), .4 * Math.sin(a), 1, .4 * h + top)); });
  const below = (angles, depth) => angles.forEach(a => { const h = edge(a); list.push(plane(depth * Math.cos(a), depth * Math.sin(a), -h, depth * h)); });
  below(around(8), deep);
  below(around(16, .5), deep * 1.07);
  return list;
}
/* an emerald cut: long flat steps around a cut-corner rectangle */
function steps(w, h, corner) {
  const list = [plane(0, 0, 1, .3)];
  around(8).forEach((a, i) => {
    const reach = i % 4 === 0 ? w : i % 2 === 0 ? h : corner;
    /* [distance in from the edge, height] of the points each step passes through, and its slope */
    [[0, .02, 1.35], [.09, .14, .85], [.2, .235, .45]].forEach(([inn, z, slope]) => list.push(plane(slope * Math.cos(a), slope * Math.sin(a), 1, slope * (reach - inn) + z)));
    [[0, -.02, 1.6], [.14, -.24, 1.12], [.36, -.49, .78]].forEach(([inn, z, slope]) => list.push(plane(slope * Math.cos(a), slope * Math.sin(a), -1, slope * (reach - inn) - z)));
  });
  return list;
}
export const CUTS = {
  round: brilliant(() => 1),
  oval: brilliant(a => Math.hypot(.86 * Math.cos(a), 1.12 * Math.sin(a))),
  pear: brilliant(a => Math.max(.8 - .3 * Math.sin(a), 1.2 * Math.sin(a))),
  cushion: brilliant(a => .98 * (Math.abs(Math.cos(a)) ** 1.5 + Math.abs(Math.sin(a)) ** 1.5) ** (1 / 1.5)),
  emerald: steps(.82, 1.06, 1.12)
};

/* ---------- drawing ---------- */
const spin = (tilt, angle, lean) => {
  const [a, b, c, s] = [Math.cos(tilt), Math.sin(tilt), Math.cos(angle), Math.sin(angle)];
  /* turns on its own axis, then the top leans towards the visitor */
  const m = [c, -s, 0, s * a, c * a, b, -s * b, -c * b, a];
  const [k, l] = [Math.cos(lean), Math.sin(lean)];
  const r = [k * m[0] + l * m[6], k * m[1] + l * m[7], k * m[2] + l * m[8], m[3], m[4], m[5], -l * m[0] + k * m[6], -l * m[1] + k * m[7], -l * m[2] + k * m[8]];
  return [r[0], r[3], r[6], r[1], r[4], r[7], r[2], r[5], r[8]];  // WebGL wants columns
};

/* gives draw(stone, size, angle, lean) -> the canvas holding the picture, or null where the browser cannot do this
   or would have to do it without a graphics chip (far too slow) */
export function gemPainter() {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, failIfMajorPerformanceCaveat: true, powerPreference: "low-power" });
  if (!gl || gl.getParameter(gl.MAX_FRAGMENT_UNIFORM_VECTORS) < MAX + 8) return null;
  const program = gl.createProgram();
  [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]].forEach(([type, text]) => {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, text);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  });
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
  const at = name => gl.getUniformLocation(program, name);
  const [planes, count, turn, absorb, zoom] = ["planes", "count", "turn", "absorb", "zoom"].map(at);

  const paint = ({ cut, color, tilt = .3 }, left, size, angle, lean) => {
    gl.viewport(left, 0, size, size);
    gl.uniform4fv(planes, CUTS[cut].flat());
    gl.uniform1i(count, CUTS[cut].length);
    gl.uniformMatrix3fv(turn, false, spin(-tilt, angle, lean));
    gl.uniform3fv(absorb, color);
    gl.uniform1f(zoom, 1.24);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  return {
    draw(stone, size, angle, lean = 0) {
      if (canvas.width !== size || canvas.height !== size) canvas.width = canvas.height = size;
      paint(stone, 0, size, angle, lean);
      return canvas;
    },
    /* several stones in one go, side by side in cells of the same width: much lighter than one picture per stone.
       Each [stone, size, angle] stands at the lower left of its cell */
    row(list, cell) {
      if (canvas.width !== cell * list.length || canvas.height !== cell) { canvas.width = cell * list.length; canvas.height = cell; }
      list.forEach((item, i) => item && paint(item[0], i * cell, item[1], item[2], 0));
      return canvas;
    },
    get lost() { return gl.isContextLost(); },
    end() { gl.getExtension("WEBGL_lose_context")?.loseContext(); }
  };
}
