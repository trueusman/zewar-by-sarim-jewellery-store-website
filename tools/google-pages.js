/* Writes one finished HTML page for every address, so Google and WhatsApp can read them (runs in npm run build) */
import { policy } from "./csp.js";
import { COLLECTIONS, LISTS, PRODUCTS, SHOP } from "../src/data/shop.js";
import { pageInfo } from "../src/lib/seo.js";
import { alsoLike, collectionName, findProduct, inCollection, weightText } from "../src/lib/utils.js";

const esc = text => String(text).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);
const full = path => new URL(path, SHOP.siteUrl).href;
const swap = (html, from, to) => {
  if (html.split(from).length !== 2) throw new Error(`google-pages.js: "${from}" must be in index.html exactly once`);
  return html.replace(from, () => to);
};

/* a square JPG that WhatsApp can show as the link preview */
function previewImage({ image, mono }) {
  const url = new URL(image, SHOP.siteUrl);
  if (url.hostname === "images.unsplash.com") {
    url.search = new URLSearchParams({ fm: "jpg", fit: "crop", w: 600, h: 600, q: 75, ...(mono && { sat: -100 }) });
  }
  return url.href;
}

/* The page as plain HTML, for Google and for visitors without JavaScript. The site itself draws over it.
   Say here only what the page really shows. */
const link = (path, text) => `<a href="${esc(path)}">${esc(text)}</a>`;
const list = items => `<ul>${items.map(item => `<li>${item}</li>`).join("")}</ul>`;
const photo = ({ image, name }, src = image) => src ? `<img src="${esc(src)}" alt="${esc(name)}" width="300" height="300" loading="lazy">` : "";
const card = p => `<a href="/p/${p.id}">${photo(p)}${esc(p.name)}</a>`;
const para = text => text ? `<p>${esc(text)}</p>` : "";
const menu = `<nav>${list([link("/", "Home"), ...[...LISTS, ...COLLECTIONS].map(c => link(`/c/${c.id}`, c.name)), link("/snap", SHOP.snap.title), link("/contact", "Contact and hours")])}</nav>`;

function plain(page, arg) {
  if (page === "") return `<h1>${esc(SHOP.heroSlides[0].title.join(" "))}</h1>${para(SHOP.about)}<h2>New Arrivals</h2>${list(inCollection("new").map(card))}`;
  if (page === "p") {
    const product = findProduct(arg), weight = weightText(product);
    return `<h1>${esc(product.name)}</h1>${[product.image, ...(product.views ?? [])].map(src => photo(product, src)).join("")}${para(SHOP.priceText)}${para(weight && `Weight: ${weight}`)}${para(product.description)}${para(product.wear)}<p>${link(`/c/${product.collection}`, collectionName(product.collection))}</p><h2>You may also like</h2>${list(alsoLike(product).map(card))}`;
  }
  if (page === "c") return `<h1>${esc(collectionName(arg))}</h1>${para([...COLLECTIONS, ...LISTS].find(c => c.id === arg).note)}${list(inCollection(arg).map(card))}`;
  if (page === "contact") return `<h1>Contact us</h1>${para(SHOP.whatsappDisplay)}${para(SHOP.email)}${para(SHOP.address)}${SHOP.hours.map(para).join("")}`;
  if (page === "snap") return `<h1>${esc(SHOP.snap.title)}</h1>${para(SHOP.snap.line)}`;
  return "";
}

