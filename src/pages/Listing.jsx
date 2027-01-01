/* A page with a grid of pieces: collections, Shop All, Saved, and "Page not found" */
import ProductCard from "../components/ProductCard.jsx";
import SectionHead from "../components/SectionHead.jsx";

export default function Listing({ title, note, items, children, empty }) {
  return (
    <section className="wrap page">
      <SectionHead main title={title} />
      {note && <p className="note">{note}</p>}
      {children}
      {items.length > 0
        ? <div className="grid">{items.map(p => <ProductCard key={p.id} product={p} />)}</div>
        : empty ?? <p className="empty">Nothing found here yet. <a href="/c/all">See all jewellery</a></p>}
    </section>
  );
}
