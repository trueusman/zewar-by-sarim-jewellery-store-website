import { PRODUCTS } from "../data/shop.js";
import { chainScene } from "../chain.js";
import { useDrift } from "../drift.js";
import ProductImage from "./ProductImage.jsx";

/* every product photo hanging from one long moving silver chain */
export default function Reel() {
  const { stage, paused, toggle } = useDrift({ pace: -46, gap: 46, scene: chainScene });

  return (
    <section className="dark-bg reel">
      <div className="reel-head">
        <h2>A closer look</h2>
        <p>Every piece on one chain. Drag it along and open the one you like.</p>
      </div>
      <div className="stage" ref={stage}>
        {PRODUCTS.map(p => (
          <a key={p.id} href={`#/p/${p.id}`} aria-label={p.name}>
            <div className="plate"><ProductImage product={p} /></div>
            <i className="shadow" />
          </a>
        ))}
        <canvas aria-hidden="true" />
      </div>
      <button type="button" className="reel-pause" onClick={toggle}>{paused ? "Play" : "Pause"}</button>
    </section>
  );
}
