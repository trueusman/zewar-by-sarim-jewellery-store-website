import { SHOP } from "../data/shop.js";
import { external, findProduct, itemLabel, priceRequest, waLink } from "../utils.js";
import Drawer from "./Drawer.jsx";
import { CloseIcon, WhatsAppIcon } from "./Icons.jsx";
import ProductImage from "./ProductImage.jsx";

export default function EnquiryBag({ open, onClose, items, onRemove }) {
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
          <a className="btn wabtn" href={waLink(priceRequest(items))} {...external}><WhatsAppIcon />Ask for prices</a>
        </>
      )}
    </Drawer>
  );
}
