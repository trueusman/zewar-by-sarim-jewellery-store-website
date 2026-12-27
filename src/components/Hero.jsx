import { useEffect, useRef, useState } from "react";
import { SHOP } from "../data/shop.js";
import { external, waLink } from "../utils.js";
import { WhatsAppIcon } from "./Icons.jsx";

const SLIDES = SHOP.heroSlides;
const WIPE = 1400;  // a little longer than the "wipe" animation in index.css

/* Slides change when the line above the current name has filled up (the "fill" animation
   in index.css sets the time). With reduced motion there is no line, so they stay put. */
export default function Hero() {
  const [{ now, before }, setSlide] = useState({ now: 0, before: null });
  const [paused, setPaused] = useState(false);
  const [loadAll, setLoadAll] = useState(false);
  const hero = useRef();
  const wanted = useRef(0);
  const touch = useRef(null);

  /* the first photo gets the connection to itself */
  useEffect(() => {
    const timer = setTimeout(() => setLoadAll(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (before === null) return;
    const timer = setTimeout(() => setSlide(s => ({ ...s, before: null })), WIPE);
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
    <section className={`hero${paused ? " paused" : ""}`} ref={hero} aria-label="Featured"
      onTouchStart={e => { touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }} onTouchEnd={swipeEnd}>
      {SLIDES.map(({ image, dark, title, sub, button, link }, i) => {
        const Title = i === 0 ? "h1" : "h2";
        const state = i === now ? (before === null && now === 0 ? " on first" : " on") : i === before ? " was" : "";
        return (
          <div key={link} className={`slide${state}`} aria-hidden={i !== now || undefined}>
            <div className={`hero-art${dark ? " dark-photo" : ""}`}>{(i === 0 || loadAll) && <img src={image} alt="" />}</div>
            <div className="hero-copy">
              <Title className="title">{title.map(line => <span key={line}><b>{line}</b></span>)}</Title>
              <p className="sub">{sub[0]}<br />{sub[1]}</p>
              <div className="hero-buttons">
                <a className="btn light" href={`#/c/${link}`}>{button}</a>
                <a className="btn line" href={waLink("Hi! I would like to know more about your jewellery.")} {...external}><WhatsAppIcon />DM for price</a>
              </div>
            </div>
          </div>
        );
      })}
      <div className="hero-tabs">
        {SLIDES.map(({ name }, i) => (
          <button key={name} type="button" className={i === now ? "on" : ""} aria-current={i === now || undefined} onClick={() => go(i)}>
            <i onAnimationEnd={() => go(now + 1)} />{name}
          </button>
        ))}
        <button type="button" className="hero-pause" aria-label={paused ? "Play slides" : "Pause slides"} onClick={() => setPaused(!paused)}>
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={paused ? "M8 5v14l11-7z" : "M7 5h3v14H7zm7 0h3v14h-3z"} /></svg>
        </button>
      </div>
    </section>
  );
}
