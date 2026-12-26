import { useRef } from "react";
import { inCollection } from "../utils.js";
import ProductCard from "./ProductCard.jsx";
import SectionHead from "./SectionHead.jsx";

export default function ProductSlider({ title, collection }) {
  const track = useRef();
  const slide = direction =>
    track.current.scrollBy({ left: direction * track.current.clientWidth * 0.75, behavior: "smooth" });

  return (
    <section className="wrap">
      <SectionHead title={title} link={`#/c/${collection}`} />
      <div className="slider">
        <button type="button" className="arrow prev" aria-label="Previous" onClick={() => slide(-1)}>‹</button>
        <div className="track" ref={track}>
          {inCollection(collection).map(p => <ProductCard key={p.id} product={p} />)}
        </div>
        <button type="button" className="arrow next" aria-label="Next" onClick={() => slide(1)}>›</button>
      </div>
    </section>
  );
}
