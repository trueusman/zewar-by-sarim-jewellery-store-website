import { useState } from "react";
import { SHOP, PRODUCTS } from "../data/shop.js";
import { external, findProduct, priceRequest, waLink } from "../utils.js";
import { WhatsAppIcon } from "../components/Icons.jsx";
import ProductCard from "../components/ProductCard.jsx";
import SectionHead from "../components/SectionHead.jsx";
import SizePicker from "../components/SizePicker.jsx";
import ZoomPhoto from "../components/ZoomPhoto.jsx";
import Listing from "./Listing.jsx";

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
        <ZoomPhoto product={product} />
        <div className="info">
          <h1>{product.name}</h1>
          <p className="price">{SHOP.priceText}</p>
          <SizePicker product={product} value={size} onChange={setSize} />
          <button type="button" className="btn dark" onClick={() => onAdd(id, size)}>Add to enquiry bag</button>
          <a className="btn wabtn" href={waLink(priceRequest([{ id, size }]))} {...external}><WhatsAppIcon />DM us on WhatsApp</a>
          <details open>
            <summary>Description</summary>
            {product.grams && <p><b>Weight: about {product.grams} g</b></p>}
            <p>{product.description || DESCRIPTION}{product.grams && " The weight changes a little with the size. We will confirm the exact weight with the price."}</p>
          </details>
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
