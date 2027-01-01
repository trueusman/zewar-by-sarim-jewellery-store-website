import { useEffect, useRef, useState } from "react";
import { SHOP } from "../data/shop.js";
import { isLight } from "../effects/light.js";
import { calm } from "../effects/motion.js";
import { followMusic, hushSnap, loadMusic, playSnap } from "../effects/sound.js";
import { findProduct } from "../lib/utils.js";
import { SoundIcon } from "./Icons.jsx";
import WhatsAppLink from "./WhatsAppLink.jsx";

const SPRING = 7;  // lower: softer and later behind the scroll
const photo = image => `/images/snap/p/${image}.webp`;

/* A piece whose product was deleted in the panel is left out. The others of its colour move up, so the gap is at the end
   of that colour's line and every line keeps its colour. */
const COLOURS = ["blue", "red", "green", "purple", "yellow"], COUNT = COLOURS.length;
const LINES = COLOURS.map((_, c) => SHOP.snap.pieces.filter((p, i) => i % COUNT === c && (!p.link || findProduct(p.link))));
const PIECES = SHOP.snap.pieces.map((_, i) => LINES[i % COUNT][Math.floor(i / COUNT)]);

/* a piece from the shop opens its page; one that is only shown here opens WhatsApp */
const Piece = ({ image, name, link, show }) => {
  const inside = <><img src={show ? photo(image) : undefined} alt="" loading="lazy" width="480" height="480" /><b>{name}</b><i>{link ? "See this piece" : "Ask on WhatsApp"}</i></>;
  return link
    ? <a href={`/p/${link}`}>{inside}</a>
    : <WhatsAppLink text={`Hi! I saw the ${name} in ${SHOP.snap.title}. Can you make one like this for me?`} aria-label={`${name}, ask on WhatsApp`}>{inside}</WhatsAppLink>;
};

/* all the pieces together: every colour is one line, a column on wide screens and a row on phones. The list goes blue, red, green, purple, yellow */
const Pieces = ({ show = true }) => (
  <div className="snap-pieces">
    <div className="snap-heads" aria-hidden="true">{COLOURS.map(name => <span key={name} style={show ? { backgroundImage: `url(/images/snap/${name}.webp)` } : undefined} />)}</div>
    <ul>{PIECES.map((piece, i) => <li key={piece?.image ?? i} style={{ "--n": i * 7 % 15 }}>{piece && <Piece {...piece} show={show} />}</li>)}</ul>
  </div>
);

/* shows how to go on: a finger that swipes up on phones, a turning mouse wheel on computers (index.css picks one) */
const Hint = () => (
  <div className="snap-hint">
    <span className="by-touch">
      <svg viewBox="0 0 48 84" aria-hidden="true"><path className="trail" pathLength="1" d="M0 64V10m-6 7 6-7 6 7" /><g className="finger" transform="translate(4 34)"><path d="M12 19V8a4 4 0 0 1 8 0v11m0-1a4 4 0 0 1 8 0v2a4 4 0 0 1 8 0v2a4 4 0 0 1 8 0v7c0 9-6 16-15 16h-4c-5 0-9-2-12-5l-7-7.500a4 4 0 0 1 6-5.500l3 3V8" /></g></svg>
      Swipe up slowly
    </span>
    <span className="by-mouse">
      <svg viewBox="0 0 48 76" aria-hidden="true"><rect x="10" y="4" width="28" height="46" rx="14" /><path className="wheel" d="M24 14v8" /><path className="arrow" d="m17 60 7 7 7-7" /></svg>
      Scroll down slowly
    </span>
  </div>
);

/* its own page, /snap. Five stones, a glove and one snap, moved by the scroll (snap.js draws it). The music is on at every
   visit. Slow internet gets the small pictures; visitors who asked for less movement get a still picture with the same pieces. */
