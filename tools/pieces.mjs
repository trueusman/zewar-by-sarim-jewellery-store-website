/* Copies the shown pieces and their photos from the panel's database into the website, before every start and build:
     src/data/pieces.js   the list            public/pieces   the photos (so customers never load them from the database)
   Both are made again each time, so do not edit them. With --strict (build) it stops when the database does not answer,
   and the website that is online stays as it is. The key is public: it can only read the pieces that are shown. */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import * as first from "../src/data/first-pieces.js";
import { withPanel } from "./with-panel.js";

const DATABASE = "https://zgehbmrsiwnnnjugllhm.supabase.co", KEY = "sb_publishable_rls08yBxNUrL781pn2-J0Q_qHzBkoyl";
const at = path => fileURLToPath(new URL(`../${path}`, import.meta.url));
const LIST = at("src/data/pieces.js"), PHOTOS = at("public/pieces");
const PLACE = /^[a-z0-9-]+\/[0-9a-f-]{36}\.jpg$/;  // blue-ring/<number>.jpg

async function get(path) {
  const reply = await fetch(DATABASE + path, { headers: { apikey: KEY }, signal: AbortSignal.timeout(30000) });
  if (!reply.ok) throw new Error(`the database answered ${reply.status} for ${path}`);
  return reply;
}

async function bringPhotos(places) {
  const missing = places.filter(place => !existsSync(`${PHOTOS}/${place}`));
  const one = async () => {
    for (let place; (place = missing.pop());) {
      const photo = Buffer.from(await (await get(`/storage/v1/object/public/photos/${place}`)).arrayBuffer());
      mkdirSync(dirname(`${PHOTOS}/${place}`), { recursive: true });
      writeFileSync(`${PHOTOS}/${place}`, photo);
    }
  };
  await Promise.all(Array.from({ length: 6 }, one));
  if (!existsSync(PHOTOS)) return;
  for (const file of readdirSync(PHOTOS, { recursive: true })) if (file.endsWith(".jpg") && !places.includes(file)) rmSync(`${PHOTOS}/${file}`);
}

export async function bringPieces() {
  const rows = await (await get("/rest/v1/products?select=*&shown=is.true&order=created_at.desc,id")).json();
  let list = { products: first.PRODUCTS, arrivals: first.NEW_ARRIVALS };
  if (rows.length) {
    const places = rows.flatMap(row => row.photos).filter(photo => PLACE.test(photo));
    await bringPhotos(places);
    const now = rows.map(({ weight_from, weight_to, weight_checked, photos, ...row }) => ({
      ...row, from: Number(weight_from), to: Number(weight_to), weightChecked: weight_checked, photos: photos.map(photo => PLACE.test(photo) ? `/pieces/${photo}` : photo)
    }));
    list = withPanel(first.PRODUCTS, first.NEW_ARRIVALS, JSON.parse(readFileSync(at("tools/start.json"), "utf8")), now);
  }
  const text = `/* made by tools/pieces.mjs, do not edit */\nexport const NEW_ARRIVALS = ${JSON.stringify(list.arrivals)};\nexport const PRODUCTS = ${JSON.stringify(list.products, null, 1)};\n`;
  if (!existsSync(LIST) || readFileSync(LIST, "utf8") !== text) writeFileSync(LIST, text);
  return rows.length ? `${rows.length} pieces from the database` : "the database is empty, so the website shows its first 60 pieces";
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try { console.log(`pieces: ${await bringPieces()}`); }
  catch (error) {
    console.error(`pieces: ${error.message}`);
    if (process.argv.includes("--strict") || !existsSync(LIST)) process.exit(1);
    console.error("pieces: the last list is used");
  }
}
