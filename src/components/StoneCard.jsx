import { useEffect, useState } from "react";
import { SHOP } from "../data/shop.js";
import { CloseIcon } from "./Icons.jsx";

/* the small card that offers the stone game. It waits a few seconds, and stays away while a drawer is open */
export default function StoneCard({ busy, onPlay, onHide }) {
  const [due, setDue] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setDue(true), SHOP.game.wait * 1000);
    return () => clearTimeout(timer);
  }, []);
  if (!due || busy) return null;
  const most = Math.max(...SHOP.game.discounts.map(d => d.percent));

  return (
    <aside className="stone-card" aria-label="Stone game">
      <button className="play" onClick={onPlay}>
        <img src="/images/stones/rough.webp" alt="" width="84" height="84" />
        <span><b>Crack the stone</b>Up to {most}% off is hidden inside</span>
      </button>
      <button className="shut" aria-label="No thanks" onClick={onHide}><CloseIcon /></button>
    </aside>
  );
}
