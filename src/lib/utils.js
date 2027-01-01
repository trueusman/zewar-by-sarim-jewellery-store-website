/* Small helpers about pieces and WhatsApp: finding pieces, weight in words, and the text of a message */
import { SHOP, COLLECTIONS, LISTS, PRODUCTS, NEW_ARRIVALS, SIZES } from "../data/shop.js";

export const waLink = text => `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`;
export const external = { target: "_blank", rel: "noopener noreferrer" };

export const NAV = [...LISTS.filter(list => list.id !== "colour"), ...COLLECTIONS];

export const findProduct = id => PRODUCTS.find(p => p.id === id);

/* men's pieces are kept apart: they are only in the Men collection, not in Shop All or the other lists */
export const inCollection = id => id === "new" ? NEW_ARRIVALS.map(findProduct).filter(Boolean) : PRODUCTS.filter(p =>
  p.collection === "men" ? id === "men" :
  id === "all" ||
  (id === "sale" && p.sale) ||
  (id === "colour" && p.colour) ||
  p.collection === id
);

export const alsoLike = product => {
  const others = inCollection(product.collection === "men" ? "men" : "all").filter(p => p.id !== product.id);
  const same = p => p.collection === product.collection;
  return [...others.filter(same), ...others.filter(p => !same(p))].slice(0, 4);
};

/* A bigger size uses more silver. "14 / 17.2 mm" is measured by its last part.
   Handmade pieces differ a little, so every weight is shown as a range around the middle. */
const SPREAD = 0.18;
const measure = size => parseFloat(size.split(" / ").at(-1));
const roundGrams = grams => grams < 4 ? Math.round(grams * 2) / 2 : Math.round(grams);

export const weightText = ({ type, grams, fixedGrams = 0, weight }, size) => {
  if (weight) return weight;
  if (!grams) return "";
  const { usual, options } = SIZES[type] ?? {};
  const at = option => option ? fixedGrams + (grams - fixedGrams) * measure(option) / measure(usual) : grams;
  const from = at(size || options?.[0]), to = at(size || options?.at(-1));
  return `${roundGrams(from * (1 - SPREAD))} to ${roundGrams(to * (1 + SPREAD))} g`;
};

export const collectionName = id => [...LISTS, ...COLLECTIONS].find(c => c.id === id)?.name ?? "Collection";

export const itemLabel = ({ id, size }) => findProduct(id).name + (size ? ` (size ${size})` : "");

/* what a visitor found in the stone game, as it is written to Sarim */
export const dayText = time => new Date(time).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
export const discountText = ({ percent, code, until }) =>
  `My discount: ${percent}% off any piece\nCode: ${code}\nValid until: ${dayText(until)}`;

/* WhatsApp links can only carry text, so each piece gets a link that shows its photo */
export const priceRequest = items =>
  "Hi! Please share the price of:\n\n" +
  items.map((item, i) => `${items.length > 1 ? `${i + 1}. ` : ""}${itemLabel(item)}\n${SHOP.siteUrl}/p/${item.id}`).join("\n\n");
