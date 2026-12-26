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
  p.collection === id
);

export const collectionName = id =>
  id === "colour" ? "The Colour edit" : NAV.find(c => c.id === id)?.name ?? "Collection";

export const itemLabel = ({ id, size }) => findProduct(id).name + (size ? ` (size ${size})` : "");
