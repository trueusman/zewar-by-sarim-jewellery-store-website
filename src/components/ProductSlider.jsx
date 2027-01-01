/* A row of pieces on the homepage that moves with arrows or a finger */
import { useRef } from "react";
import { inCollection } from "../lib/utils.js";
import ProductCard from "./ProductCard.jsx";
import SectionHead from "./SectionHead.jsx";

export default function ProductSlider({ title, collection }) {
  const track = useRef(), pieces = inCollection(collection);
  const slide = direction =>
    track.current.scrollBy({ left: direction * track.current.clientWidth * 0.75, behavior: "smooth" });

  if (!pieces.length) return null;
  return (
    <section className="wrap">
      <SectionHead title={title} link={`/c/${collection}`} />
      <div className="slider">
        <button type="button" className="arrow prev" aria-label="Previous" onClick={() => slide(-1)}>‹</button>
        <div className="track" ref={track}>
          {pieces.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
        <button type="button" className="arrow next" aria-label="Next" onClick={() => slide(1)}>›</button>
      </div>
    </section>
  );
}
