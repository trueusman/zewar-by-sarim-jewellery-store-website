import { createHash } from "node:crypto";
import { SHOP } from "../src/data/shop.js";

/* The rule that says where scripts, photos and data may come from: this site, Google Fonts, the photo sites and
   Elfsight (the Google reviews). Anything else is blocked by the browser.
   google-pages.js puts it into the finished pages, not into the one on this computer, where Vite needs more freedom. A new outside service has to be added here.
   The other protections are the headers in vercel.json. */
const ELFSIGHT = "https://elfsightcdn.com https://*.elfsightcdn.com https://*.elfsight.com";

export function policy(html) {
  const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(([, code]) => `'sha256-${createHash("sha256").update(code).digest("base64")}'`);
  const rules = [
    "default-src 'self'",
    `script-src 'self' ${[...inline, ELFSIGHT].join(" ")}`,
    `style-src 'self' 'unsafe-inline' https://fonts.googleapis.com ${ELFSIGHT}`,
    `font-src 'self' data: https://fonts.gstatic.com ${ELFSIGHT}`,
    `img-src 'self' data: blob: https://images.unsplash.com https://images.pexels.com https://*.googleusercontent.com ${ELFSIGHT}`,
    `connect-src 'self' ${SHOP.siteUrl} ${ELFSIGHT}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'"
  ];
  return `<meta http-equiv="Content-Security-Policy" content="${rules.join("; ")}">`;
}
