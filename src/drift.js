import { useEffect, useRef, useState } from "react";
import { useLight } from "./light.js";
import { calm } from "./motion.js";

/* Makes a row of photos or cards drift slowly in an endless loop that can be dragged or swiped.
   It stands still on slow internet, because every new photo has to be fetched; the visitor can still press Play.
   It rests while the mouse is on it, a photo has keyboard focus, or it is off screen.
   pace: pixels per second, above 0 moves right      gap: space between photos
   fromLeft: first photo starts at the left          scene: draws more than the row itself (chain.js)
   item: selector of one card in the row          hold: true keeps it still, for example while a card is open
   It gives back slide(1) or slide(-1), which moves the row one card right or left and then rests for a moment. */
export function useDrift({ pace, gap, fromLeft = false, scene, item = "a", hold = false }) {
  const stage = useRef();
  const light = useLight();
  const [choice, setChoice] = useState(null);  // what the visitor pressed: true is Pause, false is Play
  const paused = choice ?? (light || calm());
  const pausedRef = useRef(paused);
  const slideRef = useRef();
  pausedRef.current = paused || hold;

  useEffect(() => {
    const el = stage.current;
    const cards = [...el.querySelectorAll(item)];
    const picture = scene?.(el, cards);
    let started = false;
    let step, total, frame, last = 0, drawn = null;
    let offset = 0, speed = 0, goal = null, sliding = false, restUntil = 0, hover = false, drag = null, moved = false;
    let over = -1;

    const wrap = x => ((x + total / 2) % total + total) % total - total / 2;
    const place = i => wrap(i * step + offset);
    const draw = dt => {
      if (picture) return picture.draw({ offset, place, speed, dt, over, still: pausedRef.current });
      if (offset === drawn) return;
      drawn = offset;
      cards.forEach((card, i) => { card.style.transform = `translate3d(${place(i)}px,0,0)`; });
    };
    const measure = () => {
      step = cards[0].offsetWidth + gap;
      total = step * cards.length;
      if (!started && fromLeft) offset = (step - el.clientWidth) / 2;
      started = true;
      drawn = null;
      picture?.measure(step);
      draw(0);
    };
    const tick = now => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (goal !== null) {
        offset += (goal - offset) * Math.min(1, dt * 7);
        speed = 0;
        if (sliding && Math.abs(goal - offset) < 0.5) {
          offset = goal;
          goal = null;
          sliding = false;
          restUntil = now + 4000;
        }
      } else if (!drag) {
        const target = pausedRef.current || hover || now < restUntil ? 0 : pace;
        speed += (target - speed) * Math.min(1, dt * 2.5);
        if (Math.abs(speed) > 0.5) offset += speed * dt;
      }
      draw(dt);
      frame = requestAnimationFrame(tick);
    };

    const down = e => {
      if (e.button) return;
      moved = false;
      goal = null;
      sliding = false;
      drag = { id: e.pointerId, x: e.clientX, start: e.clientX, time: e.timeStamp };
    };
    const move = e => {
      if (e.pointerType === "mouse") {
        over = moved ? -1 : cards.indexOf(e.target.closest(item));
      }
      if (!drag || e.pointerId !== drag.id) return;
      if (!moved && Math.abs(e.clientX - drag.start) < 6) return;
      if (!moved) { moved = true; el.setPointerCapture(e.pointerId); }
      const dx = e.clientX - drag.x, dt = Math.max(1, e.timeStamp - drag.time) / 1000;
      offset += dx;
      speed = Math.max(-1800, Math.min(1800, speed * 0.6 + (dx / dt) * 0.4));
      drag.x = e.clientX;
      drag.time = e.timeStamp;
    };
    const up = e => {
      if (drag && e.timeStamp - drag.time > 80) speed = 0;  // held still before letting go
      drag = null;
    };
    const click = e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
    const enter = e => { if (e.pointerType === "mouse") hover = true; };
    const leave = () => { hover = false; over = -1; };
    const focus = e => {
      if (!e.target.matches(":focus-visible")) return;
      sliding = false;
      goal = offset - wrap(cards.indexOf(e.target.closest(item)) * step + offset);
    };
    const blur = () => { if (!sliding) goal = null; };
    slideRef.current = direction => {
      goal = (Math.round((sliding ? goal : offset) / step) + direction) * step;  // stops with a card in the middle
      sliding = true;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) offset = goal;
    };
    const noDrag = e => e.preventDefault();

    const events = { pointerdown: down, pointermove: move, pointerup: up, pointercancel: up, pointerenter: enter, pointerleave: leave, focusin: focus, focusout: blur, dragstart: noDrag };
    Object.entries(events).forEach(([name, fn]) => el.addEventListener(name, fn));
    el.addEventListener("click", click, true);

    measure();
    const size = new ResizeObserver(measure);
    size.observe(el);
    const view = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) { last = performance.now(); frame = requestAnimationFrame(tick); }
    });
    view.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      view.disconnect();
      Object.entries(events).forEach(([name, fn]) => el.removeEventListener(name, fn));
      el.removeEventListener("click", click, true);
    };
  }, [pace, gap, fromLeft, scene, item]);

  return { stage, paused, toggle: () => setChoice(!paused), slide: direction => slideRef.current(direction) };
}
