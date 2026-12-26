import { PRODUCTS, SHOP } from "./src/data/shop.js";

const esc = text => String(text).replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);

/* a square JPG that WhatsApp can show as the link preview */
function previewImage({ image, mono }) {
  const url = new URL(image, SHOP.siteUrl + "/");
  if (url.hostname === "images.unsplash.com") {
    url.search = new URLSearchParams({ fm: "jpg", fit: "crop", w: 600, h: 600, q: 75, ...(mono && { sat: -100 }) });
  }
  return url.href;
}

function productPage(product) {
  const name = esc(product.name);
  const image = product.image ? esc(previewImage(product)) : "";
  const link = `/#/p/${product.id}`;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${name} | ${esc(SHOP.name)}</title>
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(SHOP.name)}">
<meta property="og:title" content="${name}">
<meta property="og:description" content="${esc(SHOP.priceText)}">
<meta property="og:url" content="${SHOP.siteUrl}/p/${product.id}">
${image && `<meta property="og:image" content="${image}">
<meta property="og:image:width" content="600">
<meta property="og:image:height" content="600">
<meta name="twitter:card" content="summary_large_image">`}
<script>location.replace(${JSON.stringify(link)})</script>
</head>
<body>
<a href="${link}">${image && `<img src="${image}" alt="" width="300"><br>`}${name}</a>
</body>
</html>
`;
}

/* Vite plugin: writes /p/<product>.html for every product. WhatsApp reads the
   photo from it; people who open the link go straight to the product. */
export default function productPages() {
  return {
    name: "product-pages",
    apply: "build",
    generateBundle() {
      for (const product of PRODUCTS) {
        this.emitFile({ type: "asset", fileName: `p/${product.id}.html`, source: productPage(product) });
      }
    }
  };
}
