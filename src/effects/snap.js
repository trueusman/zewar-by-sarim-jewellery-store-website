import { gemPainter } from "./gems.js";

/* Draws "The Snap Edit" (SnapEdit.jsx): five stones come down turning, dust circles up and builds the glove,
   the stones fly into their places and the hand closes to snap. Everything follows one number, the scroll (0 to 1),
   so it also runs backwards. The pictures of the glove and the stones are our own; tools/glove makes them. */
export const NAMES = ["blue", "red", "green", "purple", "yellow"];
/* the same cuts and colours as in the glove's pictures */
const STONES = [
  { cut: "oval", color: [1.9, .95, .1] }, { cut: "pear", color: [.08, 2.3, 1.9] }, { cut: "emerald", color: [1.9, .22, .95] },
  { cut: "round", color: [.6, 1.7, .14] }, { cut: "cushion", color: [.02, .3, 2] }
].map(stone => ({ ...stone, tilt: .1 }));
const LIGHT = ["70,150,255", "255,60,80", "60,230,130", "180,90,255", "255,205,60"];
/* where the stones sit on the open glove, and how big: parts of the picture's width and height (glove.c prints them) */
const SEAT = [[.3266, .3359, .0462], [.4469, .3062, .0465], [.5709, .3210, .0464], [.6822, .3688, .0459], [.5, .5241, .0633]];
const HANDS = 40, KEYS = 3, TURNS = 24, CELL = 240, ROOM = 1.24, SHAPE = 704 / 992;
export const SEATED = [0, 1, 2, 3, 4].map(n => .555 + n * .036);  // the scroll at which each stone sits
export const SNAP = .8;  // the scroll at which the fingers snap

const part = (p, from, to) => Math.min(1, Math.max(0, (p - from) / (to - from)));
const soft = t => t * t * (3 - 2 * t);
const mix = (a, b, t) => a + (b - a) * t;

/* opened and unpacked beforehand, so the first time a picture is drawn does not hold up the scroll */
const load = async src => {
  try {
    if (window.createImageBitmap) return await createImageBitmap(await (await fetch(src)).blob());
    const img = new Image();
    img.src = src;
    await img.decode();
    return img;
  } catch { return null; }
};