export default function SnapEdit() {
  const [quiet, setQuiet] = useState(false);
  const [awake, setAwake] = useState(() => navigator.userActivation?.hasBeenActive ?? false);  // a browser plays nothing before the first click
  const sample = useRef(0);  // the music also plays for a moment when it is switched on
  const [still] = useState(calm);  // decided once, so the page never changes its height under the visitor
  const [photos, setPhotos] = useState(false);  // the photos of the pieces wait until the glove is here
  const box = useRef();
  const photosRef = useRef(photos);
  photosRef.current = photos;
  const silent = useRef(quiet);
  silent.current = quiet;

  useEffect(() => {
    if (awake) return;
    const wake = event => {
      if (!navigator.userActivation?.hasBeenActive || (event.type === "keydown" && event.target.closest?.(".snap-sound"))) return;
      sample.current = performance.now() + 2500;
      setAwake(true);
    };
    window.addEventListener("click", wake);
    window.addEventListener("keydown", wake);
    return () => { window.removeEventListener("click", wake); window.removeEventListener("keydown", wake); };
  }, [awake]);
  const playing = awake && !quiet;
  const switchSound = () => {
    if (awake || quiet) {
      if (playing) hushSnap();
      else sample.current = performance.now() + 2500;
      setQuiet(playing);
    }
  };

  useEffect(() => {
    if (still) return;
    const section = box.current, canvas = section.querySelector("canvas"), pieces = section.querySelector(".snap-pieces"), title = section.querySelector(".snap-title"), hint = section.querySelector(".snap-hint");
    let scene, frame = 0, gone = false, loading = false, at = null, speed = 0, snapped = 0, last = 0, cues = [], place = null, moved = -1e9, unpacked = false;

    const scroll = () => {
      const { top, height } = section.getBoundingClientRect();
      const s = Math.min(1, Math.max(0, -top / (height - canvas.clientHeight)));
      /* the closing hand gets a bigger share of the way, so its music has time */
      return s < .58 ? s / .58 * .7 : s < .82 ? .7 + (s - .58) / .24 * .1 : .8 + (s - .82) / .18 * .2;
    };
    const measure = () => {
      const head = document.getElementById("header")?.offsetHeight ?? 0;
      section.style.setProperty("--head", `${head}px`);
      scene?.measure(head);
      /* where each piece comes from: the foot of the glove */
      const stage = pieces.parentElement;
      pieces.querySelectorAll("li").forEach(li => {
        let x = li.offsetWidth / 2, y = li.offsetHeight / 2;
        for (let el = li; el && el !== stage; el = el.offsetParent) { x += el.offsetLeft; y += el.offsetTop; }
        li.style.setProperty("--x", `${stage.clientWidth / 2 - x}px`);
        li.style.setProperty("--y", `${stage.clientHeight * .92 - y}px`);
      });
    };
    const tick = now => {
      frame = requestAnimationFrame(tick);
      const goal = scroll(), dt = Math.min(.1, (now - last) / 1000);
      last = now;
      const was = at;
      /* follows the scroll like a soft spring: it speeds up and slows down gently, so single turns of the mouse wheel cannot be seen */
      if (at === null) at = goal;
      const off = at - goal, pull = (speed + SPRING * off) * dt, fade = Math.exp(-SPRING * dt);
      at = goal + (off + pull) * fade;
      speed = (speed - SPRING * pull) * fade;
      if (Math.abs(goal - at) < .0002 && Math.abs(speed) < .002) { at = goal; speed = 0; }
      if (at >= scene.SNAP && !snapped) {
        snapped = now;
        section.classList.add("snapped");
      } else if (at < scene.SNAP - .015 && snapped) {
        snapped = 0;
        section.classList.remove("snapped");
      }
      /* only the last of the sounds that were passed, and none when the visitor jumps to another place */
      const cue = was !== null && goal - was < .3 && cues.findLast(([p]) => was < p && at >= p);
      if (cue && !silent.current) playSnap(cue[1]);
      if (place !== null && goal !== place) moved = now;
      place = goal;
      if (!silent.current) followMusic(at, now < sample.current ? 0 : now - moved);
      /* the photos are unpacked before the snap brings them all up at once */
      if (at > .55 && photosRef.current && !unpacked) { unpacked = true; pieces.querySelectorAll("img").forEach(img => { img.loading = "eager"; img.decode().catch(() => {}); }); }
      /* the hint: at the beginning, and again for a visitor who stops on the way to the snap */
      hint.classList.toggle("on", at < scene.SNAP - .02 && now - moved > 2600);
      hint.classList.toggle("midway", at > .12);
      title.style.opacity = Math.max(0, 1 - at / .1);
      scene.draw(at, now / 1000, snapped ? (now - snapped) / 1000 : -1);
    };
    const near = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting || loading) return;
      loading = true;
      const module = await import("../effects/snap.js").catch(() => null);
      if (!module || gone) return;
      scene = { ...module.snapScene(canvas, innerWidth < 700 || isLight(), isLight()), SNAP: module.SNAP };
      cues = [...module.SEATED.map((p, i) => [p, i]), [module.SNAP, "snap"]];
      measure();
      watch.observe(section);
      scene.ready.then(() => { if (gone) return; setPhotos(true); scene.rest(); });
      isLight() ? scene.ready.then(loadMusic) : loadMusic();  // on slow internet the pictures come first
    }, { rootMargin: "1200px" });
    const watch = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (!entry.isIntersecting) hushSnap();
      if (entry.isIntersecting) { last = performance.now(); frame = requestAnimationFrame(tick); }
    });
    const size = new ResizeObserver(measure);
    near.observe(section);
    size.observe(canvas);
    return () => { gone = true; hushSnap(); scene?.end(); cancelAnimationFrame(frame); near.disconnect(); watch.disconnect(); size.disconnect(); };
  }, [still]);

  const { title, line, end } = SHOP.snap;
  if (still) return (
    <section className="snap still">
      <a className="snap-back" href="/">Back to the shop</a>
      <h1>{title}</h1>
      <p>{line}</p>
      <img className="snap-hand" src="/images/snap/s/hand39.webp" alt="" loading="lazy" width="380" height="535" />
      <Pieces />
    </section>
  );
  return (
    <section className="snap" ref={box} aria-label={title}>
      <div className="snap-stage">
        <canvas aria-hidden="true" />
        <div className="snap-title"><h1>{title}</h1><p>{line}</p></div>
        <a className="snap-back" href="/">Back to the shop</a>
        <button type="button" className="snap-sound" onClick={switchSound}><SoundIcon off={!playing} />{playing ? "Turn music off" : "Play music"}</button>
        <Hint />
        <p className="snap-end" aria-hidden="true">{end}</p>
        <Pieces show={photos} />
      </div>
    </section>
  );
}
