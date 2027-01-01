import { useEffect, useRef } from "react";
import { useLight } from "../effects/light.js";
import { calm } from "../effects/motion.js";

/* Four real-looking stones that turn in "The Colour edit" (gems.js draws them). Each opens the pieces in its colour.
   color: how much red, green and blue light the stone swallows. The pictures in public/images/stones show
   until the 3D is ready, and stay where a browser cannot draw it or the visitor asked for less movement. */
const STONES = [
  { name: "Blue", cut: "oval", color: [1.9, .95, .1] },
  { name: "Green", cut: "emerald", color: [1.9, .22, .95] },
  { name: "Pink", cut: "pear", color: [.06, 1.2, .5] },
  { name: "Purple", cut: "round", color: [.6, 1.7, .14] }
];
const TURN = 11;  // seconds for one full turn

/* the light of the mouse on a stone: the edges near the pointer flare up in their own colour ("color-dodge"),
   and right after it arrives one narrow band of light runs across. The last step keeps it all inside the stone.
   lit: 0 to 1    band: 0 to 1 */
const grey = amount => { const n = Math.round(255 * amount); return `rgb(${n},${n},${n})`; };
const shine = (pen, size, picture, { lit, band, x, y }) => {
  pen.globalCompositeOperation = "color-dodge";
  const glow = pen.createRadialGradient(x * size, y * size, 0, x * size, y * size, size * .62);
  glow.addColorStop(0, grey(.44 * lit));
  glow.addColorStop(.45, grey(.27 * lit));
  glow.addColorStop(1, grey(.1 * lit));
  pen.fillStyle = glow;
  pen.fillRect(0, 0, size, size);
  if (band < 1) {
    const middle = size * (band * 1.8 - .4), half = size * .13;
    const sweep = pen.createLinearGradient(middle - half, 0, middle + half, half * .8);
    sweep.addColorStop(0, grey(0));
    sweep.addColorStop(.5, grey(.68));
    sweep.addColorStop(1, grey(0));
    pen.fillStyle = sweep;
    pen.fillRect(0, 0, size, size);
  }
  pen.globalCompositeOperation = "destination-in";
  pen.drawImage(picture, 0, 0, size, size);
  pen.globalCompositeOperation = "source-over";
};

/* rests a little while the front faces the visitor, and is quicker past the back */
const turnAt = t => { const a = t / TURN * 2 * Math.PI; return a - .55 * Math.sin(a); };

export default function Stones() {
  const box = useRef();
  const light = useLight();

  useEffect(() => {
    if (light || calm()) return;  // slow internet: the 3D is not fetched
    const holder = box.current;
    const canvases = [...holder.querySelectorAll("canvas")];
    const mouse = canvases.map(() => ({ on: false, lit: 0, band: 1, x: .5, y: .5 }));
    const stoneOf = target => canvases.findIndex(canvas => canvas.closest("a").contains(target));
    const over = e => {
      if (e.pointerType !== "mouse") return;
      const index = stoneOf(e.target);
      mouse.forEach((m, i) => {
        if (i !== index) { m.on = false; return; }
        const r = canvases[i].getBoundingClientRect();
        m.x = (e.clientX - r.left) / r.width;
        m.y = (e.clientY - r.top) / r.height;
        if (!m.on) { m.on = true; m.band = 0; }
      });
    };
    const out = () => mouse.forEach(m => { m.on = false; });
    holder.addEventListener("pointermove", over);
    holder.addEventListener("pointerleave", out);

    let painter, frame, last = 0, time = 0, gone = false, seen = false, loading = false;
    let sharp = 1.5, slow = 0, heavy = false;  // sharp: how much finer than the screen a stone is drawn

    const stop = () => { cancelAnimationFrame(frame); frame = 0; };
    const tick = now => {
      frame = requestAnimationFrame(tick);
      const passed = now - last;
      if (passed < 30) return;                 // about 30 pictures a second is smooth enough and easy on phones
      /* too heavy for this phone: first smaller pictures, then the still ones */
      slow = passed > 70 && passed < 1000 ? slow + 1 : Math.max(0, slow - .5);
      if (slow > 8) {
        slow = 0;
        if (sharp < 1) { heavy = true; stop(); box.current.classList.remove("live"); return; }
        sharp -= .6;
      }
      time += Math.min(passed, 60) / 1000;
      last = now;
      canvases.forEach((canvas, i) => {
        const size = Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2));
        if (canvas.width !== size) canvas.width = canvas.height = size;
        const pen = canvas.getContext("2d");
        const picture = painter.draw(STONES[i], Math.min(Math.round(size * sharp), 360), 0, turnAt(time - i * .9));
        pen.clearRect(0, 0, size, size);
        pen.drawImage(picture, 0, 0, size, size);
        const m = mouse[i], dt = Math.min(passed, 60) / 1000;
        m.lit += ((m.on ? 1 : 0) - m.lit) * Math.min(1, dt * 8);
        m.band = Math.min(1, m.band + dt / .8);
        if (m.lit > .01 || m.band < 1) shine(pen, size, picture, m);
      });
      if (painter.lost) { stop(); heavy = true; box.current.classList.remove("live"); }
      else box.current.classList.add("live");
    };
    const watch = new IntersectionObserver(async ([entry]) => {
      seen = entry.isIntersecting;
      if (!seen) return stop();
      if (!painter && !loading) {
        loading = true;
        const { gemPainter } = await import("../effects/gems.js").catch(() => ({}));
        painter = gone ? null : gemPainter?.();
      }
      if (painter && seen && !gone && !heavy && !frame) frame = requestAnimationFrame(tick);
    }, { rootMargin: "120px" });
    watch.observe(box.current);
    return () => { gone = true; stop(); holder.removeEventListener("pointermove", over); holder.removeEventListener("pointerleave", out); watch.disconnect(); painter?.end(); holder.classList.remove("live"); };
  }, [light]);

  return (
    <nav className="stones" aria-label="Pieces by stone colour" ref={box}>
      {STONES.map(({ name }) => (
        <a key={name} href={`/search/${encodeURIComponent(`ladies ${name.toLowerCase()} stone`)}`} aria-label={`${name} stones`}>
          <span className="stone"><img src={`/images/stones/${name.toLowerCase()}.webp`} alt="" loading="lazy" width="320" height="320" /><canvas aria-hidden="true" /><i className="sparks" aria-hidden="true"><b /><b /><b /><b /></i></span>
          {name}
        </a>
      ))}
    </nav>
  );
}
