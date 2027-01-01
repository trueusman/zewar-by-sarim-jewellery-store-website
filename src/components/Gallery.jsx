import { useEffect, useRef, useState } from "react";
import { SHOP } from "../data/shop.js";
import { findProduct } from "../lib/utils.js";
import { useLight } from "../effects/light.js";
import { calm } from "../effects/motion.js";
import SectionHead from "./SectionHead.jsx";

/* a set goes away with its product; a photo of a product that is gone leads to the set */
const SETS = SHOP.gallery.filter(set => findProduct(set.id));
const goal = (link, id) => findProduct(link) ? link : id;
const STAY = 3500;        // how long one photo stays open; the line in it (.mosaic i in index.css) fills in the same time
const STAY_PHONE = 7000;  // phones show the whole set at once: how long until the next set
const wide = () => window.matchMedia("(min-width: 761px)").matches;

/* an open photo is wide on big screens, so those get a sharper copy; phones keep the light one */
const sizesOf = image => /[?&]w=800\b/.test(image) ? `${image} 800w, ${image.replace("w=800", "w=1300")} 1300w` : undefined;

/* "Picked for you": one whole set at a time, then the next set.
   On wide screens the photos of a set stand side by side with one open; they open one after the other, and after the
   last one the next set comes. The mouse or the keyboard opens the photo it is on and holds everything still.
   On phones a set is a grid, and a finger on it holds it still. */
export default () => SETS.length > 0 && <Gallery />;

function Gallery() {
  const [{ set, open }, show] = useState({ set: 0, open: 0 });
  const [held, setHeld] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const light = useLight();
  const box = useRef();
  const fetched = useRef(new Set([0]));
  const next = (set + 1) % SETS.length;
  const running = onScreen && !held && !calm();

  /* the photos of the next set are fetched while this one is looked at, but not on slow internet */
  fetched.current.add(set);
  if (onScreen && !light) fetched.current.add(next);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: .4 });
    observer.observe(box.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const last = !wide() || open === SETS[set].photos.length - 1;
    const timer = setTimeout(() => {
      if (!last) show({ set, open: open + 1 });
      else if (light) show({ set, open: 0 });
      else show({ set: next, open: 0 });
    }, wide() ? STAY : STAY_PHONE);
    return () => clearTimeout(timer);
  }, [set, open, next, running, light]);

  const hold = i => { setHeld(true); show({ set, open: i }); };
  const free = () => setHeld(false);

  return (
    <section className="wrap">
      <SectionHead title="Picked for you">
        <div className="set-names" role="group" aria-label="Sets">
          {SETS.map(({ id, name }, k) => (
            <button key={id} aria-pressed={k === set} onClick={() => show({ set: k, open: 0 })}>{name}</button>
          ))}
        </div>
      </SectionHead>
      <div className="picks" ref={box} onPointerLeave={free} onBlur={free}
        onPointerDown={e => { if (e.pointerType !== "mouse") setHeld(true); }}>
        {SETS.map(({ id, photos }, k) => (
          <div key={id} className={k === set ? "mosaic now" : "mosaic"} inert={k === set ? undefined : ""}>
            {fetched.current.has(k) && photos.map(({ image, focus, closed, label, link: to }, i) => { const link = goal(to, id); return (
              <a key={label} href={`/p/${link}`} className={i === open && k === set ? "open" : undefined} style={{ "--i": i }}
                onPointerEnter={e => { if (e.pointerType === "mouse") hold(i); }}
                onFocus={e => { if (e.target.matches(":focus-visible")) hold(i); }}>
                <img src={image} srcSet={sizesOf(image)} sizes={`(min-width: 761px) 56vw, ${i ? 50 : 100}vw`} alt="" loading={k ? undefined : "lazy"}
                  style={{ objectPosition: focus, "--closed": closed }} />
                <span className="name">{label}</span>
                <span className="more" aria-hidden="true">
                  <b>{i ? label : findProduct(id).name}</b><u>{link === id ? "View the set" : `View the ${label.toLowerCase()}`}</u>
                </span>
                {i === open && k === set && running && <i aria-hidden="true" />}
              </a>
            ); })}
          </div>
        ))}
      </div>
    </section>
  );
}
