/* The drawings of the custom design section, made of lines so that they can draw themselves.
   Each sketch: lines (the piece), fine (its small lines), guide (the helping lines of a designer),
   notes (what the customer can choose) and glints (where the light catches). Size of the paper: 560 x 330. */
const { PI, cos, sin, pow } = Math;
const f = n => n.toFixed(1);
const path = (points, closed = true) => "M" + points.map(([x, y]) => `${f(x)} ${f(y)}`).join("L") + (closed ? "Z" : "");
const oval = (x, y, rx, ry = rx) => `M${f(x - rx)} ${f(y)}a${f(rx)} ${f(ry)} 0 1 1 ${f(rx * 2)} 0a${f(rx)} ${f(ry)} 0 1 1 ${f(-rx * 2)} 0Z`;
const around = (count, shape, turn = 0) => Array.from({ length: count }, (_, i) => shape((i + turn) / count * 2 * PI));

/* a cut stone from above: outline, table and the edges between them */
const stone = (x, y, shape, sides) => {
  const at = size => (a => { const [px, py] = shape(a); return [x + px * size, y + py * size]; });
  const outer = around(sides, at(1)), middle = around(sides, at(.78), .5), table = around(sides, at(.52));
  return {
    line: path(around(72, at(1))),
    fine: [path(table), ...outer.map((p, i) => path([table[i], middle[i], p, middle[(i + sides - 1) % sides], table[i]], false)), ...middle.map((p, i) => path([p, table[(i + 1) % sides]], false))]
  };
};
const round = r => a => [r * sin(a), -r * cos(a)];
const pear = (r, h) => a => [r * 1.18 * sin(a) * pow(Math.abs(sin(a / 2)), 1.1), -h * cos(a)];

const ring = () => {
  const x = 280, y = 206;
  const crown = [[-46, 74], [-29, 58], [29, 58], [46, 74]].map(([a, b]) => [x + a, b - 22]);
  const tip = [x, 100];
  return {
    lines: [
      oval(x, y, 104), oval(x, y, 91),
      path([...crown, tip]),
      `M${x - 40} 112C${x - 44} 92 ${x - 49} 72 ${x - 45} 46`, `M${x + 40} 112C${x + 44} 92 ${x + 49} 72 ${x + 45} 46`,
      `M${x - 14} 104L${x - 21} 78`, `M${x + 14} 104L${x + 21} 78`
    ],
    fine: [
      path([crown[0], crown[3]], false),
      path([crown[0], [x - 15, 36], [x - 17, 52], tip, [x + 17, 52], [x + 15, 36], crown[3]], false),
      path([[x - 29, 36], [x - 17, 52], [x, 36], [x + 17, 52], [x + 29, 36]], false),
      ...[-1, 1].flatMap(side => [24, 34, 44, 54].map(deg => oval(x + side * 97.5 * sin(deg * PI / 180), y - 97.5 * cos(deg * PI / 180), 5.4)))
    ],
    guide: [`M${x} 12V322`, `M150 ${y}H410`, oval(x, y, 122)],
    notes: [
      { d: `M${x + 52} 46H424`, x: 432, y: 53, text: "your stone" },
      { d: `M${x - 89} ${y + 34}H${x + 89}M${x - 81} ${y + 29}l-8 5l8 5M${x + 81} ${y + 29}l8 5l-8 5`, x, y: y + 24, text: "your size", mid: true }
    ],
    glints: [[x + 24, 40, 12], [x - 66, 134, 8]]
  };
};

