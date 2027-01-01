/* One piece in a list: photo, name, "DM for price" and the heart */
import { useState } from "react";
import { SHOP } from "../data/shop.js";
import HeartButton from "./HeartButton.jsx";
import ProductImage from "./ProductImage.jsx";

export default function ProductCard({ product }) {
  const [near, setNear] = useState(false);  // the mouse has been here: only then the second photo is fetched
  const second = product.views?.[0];
  return (
    <div className="card has-like">
      <a href={`/p/${product.id}`} onPointerEnter={e => { if (e.pointerType === "mouse") setNear(true); }}>
        <div className="pic">
          {product.sale && <span className="tag">Sale</span>}
          <ProductImage product={product} />
          {near && second && <div className="second" aria-hidden="true"><ProductImage product={{ ...product, focus: undefined }} src={second} /></div>}
        </div>
        <h3>{product.name}</h3>
        <p>{SHOP.priceText}</p>
      </a>
      <HeartButton id={product.id} />
    </div>
  );
}
