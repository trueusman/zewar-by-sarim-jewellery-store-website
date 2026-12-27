import { SHOP, COLLECTIONS, PRODUCTS } from "./data/shop.js";

export const waLink = text => `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`;
export const external = { target: "_blank", rel: "noopener noreferrer" };

export const NAV = [
  { id: "all", name: "Shop All" },
  { id: "new", name: "New Arrivals" },
  { id: "sale", name: "Monthly Sale" },
  ...COLLECTIONS
];

export const findProduct = id => PRODUCTS.find(p => p.id === id);

export const inCollection = id => PRODUCTS.filter(p =>
  id === "all" ||
  (id === "new" && p.isNew) ||
  (id === "sale" && p.sale) ||
  (id === "colour" && p.colour) ||
  (id === "men" && p.men) ||
  p.collection === id
);

export const collectionName = id =>
  id === "colour" ? "The Colour edit" : NAV.find(c => c.id === id)?.name ?? "Collection";

export const itemLabel = ({ id, size }) => findProduct(id).name + (size ? ` (size ${size})` : "");

/* WhatsApp links can only carry text, so each piece gets a link that shows its photo */
export const priceRequest = items =>
  "Hi! Please share the price of:\n\n" +
  items.map((item, i) => `${items.length > 1 ? `${i + 1}. ` : ""}${itemLabel(item)}\n${SHOP.siteUrl}/p/${item.id}`).join("\n\n");
