/* What Google shows for every page: the blue title and the lines below it. Used by the site and by google-pages.js.
   Collection titles and texts are in data/shop.js. */
import { COLLECTIONS, LISTS, SHOP } from "../data/shop.js";
import { findProduct, weightText } from "./utils.js";

const titled = text => `${text} | ${SHOP.name}`;

/* whole sentences, as many as fit */
function fit(sentences, most = 165) {
  let text = "";
  for (const sentence of sentences) if (sentence && `${text} ${sentence}`.trim().length <= most) text = `${text} ${sentence}`.trim();
  return text;
}

/* hidden: pages that do not belong in Google, such as a visitor's own saved list */
export function pageInfo(page, arg) {
  if (page === "") return { title: titled("Silver Jewellery in Karachi"), text: SHOP.about };
  const product = page === "p" && findProduct(arg);
  if (product) {
    const { name, collection, description = "", image } = product;
    const forMen = collection === "men" ? " for Men" : "";
    const weight = weightText(product);
    return {
      title: titled(`${name}${forMen} in Silver, Karachi`),
      text: fit([...description.split(/(?<=\.) /), !description && `${name}${forMen}, made in silver and finished by hand.`, weight && `Weight ${weight}.`, "Message us on WhatsApp for the price."]),
      image
    };
  }
  const list = page === "c" && [...COLLECTIONS, ...LISTS].find(c => c.id === arg);
  if (list) return { title: titled(list.title), text: list.about };
  if (page === "contact") return { title: titled("Contact and Shop Hours, Saddar Karachi"), text: `Visit us at ${SHOP.address}, or message us on WhatsApp at ${SHOP.whatsappDisplay} for prices, orders and custom silver jewellery.` };
  if (page === "snap") return { title: titled(SHOP.snap.title), text: "Five coloured stones, a silver glove and one snap. Scroll to see our stone rings, necklaces, earrings and bracelets in every colour." };
  if (page === "search") return { title: titled(arg ? `Search: ${arg}` : "Search"), hidden: true };
  if (page === "saved") return { title: titled("Saved"), hidden: true };
  return { title: titled("Page not found"), hidden: true };
}
