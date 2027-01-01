/* The enquiry bag: the pieces a visitor wants the price of, sent in one WhatsApp message */
import { useContext } from "react";
import { Prize } from "../lib/game.js";
import { SHOP } from "../data/shop.js";
import { findProduct, itemLabel, priceRequest } from "../lib/utils.js";
import Drawer from "./Drawer.jsx";
import { CloseIcon, WhatsAppIcon } from "./Icons.jsx";
import ProductImage from "./ProductImage.jsx";
import WhatsAppLink from "./WhatsAppLink.jsx";

export default function EnquiryBag({ open, onClose, items, onRemove }) {
  const prize = useContext(Prize);
  return (
    <Drawer title="Enquiry bag" side="right" open={open} onClose={onClose}>
      {items.length === 0 ? (
        <p>Your bag is empty. Add the pieces you like, then ask for all the prices in one message.</p>
      ) : (
        <>
          <ul>
            {items.map((item, i) => (
              <li key={`${item.id}-${item.size}`}>
                <div className="thumb"><ProductImage product={findProduct(item.id)} /></div>
                <span>{itemLabel(item)}<small>{SHOP.priceText}</small></span>
                <button type="button" aria-label={`Remove ${itemLabel(item)}`} onClick={() => onRemove(i)}><CloseIcon /></button>
              </li>
            ))}
          </ul>
          {prize && <p className="bag-prize">Your {prize.percent}% discount is added to this message.</p>}
          <WhatsAppLink className="btn wabtn" text={priceRequest(items)}><WhatsAppIcon />Ask for prices</WhatsAppLink>
        </>
      )}
    </Drawer>
  );
}