/* facts about the shop and the place of the page, in the form Google reads (schema.org) */
const SHOP_FACTS = {
  "@type": "JewelryStore", "@id": `${SHOP.siteUrl}/#shop`, name: SHOP.name, url: `${SHOP.siteUrl}/`, description: SHOP.about,
  logo: full("/images/icon.png"), image: full(SHOP.shareImage), telephone: `+${SHOP.whatsapp}`, email: SHOP.email || undefined,
  address: { "@type": "PostalAddress", streetAddress: SHOP.address.replace(/, Karachi$/, ""), addressLocality: "Karachi", addressRegion: "Sindh", addressCountry: "PK" },
  openingHours: SHOP.hoursForGoogle, hasMap: SHOP.mapLink || undefined, sameAs: SHOP.instagram ? [SHOP.instagram] : undefined
};
function facts(path, page, arg) {
  const graph = [];
  if (page === "" || page === "contact") graph.push(SHOP_FACTS);
  if (page === "") graph.push({ "@type": "WebSite", name: SHOP.name, url: `${SHOP.siteUrl}/` });
  const product = page === "p" && findProduct(arg);
  const steps = [["Home", "/"], ...(product ? [[collectionName(product.collection), `/c/${product.collection}`], [product.name, path]] : page === "c" ? [[collectionName(arg), path]] : [])];
  if (steps.length > 1) graph.push({ "@type": "BreadcrumbList", itemListElement: steps.map(([name, url], i) => ({ "@type": "ListItem", position: i + 1, name, item: full(url) })) });
  return graph.length ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")}</script>` : "";
}

function makePage(shell, path) {
  const [, page = "", arg = ""] = path.split("/");
  const { title, text = "", image, hidden } = pageInfo(page, arg);
  const product = page === "p" && findProduct(arg);
  const picture = product ? image && previewImage(product) : full(SHOP.shareImage);
  const meta = (kind, name, content) => content ? `<meta ${kind}="${name}" content="${esc(content)}">\n` : "";
  const head = `<title>${esc(title)}</title>
${meta("name", "description", text)}${hidden || !SHOP.onGoogle ? meta("name", "robots", "noindex") : meta("name", "robots", "max-image-preview:large")}${hidden ? "" : `<link rel="canonical" href="${full(path)}">\n`}${meta("property", "og:type", "website")}${meta("property", "og:site_name", SHOP.name)}${meta("property", "og:title", product ? product.name : title)}${meta("property", "og:description", product ? SHOP.priceText : text)}${hidden ? "" : meta("property", "og:url", full(path))}${meta("property", "og:image", picture)}${product && picture ? meta("property", "og:image:width", "600") + meta("property", "og:image:height", "600") : ""}${picture ? meta("name", "twitter:card", "summary_large_image") : ""}${facts(path, page, arg)}`;
  const body = plain(page, arg);
  return swap(swap(shell, "<title>Zewar by Sarim</title>", head), '<div id="root"></div>', `<div id="root">${body && `<div class="plain">${body}${menu}</div>`}</div>`);
}

const LISTED = ["/", ...[...LISTS, ...COLLECTIONS].map(c => `/c/${c.id}`), "/snap", "/contact", ...PRODUCTS.map(p => `/p/${p.id}`)];

function sitemap() {
  const entry = path => {
    const { image, views = [] } = findProduct(path.split("/p/")[1]) ?? {};
    const photos = [image, ...views].filter(Boolean).map(src => `<image:image><image:loc>${esc(full(src))}</image:loc></image:image>`).join("");
    return `<url><loc>${esc(full(path))}</loc>${photos}</url>`;
  };
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${LISTED.map(entry).join("\n")}\n</urlset>\n`;
}

/* Vite plugin: writes a page of its own for every product and collection, so Google and WhatsApp see its name, text and
   photo, and the map of the site (sitemap.xml). 404.html is what the host sends for an address that does not exist. */
export default function googlePages() {
  return {
    name: "google-pages",
    apply: "build",
    enforce: "post",
    generateBundle: {
      order: "post",
      handler(_, bundle) {
        const shell = swap(String(bundle["index.html"].source), "<!--rules-->", policy(String(bundle["index.html"].source)));
        const add = (fileName, source) => this.emitFile({ type: "asset", fileName, source });
        for (const path of [...LISTED, "/search", "/saved", "/404"]) {
          if (path === "/") bundle["index.html"].source = makePage(shell, path);
          else add(`${path.slice(1)}.html`, makePage(shell, path));
        }
        add("sitemap.xml", sitemap());
        add("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SHOP.siteUrl}/sitemap.xml\n`);
      }
    }
  };
}
