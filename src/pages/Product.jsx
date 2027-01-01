/* /p/<id>: one piece with its photos, sizes, weight and the WhatsApp button */
import { useContext, useState } from "react";
import { Prize } from "../lib/game.js";
import { SHOP } from "../data/shop.js";
import { alsoLike, dayText, findProduct, priceRequest, weightText } from "../lib/utils.js";
import { WhatsAppIcon } from "../components/Icons.jsx";
import HeartButton from "../components/HeartButton.jsx";
import ProductCard from "../components/ProductCard.jsx";
import SectionHead from "../components/SectionHead.jsx";
import SizePicker from "../components/SizePicker.jsx";
import ZoomPhoto from "../components/ZoomPhoto.jsx";
import Listing from "./Listing.jsx";
import WhatsAppLink from "../components/WhatsAppLink.jsx";

const DESCRIPTION = "Each piece is made in silver and finished by hand. Choose your size, tell us if it is a gift, and we will prepare it for you.";

export default function Product({ id, onAdd }) {
  const [size, setSize] = useState("");
  const prize = useContext(Prize);
  const product = findProduct(id);
  const weight = product && weightText(product, size);
  if (!product) return <Listing title="Product not found" items={[]} />;

  return (
    <>
      <section className="wrap page product">
        <ZoomPhoto product={product} />
        <div className="info">
          <h1>{product.name}</h1>
          <p className="price">{SHOP.priceText}</p>
          <SizePicker product={product} value={size} onChange={setSize} />
          <button type="button" className="btn dark" onClick={() => onAdd(id, size)}>Add to enquiry bag</button>
          <WhatsAppLink className="btn wabtn" text={priceRequest([{ id, size }])}><WhatsAppIcon />DM us on WhatsApp</WhatsAppLink>
          {prize && <p className="bag-prize">Your {prize.percent}% discount is added to the message. Valid until {dayText(prize.until)}.</p>}
          <HeartButton id={id} text />
          <details open>
            <summary>Description</summary>
            {weight && <p aria-live="polite"><b>Weight{size && ` in ${size}`}: {weight}{!size && !product.weight && ", depending on the size"}</b></p>}
            {product.description && <p>{product.description}</p>}
            <p>{DESCRIPTION}{weight && " We will confirm the exact weight with the price."}</p>
          </details>
          {product.wear && <details open>
            <summary>How to wear it</summary>
            <p>{product.wear}</p>
          </details>}
          <details>
            <summary>How to order</summary>
            <ol>
              <li>Choose your size above. If you are not sure, leave it and we will help you.</li>
              <li>Tap “DM us on WhatsApp”. The message with this piece and your size is written for you, just send it.</li>
              <li>We reply with the price, the exact weight, payment and delivery details.</li>
              <li>You confirm, and we prepare your order.</li>
            </ol>
            <p>WhatsApp: {SHOP.whatsappDisplay}</p>
          </details>
        </div>
      </section>
      <section className="wrap">
        <SectionHead title="You may also like" />
        <div className="grid">{alsoLike(product).map(p => <ProductCard key={p.id} product={p} />)}</div>
      </section>
    </>
  );
}
