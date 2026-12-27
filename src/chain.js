/* Draws the silver chain of "A closer look": one long chain across the screen, with every
   product photo hanging from it. useDrift (drift.js) moves it; photos and links move as one. */
const DROP = 40;     // from the chain down to the top of a photo, same as .plate in index.css
const SAG = 15;      // how low the chain hangs between two photos
const LINKS = 18;    // chain links between two photos (even, so flat and edge-on links alternate)
const ROOM = 24;     // empty space above the chain inside the canvas

function sprite(width, height, paint) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const pen = canvas.getContext("2d");
  const silver = pen.createLinearGradient(0, 0, 0, height);
  [[0, "#ffffff"], [0.28, "#d5dae2"], [0.52, "#7b8597"], [0.7, "#4b566b"], [0.86, "#c3c9d3"], [1, "#8d97a8"]]
    .forEach(([at, colour]) => silver.addColorStop(at, colour));
  pen.strokeStyle = pen.fillStyle = silver;
  paint(pen);
  return canvas;
}

export function chainScene(stage, cards) {
  const canvas = stage.querySelector("canvas");
  const pen = canvas.getContext("2d");
  /* links lie flat and on edge in turn, as in a real chain */
  const flat = sprite(96, 60, pen => {
    pen.lineWidth = 13;
    pen.beginPath();
    pen.roundRect(8, 8, 80, 44, 22);
    pen.stroke();
  });
  const edge = sprite(96, 22, pen => {
    pen.beginPath();
    pen.roundRect(2, 2, 92, 18, 9);
    pen.fill();
  });
  const face = cards.map(() => 0);
  const height = ROOM + SAG + 24;
  let width, pitch, density, clock = 0, sway = 0, swing = 0, swinging = 0, lastSpeed = 0, drawn = "";

  const measure = step => {
    width = stage.clientWidth;
    pitch = step / LINKS;
    density = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = width * density;
    canvas.height = height * density;
    canvas.style.top = `${-DROP - ROOM}px`;
    canvas.style.height = `${height}px`;
    drawn = "";
  };

  const draw = ({ offset, place, speed, dt, over, still }) => {
    /* each photo turns a little from side to side, and all swing when the chain starts or stops */
    sway += ((still ? 0 : 1) - sway) * Math.min(1, dt * 2);
    clock += dt * sway;
    if (dt) {
      const push = Math.max(-2500, Math.min(2500, (speed - lastSpeed) / dt));
      swinging += (-swing * 60 - swinging * 5 - push * 0.045) * dt;
      swing = Math.max(-9, Math.min(9, swing + swinging * dt));
      lastSpeed = speed;
    }
    cards.forEach((_, i) => { face[i] += ((i === over ? 1 : 0) - face[i]) * Math.min(1, dt * 4); });
    const now = [offset.toFixed(2), clock.toFixed(3), swing.toFixed(2), ...face.map(f => f.toFixed(2))].join();
    if (now === drawn) return;
    drawn = now;

    cards.forEach((card, i) => {
      const x = place(i);
      card.style.transform = `translate3d(${x}px,0,0)`;
      if (Math.abs(x) > width) return;
      const turn = (x / width * 34 + Math.sin(clock * 0.8 + i * 1.9) * 9) * (1 - face[i]);
      const [plate, shadow] = card.children;
      plate.style.transform = `rotateZ(${swing}deg) rotateY(${turn}deg)`;
      shadow.style.transform = `rotateY(${turn}deg)`;
    });

    const point = n => {
      const along = n / LINKS - Math.floor(n / LINKS);
      return { x: width / 2 + offset + n * pitch, y: ROOM + SAG * 4 * along * (1 - along) };
    };
    pen.setTransform(1, 0, 0, 1, 0, 0);
    pen.clearRect(0, 0, canvas.width, canvas.height);
    const first = Math.floor((-width / 2 - offset) / pitch) - 1;
    const last = Math.ceil((width / 2 - offset) / pitch) + 1;
    /* flat links first, then the edge-on links that join them */
    [flat, edge].forEach((link, kind) => {
      for (let n = first; n <= last; n++) {
        if (Math.abs(n % 2) !== kind) continue;
        const from = point(n - 0.5), to = point(n + 0.5);
        const angle = Math.atan2(to.y - from.y, to.x - from.x);
        const c = Math.cos(angle) * density, s = Math.sin(angle) * density;
        const long = pitch * (kind ? 1.35 : 1.6), thick = kind ? 5.5 : 14;
        pen.setTransform(c, s, -s, c, (from.x + to.x) / 2 * density, (from.y + to.y) / 2 * density);
        pen.drawImage(link, -long / 2, -thick / 2, long, thick);
      }
    });
  };

  return { measure, draw };
}