/* small: the small pictures      few: slow internet, so only every third picture of the closing hand */
export function snapScene(canvas, small, few) {
  const pen = canvas.getContext("2d");
  const folder = `/images/snap/${small ? "s/" : ""}`;
  const hands = [], stones = [];
  let empty = null, dust = [], W = 0, H = 0, sharp = 1, top = 0, over = false;
  /* the stones are drawn live, so they turn smoothly. Where a phone cannot, or finds it heavy, ready pictures take over */
  let painter = gemPainter(), before = 0, heavy = 0, detail = small ? .75 : 1;

  /* in the order the visitor needs them: the empty glove, then the closing hand (ready), then its pictures in between */
  const first = load(`${folder}empty.webp`).then(img => { empty = img; if (img) dust = grains(img, small ? 900 : 2400); });
  const ready = first.then(() => Promise.all(hand(i => i % KEYS === 0)));
  const rest = () => { if (!few && !over) return Promise.all(hand(i => i % KEYS)); };
  /* the ready pictures of the stones are only fetched where they are needed */
  let fetched;
  const flat = () => fetched ??= Promise.all(NAMES.map((name, i) => load(`/images/snap/${name}.webp`).then(img => { stones[i] = img; })));
  if (!painter) flat();
  function hand(wanted) {
    return Array.from({ length: HANDS }, (_, i) => i).filter(wanted).map(i => load(`${folder}hand${i}.webp`).then(img => { hands[i] = img; }));
  }

  /* every grain of dust ends on one point of the glove and has the colour of that point */
  function grains(img, count) {
    const w = 88, h = Math.round(w / SHAPE), small = document.createElement("canvas");
    small.width = w; small.height = h;
    const ink = small.getContext("2d", { willReadFrequently: true });
    ink.drawImage(img, 0, 0, w, h);
    const { data } = ink.getImageData(0, 0, w, h), list = [];
    for (let tries = 0; list.length < count && tries < count * 20; tries++) {
      const x = Math.floor(Math.random() * w), y = Math.floor(Math.random() * h), at = (y * w + x) * 4;
      if (data[at + 3] < 200) continue;
      const [r, g, b] = [0, 1, 2].map(k => Math.min(255, Math.round((data[at + k] * 1.25 + 40) / 20) * 20));
      list.push({ x: x / w, y: y / h, color: `rgb(${r},${g},${b})`, angle: Math.random() * 6.28, wide: .55 + Math.random() * .75, size: .9 + Math.random() ** 2 * 2.3, late: Math.random() * .07 });
    }
    return list.sort((a, b) => a.color < b.color ? -1 : 1);  // the same colours together: quicker to paint
  }

  function measure(headerHeight) {
    sharp = Math.min(devicePixelRatio, small ? 2 : 1.5);
    W = canvas.clientWidth; H = canvas.clientHeight; top = headerHeight;
    canvas.width = Math.round(W * sharp); canvas.height = Math.round(H * sharp);
  }

  const glove = () => {
    const room = H - top, h = Math.min(room * .84, W * 1.3), w = h * SHAPE;
    return { x: (W - w) / 2, y: top + room * .53 - h / 2, w, h };
  };

  /* all the stones that are in the air: [number, x, y, radius, turn] */
  function drawStones(list) {
    if (!list.length) return;
    if (!painter) return list.forEach(item => stone(...item));
    const cell = Math.min(320, Math.ceil(Math.max(bigStone(), glove().w * SEAT[4][2]) * ROOM * 2 * sharp * detail));
    const sizes = list.map(([, , , r]) => Math.min(cell, Math.max(32, Math.ceil(r * ROOM * 2 * sharp * detail)))), row = [];
    for (let i = 0; i < 5; i++) row[i] = null;
    list.forEach(([i, , , , turn], k) => { row[i] = [STONES[i], sizes[k], turn * 2 * Math.PI]; });
    const picture = painter.row(row, cell);
    list.forEach(([i, x, y, r], k) => {
      const half = r * ROOM, size = sizes[k];
      pen.drawImage(picture, i * cell, cell - size, size, size, x - half, y - half, half * 2, half * 2);
    });
  }
  const stoneGap = () => Math.min(W / 5.5, 200);
  const bigStone = () => Math.min(stoneGap() * .47, (H - top) * .13, 74);

  /* the ready pictures, for a phone that cannot draw them live */
  function stone(i, x, y, r, turn) {
    const half = r * ROOM;
    if (!stones[i]) return;
    /* two neighbouring pictures melt into each other */
    const at = turn * TURNS, first = Math.floor(at) % TURNS;
    [[first, 1], [(first + 1) % TURNS, at % 1]].forEach(([cell, alpha]) => {
      pen.globalAlpha = alpha;
      pen.drawImage(stones[i], cell * CELL, 0, CELL, CELL, x - half, y - half, half * 2, half * 2);
    });
    pen.globalAlpha = 1;
  }

  /* the closing hand at any moment: the picture before it, with the next one melting in */
  function fist(at, g, alpha) {
    let low = Math.floor(at), high = low + 1;
    while (low > 0 && !hands[low]) low--;
    while (high < HANDS && !hands[high]) high++;
    pen.globalAlpha = alpha;
    pen.drawImage(hands[low], g.x, g.y, g.w, g.h);
    const melt = (at - low) / (high - low);
    if (high >= HANDS || melt < .02) return;
    pen.globalAlpha = alpha * melt;
    pen.drawImage(hands[high], g.x, g.y, g.w, g.h);
  }

  function light(x, y, r, color, strength) {
    if (strength <= .01) return;
    const ray = pen.createRadialGradient(x, y, 0, x, y, r);
    ray.addColorStop(0, `rgba(${color},${strength})`);
    ray.addColorStop(1, `rgba(${color},0)`);
    pen.fillStyle = ray;
    pen.fillRect(x - r, y - r, r * 2, r * 2);
  }

  /* p: scroll 0 to 1      time: seconds      since: seconds after the snap, or -1 */
  function draw(p, time, since) {
    const passed = time - before;
    before = time;
    if (painter && passed < 1) {
      /* too slow for this phone: first coarser stones, then the ready pictures */
      heavy = passed > .04 ? heavy + 1 : Math.max(0, heavy - .5);
      if (heavy > 8 && detail > .5) { detail = .5; heavy = 0; }
      if (heavy > 8 || painter.lost) flat().then(() => { painter?.end(); painter = null; });
    }
    pen.setTransform(sharp, 0, 0, sharp, 0, 0);
    pen.clearRect(0, 0, W, H);
    const g = glove(), room = H - top;
    const built = part(p, .24, .5);                       // how much of the glove stands, from the cuff up
    const close = part(p, .69, SNAP - .01);
    const after = since < 0 ? 0 : soft(part(since, .25, 1.1));
    const jolt = since < 0 ? 0 : Math.sin(Math.min(1, since / .28) * Math.PI) * .035;
    const base = { x: W / 2, y: g.y + g.h * .9 };        // the dust and the stones circle here

    /* the glove */
    if (built > 0 && empty && after < 1) {
      pen.save();
      pen.globalAlpha = 1 - after;
      pen.translate(W / 2, base.y); pen.scale(1 + jolt - after * .05, 1 + jolt - after * .05); pen.translate(-W / 2, -base.y);
      if (close > 0 && hands[0]) {
        /* the fingers spring back a little at the snap */
        fist(soft(close) * (HANDS - 1) - (since < 0 ? 0 : Math.sin(Math.min(1, since / .16) * Math.PI) * 6), g, 1 - after);
      } else {
        const edge = mix(1.04, -.08, built), from = Math.max(0, edge), rows = 26, step = .1 / rows;
        /* the upper edge is soft: thin strips, each a little more solid */
        for (let i = 0; i < rows; i++) {
          const y = edge + i * step;
          if (y < 0 || y >= 1) continue;
          pen.globalAlpha = (i + .5) / rows;
          strip(empty, y, Math.min(step, 1 - y), g);
        }
        pen.globalAlpha = 1;
        const solid = Math.max(from, edge + .1);
        if (solid < 1) strip(empty, solid, 1 - solid, g);
      }
      pen.restore();
    }

    /* the dust */
    let shade = "";
    if (p > .09 && p < .56) for (const d of dust) {
      const lands = .24 + (1 - d.y) * .235 + d.late, t = part(p, lands - .15, lands);
      if (t <= 0 || t >= 1) continue;
      const e = soft(t), a = d.angle + time * 1.1 + t * 5, r = g.w * d.wide * (1 - e * .75);
      const x = mix(W / 2 + Math.cos(a) * r, g.x + d.x * g.w, e * e), y = mix(base.y + Math.sin(a) * r * .24 + g.h * .05 * (1 - t), g.y + d.y * g.h, e);
      pen.globalAlpha = Math.min(1, t * 6, (1 - t) * 8) * (Math.sin(a) < -.3 && t < .5 ? .45 : 1);
      if (d.color !== shade) pen.fillStyle = shade = d.color;
      pen.fillRect(x, y, d.size, d.size);
    }
    pen.globalAlpha = 1;

    /* the stones */
    const gap = stoneGap(), big = bigStone(), air = [], seats = [];
    NAMES.forEach((_, i) => {
      const fall = soft(part(p, .07 + i * .012, .25 + i * .012)), n = i, start = .5 + n * .036, up = part(p, start, start + .055), fly = soft(up);
      if (close > 0) return;                              // now they are part of the glove's picture
      const line = { x: W / 2 + (i - 2) * gap, y: top + room * .56 + Math.sin(time * 1.3 + i) * 7 - (2 - Math.abs(i - 2)) * room * .025 };
      const a = i / 5 * 6.28 + time * .8 + p * 9, wide = Math.min(g.w * .78, W * .4);
      const ring = { x: base.x + Math.cos(a) * wide, y: base.y + Math.sin(a) * wide * .13, r: big * (.55 + Math.sin(a) * .1) };
      const [sx, sy, sr] = SEAT[i], seat = { x: g.x + sx * g.w, y: g.y + sy * g.h, r: sr * g.w };
      let x = mix(line.x, ring.x, fall), y = mix(line.y, ring.y, fall) - Math.sin(fall * Math.PI) * room * .05, r = mix(big, ring.r, fall);
      x = mix(x, seat.x, fly) + Math.sin(up * Math.PI) * (sx - .5) * g.w * .9; y = mix(y, seat.y, fly); r = mix(r, seat.r, fly);
      if (y - r > H) return;
      /* each turn ends with the front to the visitor when it sits */
      const round = (time * .13 + p * 5 + i * .17) % 1, front = round - Math.sin(round * 6.283) * .125;  // slow at the front, quick past the back
      const turn = up >= 1 ? 0 : (front * (1 - fly) + fly) % 1;
      /* no glow in the air: only a short flash as it clicks into its seat */
      light(x, y, r * 1.7, LIGHT[i], Math.max(0, 1 - Math.abs(p - start - .055) / .016) * .6);
      const seated = part(p, start + .055, start + .063);
      if (seated < 1) air.push([i, x, y, r, turn]);
      if (seated > 0 && hands[0]) seats.push([seat, seated]);
    });
    drawStones(air);
    for (const [seat, seated] of seats) {
      pen.save();
      pen.globalAlpha = seated;
      pen.beginPath(); pen.arc(seat.x, seat.y, seat.r * 1.36, 0, 6.3); pen.clip();
      pen.drawImage(hands[0], g.x, g.y, g.w, g.h);
      pen.restore();
    }

    /* the snap: a flash, a ring that runs outwards and sparks in the five colours */
    if (since >= 0 && since < 1.6) {
      const x = g.x + g.w * .42, y = g.y + g.h * .3, reach = Math.hypot(W, H);
      light(x, y, reach * .8, "226,234,250", .85 * Math.max(0, 1 - since / .5));
      const run = 1 - (1 - Math.min(1, since / 1.1)) ** 3;
      pen.strokeStyle = `rgba(205,216,238,${.55 * (1 - run)})`;
      pen.lineWidth = 1 + 9 * (1 - run);
      pen.beginPath(); pen.arc(x, y, run * reach * .6, 0, 6.3); pen.stroke();
      for (let i = 0; i < 70; i++) {
        const a = i * 2.4, far = run * (120 + (i * 53 % 100) / 100 * reach * .45);
        pen.fillStyle = `rgba(${LIGHT[i % 5]},${1 - since / 1.6})`;
        pen.beginPath(); pen.arc(x + Math.cos(a) * far, y + Math.sin(a) * far + since * since * 40, 1.2 + i % 3, 0, 6.3); pen.fill();
      }
    }
  }
  const strip = (img, y, h, g) => pen.drawImage(img, 0, y * img.height, img.width, h * img.height, g.x, g.y + y * g.h, g.w, h * g.h + .4);

  return { ready, rest, measure, draw, end: () => { over = true; painter?.end(); [empty, ...hands, ...stones].forEach(img => img?.close?.()); } };
}
