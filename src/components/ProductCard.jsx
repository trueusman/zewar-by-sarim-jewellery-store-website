import { SHOP } from "../data/shop.js";
import HeartButton from "./HeartButton.jsx";
import ProductImage from "./ProductImage.jsx";

export default function ProductCard({ product }) {
  return (
    <div className="card has-like">
      <a href={`#/p/${product.id}`}>
        <div className="pic">
          {product.sale && <span className="tag">Sale</span>}
          <ProductImage product={product} />
        </div>
        <h3>{product.name}</h3>
        <p>{SHOP.priceText}</p>
      </a>
      <HeartButton id={product.id} />
    </div>
  );
}
