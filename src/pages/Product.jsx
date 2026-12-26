import { useState } from "react";
import { SHOP, PRODUCTS } from "../data/shop.js";
import { external, findProduct, itemLabel, waLink } from "../utils.js";
import { WhatsAppIcon } from "../components/Icons.jsx";
import ProductCard from "../components/ProductCard.jsx";
import ProductImage from "../components/ProductImage.jsx";
import SectionHead from "../components/SectionHead.jsx";
import Listing from "./Listing.jsx";

const RING_SIZES = Array.from({ length: 24 }, (_, i) => String(i + 7));
const DESCRIPTION = "Each piece is made in silver and finished by hand. Choose your size, tell us if it is a gift, and we will prepare it for you.";

export default function Product({ id, onAdd }) {
  const [size, setSize] = useState("");
  const product = findProduct(id);
  if (!product) return <Listing title="Product not found" items={[]} />;

  const others = PRODUCTS.filter(p => p.id !== id);
  const more = [
    ...others.filter(p => p.collection === product.collection),
    ...others.filter(p => p.collection !== product.collection)
  ].slice(0, 4);

  return (
    <>
      <section className="wrap page product">
        <div className="pic big"><ProductImage product={product} /></div>
        <div className="info">
          <h1>{product.name}</h1>
          <p className="price">{SHOP.priceText}</p>
          {product.type === "ring" && (
            <label>Ring size
              <select value={size} onChange={e => setSize(e.target.value)}>
                <option value="">Not sure, help me choose</option>
                {RING_SIZES.map(s => <option key={s}>{s}</option>)}
              </select>
            </label>
          )}
          <button type="button" className="btn dark" onClick={() => onAdd(id, size)}>Add to enquiry bag</button>
          <a className="btn wabtn" href={waLink(`Hi! Please share the price of: ${itemLabel({ id, size })}`)} {...external}><WhatsAppIcon />DM us on WhatsApp</a>
          <details open><summary>Description</summary><p>{product.description || DESCRIPTION}</p></details>
          <details>
            <summary>How to order</summary>
            <p>Message us on WhatsApp at {SHOP.whatsappDisplay}. We will confirm the price, payment and delivery with you before you order.</p>
          </details>
        </div>
      </section>
      <section className="wrap">
        <SectionHead title="You may also like" />
        <div className="grid">{more.map(p => <ProductCard key={p.id} product={p} />)}</div>
      </section>
    </>
  );
}
