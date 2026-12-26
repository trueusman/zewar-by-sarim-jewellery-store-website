import { SHOP } from "../data/shop.js";
import ProductImage from "./ProductImage.jsx";

export default function ProductCard({ product }) {
  return (
    <a className="card" href={`#/p/${product.id}`}>
      <div className="pic">
        {product.sale && <span className="tag">Sale</span>}
        <ProductImage product={product} />
      </div>
      <h3>{product.name}</h3>
      <p>{SHOP.priceText}</p>
    </a>
  );
}
