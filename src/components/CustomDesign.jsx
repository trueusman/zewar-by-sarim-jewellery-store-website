import { useEffect, useRef, useState } from "react";
import { SHOP } from "../data/shop.js";
import { calm } from "../effects/motion.js";
import { SKETCHES } from "../effects/sketches.js";
import { WhatsAppIcon } from "./Icons.jsx";
import WhatsAppLink from "./WhatsAppLink.jsx";

const delay = (start, i, count, length) => ({ "--d": `${(start + i / count * length).toFixed(2)}s` });

const Sketch = ({ sketch: { lines, fine, links = [], guide, notes, glints } }) => (
  <svg className="sketch" viewBox="0 0 560 330" aria-hidden="true">
    <g className="guide">{guide.map((d, i) => <path key={i} d={d} style={delay(0, i, guide.length, .3)} />)}</g>
    <g className="links">{links.map((l, i) => (
      <ellipse key={i} rx={8.6 * (l.size || .72)} ry={(l.thin ? 2.2 : 4.8) * (l.size || .72)} transform={`translate(${l.x.toFixed(1)} ${l.y.toFixed(1)}) rotate(${l.turn.toFixed(1)})`} style={delay(.3, i, links.length, 1.2)} />
    ))}</g>
    <g className="pen">{lines.map((d, i) => <path key={i} d={d} pathLength="1" style={delay(.3, i, lines.length, .9)} />)}</g>
    <g className="pen fine">{fine.map((d, i) => <path key={i} d={d} pathLength="1" style={delay(1.1, i, fine.length, 1)} />)}</g>
    <g className="note">{notes.map((n, i) => (
      <g key={i} style={delay(2, i, notes.length, .6)}><path d={n.d} /><text x={n.x} y={n.y} textAnchor={n.mid ? "middle" : n.end ? "end" : "start"}>{n.text}</text></g>
    ))}</g>
    {glints.map(([x, y, r], i) => (
      <path key={i} className="glint" d={`M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`} style={{ "--d": `${2.6 + i * 1.3}s` }} />
    ))}
  </svg>
);

const DRAW = 2800, HOLD = 3000;  // a sketch needs DRAW to be finished and then stays for HOLD

/* The sketches follow each other by themselves while they are on the screen.
   Once the customer picks one it stays, and the WhatsApp message names it. */
export default function CustomDesign() {
  const [piece, setPiece] = useState(SKETCHES[0]);
  const [picked, setPicked] = useState(false);
  const [seen, setSeen] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const paper = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setOnScreen(entry.isIntersecting);
      if (entry.isIntersecting) setSeen(true);
    }, { threshold: .4 });
    observer.observe(paper.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (picked || !onScreen || calm()) return;
    const timer = setTimeout(() => setPiece(SKETCHES[(SKETCHES.indexOf(piece) + 1) % SKETCHES.length]), DRAW + HOLD);
    return () => clearTimeout(timer);
  }, [piece, picked, onScreen]);

  return (
    <section className="duo">
      <div className="side"><img src={SHOP.collarImage} alt="" loading="lazy" /></div>
      <div className="dark-bg custom">
        <div className="paper" ref={paper}>{seen && <Sketch key={piece.name} sketch={piece} />}</div>
        <h2>Have a design in mind?</h2>
        <p>Share a photo or an idea with us. We will tell you what is possible before anything is made.</p>
        <div className="pick" role="group" aria-label="What would you like us to make?">
          {SKETCHES.map(sketch => <button key={sketch.name} type="button" aria-pressed={sketch === piece} onClick={() => { setPiece(sketch); setPicked(true); }}>{sketch.name}</button>)}
        </div>
        <WhatsAppLink className="btn line" text={picked ? `Hi! I have a custom design in mind for ${piece.message}.` : "Hi! I have a custom design in mind."}><WhatsAppIcon />Ask about a custom piece</WhatsAppLink>
      </div>
    </section>
  );
}
