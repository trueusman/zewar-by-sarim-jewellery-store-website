import { useEffect, useRef, useState } from "react";
import { SHOP } from "../data/shop.js";
import { useLight } from "../effects/light.js";

const SLIDES = SHOP.heroSlides;
const WIPE = 1400;  // a little longer than the "wipe" animation in index.css

/* The opening: once per page load the first photo opens inside the ring of the logo (.ring-open in index.css).
   "wait" until the photo is here, "play", then "settled" until the next slide has taken over,
   so nothing on the first slide starts again. */
let opened = false;
const wantsOpening = () => !opened && !matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Slides change when the unseen "hero-clock" ends its "fill" animation (index.css
   sets the time). With reduced motion it does not run, so they stay put. */
export default function Hero() {
  const [{ now, before }, setSlide] = useState({ now: 0, before: null });
  const light = useLight();
  const [loadAll, setLoadAll] = useState(false);
  const [opening, setOpening] = useState(() => wantsOpening() && "wait");
  const hero = useRef();
  const wanted = useRef(0);
  const touch = useRef(null);

  /* a photo that takes too long simply appears */
  useEffect(() => {
    opened = true;
    if (opening !== "wait") return;
    const timer = setTimeout(() => setOpening(false), 5000);
    return () => clearTimeout(timer);
  }, [opening]);

  /* the header takes the colour of the photo below it; until the first photo is open it stays navy */
  const tint = opening === "wait" || opening === "play" ? "" : SLIDES[now].tint ?? "";
  useEffect(() => {
    const page = document.documentElement.style;
    page.setProperty("--tint", tint || "var(--midnight)");
    return () => page.removeProperty("--tint");
  }, [tint]);

  /* the header is see-through here, so the words fade out before they pass below it (--hide is used in index.css) */
  useEffect(() => {
    const fade = () => {
      if (window.scrollY > hero.current.offsetHeight) return;
      const edge = document.getElementById("header").offsetHeight + 16;
      const copies = [...hero.current.querySelectorAll(".hero-copy")];
      const hidden = copies.map(copy => Math.max(0, edge - copy.getBoundingClientRect().top));
      copies.forEach((copy, i) => copy.style.setProperty("--hide", `${hidden[i]}px`));
    };
    fade();
    window.addEventListener("scroll", fade, { passive: true });
    return () => window.removeEventListener("scroll", fade);
  }, []);

  /* the first photo gets the connection to itself; on slow internet the others wait for a swipe */
  useEffect(() => {
    if (light) return;
    const timer = setTimeout(() => setLoadAll(true), 2500);
    return () => clearTimeout(timer);
  }, [light]);

  useEffect(() => {
    if (before === null) return;
    const timer = setTimeout(() => { setSlide(s => ({ ...s, before: null })); setOpening(false); }, WIPE);
    return () => clearTimeout(timer);
  }, [now, before]);

  /* never wipes to a photo that has not arrived yet */
  const go = async index => {
    const next = (index + SLIDES.length) % SLIDES.length;
    wanted.current = next;
    setLoadAll(true);
    const img = new Image();
    img.src = SLIDES[next].image;
    try { await img.decode(); } catch { return; }
    if (wanted.current === next && hero.current) setSlide(s => s.now === next ? s : { now: next, before: s.now });
  };

  const swipeEnd = e => {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.x, dy = e.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(now + (dx < 0 ? 1 : -1));
  };

  return (
    <section className={`hero${opening ? ` opening ${opening}` : ""}`} ref={hero} aria-label="Featured"
      onTouchStart={e => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }} onTouchEnd={swipeEnd}>
      {SLIDES.map(({ image, dark, mono, tint: shade, title, sub, button, link }, i) => {
        const Title = i === 0 ? "h1" : "h2";
        const state = i === now ? (before === null && now === 0 ? " on first" : " on") : i === before ? " was" : "";
        return (
          <div key={link} className={`slide${dark ? " dark-slide" : ""}${state}`} style={dark ? { "--shade": shade } : undefined} aria-hidden={i !== now || undefined}>
            <div className={`hero-art${dark ? " dark-photo" : ""}`}>
              {(i === 0 || loadAll) && <img className={mono ? "mono" : undefined} src={image} alt="" onLoad={i === 0 ? () => setOpening(o => o === "wait" ? "play" : o) : undefined} onError={i === 0 ? () => setOpening(false) : undefined} />}
              {i === 0 && opening === "play" && (
                <div className="ring-open" aria-hidden="true" onAnimationEnd={e => { if (e.target === e.currentTarget) setOpening("settled"); }}>
                  <div><img src={image} alt="" /></div>
                </div>
              )}
            </div>
            <div className="hero-copy">
              <Title className="title">{title.map(line => <span key={line}><b>{line}</b></span>)}</Title>
              <p className="sub">{sub[0]}<br />{sub[1]}</p>
              <a className="btn light" href={`/c/${link}`}>{button}</a>
            </div>
          </div>
        );
      })}
      {!light && <i key={now} className="hero-clock" onAnimationEnd={() => go(now + 1)} />}
    </section>
  );
}
