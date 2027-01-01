import { useEffect, useRef, useState } from "react";
import { SHOP } from "../data/shop.js";
import { calm } from "../effects/motion.js";
import { rockPainter, VIEW } from "../effects/rock.js";
import { playHit } from "../effects/sound.js";
import { dayText, discountText, external, waLink } from "../lib/utils.js";
import { CloseIcon, SoundIcon, WhatsAppIcon } from "./Icons.jsx";

const HINTS = ["Tap the stone three times to open it.", "It is cracking. Tap again.", "One more tap."];
const NEVER = -1;
const LIGHT = [1, .78, .4];  // the warm light inside the rock, like --light in index.css

/* The stone game: three taps break the rough stone (rock.js) and a discount is inside.
   game: useGame() from game.js. Somebody who has played sees the discount they found. */
export default function StoneGame({ game, onClose }) {
  const dialog = useRef(), rock = useRef(), stage = useRef();
  const hits = useRef([]);                              // when each tap happened, in seconds
  const [found, setFound] = useState(game.prize);       // known from the first tap, shown after the third
  const [taps, setTaps] = useState(game.prize ? 3 : 0);
  const [solid, setSolid] = useState(true);             // false: no 3D here, pictures are used
  const done = taps === 3;

  useEffect(() => { if (!dialog.current.open) dialog.current.showModal(); }, []);

  useEffect(() => {
    const still = calm();
    const rocks = rockPainter(rock.current);
    if (!rocks) return setSolid(false);
    if (game.prize) return;  // opened before: no rock to draw
    const began = performance.now() / 1000;
    let frame, last = 0;
    const tick = ms => {
      frame = requestAnimationFrame(tick);
      if (ms - last < 15) return;
      last = ms;
      const t = ms / 1000;
      const dots = Math.min(devicePixelRatio, 2);
      const since = [0, 1, 2].map(i => hits.current[i] === undefined ? NEVER : still ? 9 : t - hits.current[i]);
      rocks.draw({ size: Math.min(Math.round(rock.current.clientWidth * dots), 1100), time: still ? 1.2 : t - began, since, light: LIGHT });
      if (since[2] > 2) cancelAnimationFrame(frame);  // every piece is gone
    };
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); };
  }, []);

  const hit = () => {
    if (done) return;
    const prize = found ?? game.start();
    if (!found) setFound(prize);
    hits.current[taps] = performance.now() / 1000;
    setTaps(taps + 1);
    if (taps === 2) game.finish(prize);
    if (!game.quiet) playHit(taps + 1);
    navigator.vibrate?.(taps === 2 ? [40, 30, 90] : 35);
    if (!calm()) stage.current.animate([0, -7, 6, -4, 2, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 260 });
  };

  const over = done && found.until < Date.now();
  return (
    <dialog ref={dialog} className="game" aria-label="Stone game" onClose={onClose}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="game-in" data-taps={taps}>
        {!done && <button className="shut sound" aria-label="Sound" aria-pressed={!game.quiet} onClick={() => game.setQuiet(!game.quiet)}><SoundIcon off={game.quiet} /></button>}
        <button className="shut" aria-label="Close" onClick={onClose}><CloseIcon /></button>
        <h2>{done ? "You found" : "Crack the stone"}</h2>
        <p className="lead">{done ? "Use it on any piece in the shop." : "There is a discount hidden inside. It works on any piece in the shop."}</p>

        <div className="cave" ref={stage}>
          <i className="halo" />
          {done && <p className="percent" aria-hidden="true"><b>{found.percent}%</b>off</p>}
          <canvas className="rock" ref={rock} hidden={!solid} aria-hidden="true" style={{ "--view": VIEW }} />
          {!solid && <img className="rock-still" src="/images/stones/rough.webp" alt="" />}
          {!done && <button className="hit" onClick={hit} aria-label={`Hit the stone, ${3 - taps} to go`} />}
        </div>

        <div aria-live="polite">
          {!done && <p className="hint">{HINTS[taps]}</p>}
          {done && <div className="prize">
            <span className="sr">{found.percent}% off any piece</span>
            <p>{over ? `This discount ended on ${dayText(found.until)}.` : <>Code <b>{found.code}</b>, valid until {dayText(found.until)}</>}</p>
          </div>}
        </div>
        {!done && <div className="taps" aria-hidden="true">{[0, 1, 2].map(i => <i key={i} className={i < taps ? "on" : ""} />)}</div>}
        {done && !over && <a className="btn light" {...external}
          href={waLink(`Hi! I cracked the stone on your website.\n\n${discountText(found)}\n\nI would like to use it for: `)}><WhatsAppIcon />Use it on WhatsApp</a>}
        <p className="rules">{done
          ? "We tell you the price first, then take the discount off. It is also added when you ask for a price on any piece."
          : `One stone for each customer. The discount is ${Math.min(...SHOP.game.discounts.map(d => d.percent))}% to ${Math.max(...SHOP.game.discounts.map(d => d.percent))}%, and bigger ones are rarer. Valid for ${SHOP.game.days} days, one per order.`}</p>
      </div>
    </dialog>
  );
}