const necklace = () => {
  const x = 280, y = 226, at = pear(34, 48), gem = stone(x, y, at, 10);
  const chain = side => Array.from({ length: 23 }, (_, i) => {
    const t = i / 22, px = 186 * pow(t, .8), py = 158 - 148 * pow(t, 1.75), next = i < 22 ? (i + 1) / 22 : t - .01;
    const turn = Math.atan2((158 - 148 * pow(next, 1.75)) - py, 186 * pow(next, .8) - px) * 180 / PI;
    return { x: x + side * (px + 5), y: py, turn: turn * side, thin: i % 2 === 1 };
  });
  return {
    lines: [gem.line, `M${x - 7} 172C${x - 9} 160 ${x - 6} 151 ${x} 151S${x + 9} 160 ${x + 7} 172Z`],
    fine: [...gem.fine, ...around(22, a => { const [px, py] = pear(44, 60)(a); return oval(x + px, y + py, 5.6); }, .5).slice(1, -1)],
    links: [...chain(-1), ...chain(1)],
    guide: [`M${x} 120V322`, `M190 ${y}H370`, path(around(72, a => { const [px, py] = pear(58, 76)(a); return [x + px, y + py]; }))],
    notes: [
      { d: `M${x + 56} 240H424`, x: 432, y: 247, text: "your stone" },
      { d: "M136 88H112", x: 104, y: 95, text: "your length", end: true }
    ],
    glints: [[x + 14, 206, 13], [x - 38, 262, 8]]
  };
};

const earrings = () => {
  const one = x => {
    const stud = stone(x, 74, round(24), 8), drop = stone(x, 214, pear(35, 50), 10);
    return {
      lines: [stud.line, oval(x, 74, 31), oval(x, 113, 5, 8), oval(x, 128, 5, 8), drop.line, path(around(72, a => { const [px, py] = pear(45, 63)(a); return [x + px, 212 + py]; })), oval(x, 142, 5, 7)],
      fine: [...stud.fine, ...drop.fine, oval(x, 288, 6), oval(x - 17, 284, 4.5), oval(x + 17, 284, 4.5)]
    };
  };
  const a = one(208), b = one(352);
  return {
    lines: a.lines.flatMap((d, i) => [d, b.lines[i]]), fine: a.fine.flatMap((d, i) => [d, b.fine[i]]),
    guide: ["M208 18V318", "M352 18V318", "M150 74H410", "M150 214H410"],
    notes: [
      { d: "M390 62H424", x: 432, y: 69, text: "your stone" },
      { d: "M136 44V294M131 52l5 -8l5 8M131 286l5 8l5 -8", x: 122, y: 176, text: "your length", end: true }
    ],
    glints: [[218, 64, 10], [366, 196, 12]]
  };
};

const bracelet = () => {
  const x = 280, y = 166, rx = 158, ry = 96;
  /* link after link along the oval, smaller towards the back, from the front stones up to the middle of the back */
  const links = [];
  let thin = false;
  for (let a = .6; a < PI;) {
    const size = 1.05 + .4 * cos(a), turn = Math.atan2(-ry * sin(a), rx * cos(a)) * 180 / PI;
    links.push({ x: x + rx * sin(a), y: y + ry * cos(a), turn, size, thin }, { x: x - rx * sin(a), y: y + ry * cos(a), turn: -turn, size, thin });
    thin = !thin;
    a += 12.4 * size / Math.hypot(rx * cos(a), ry * sin(a));
  }
  const middle = stone(x, y + ry, round(32), 8);
  const sides = [-1, 1].map(side => stone(x + side * 60, y + ry - 8, round(19), 8));
  return {
    lines: [middle.line, oval(x, y + ry, 39), ...sides.flatMap((s, i) => [s.line, oval(x + (i ? 60 : -60), y + ry - 8, 24)])],
    fine: [...middle.fine, ...sides.flatMap(s => s.fine)],
    links,
    guide: [oval(x, y, rx + 24, ry + 22), oval(x, y, rx - 24, ry - 20), `M${x} 30V322`],
    notes: [
      { d: `M${x + 42} ${y + ry + 16}H424`, x: 432, y: y + ry + 23, text: "your stone" },
      { d: `M${x - 126} ${y - 2}H${x + 126}M${x - 118} ${y - 7}l-8 5l8 5M${x + 118} ${y - 7}l8 5l-8 5`, x, y: y - 12, text: "your size", mid: true }
    ],
    glints: [[x + 14, y + ry - 12, 13], [x - 66, y + ry - 16, 8]]
  };
};

export const SKETCHES = [
  { name: "Ring", message: "a ring", ...ring() },
  { name: "Necklace", message: "a necklace", ...necklace() },
  { name: "Earrings", message: "earrings", ...earrings() },
  { name: "Bracelet", message: "a bracelet", ...bracelet() }
];
