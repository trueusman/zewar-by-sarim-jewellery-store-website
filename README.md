# Zewar by Sarim: website

The jewellery shop website. Live: https://zewar-by-sarim.vercel.app
The pieces are changed in the admin panel, a separate project: `zewar-admin` (live: https://zewar-admin.vercel.app).

## Aasan zuban mein (Roman Urdu)

**Website kaise kaam karti hai**

1. Sarim admin panel mein piece add, edit ya delete karke Save dabata hai.
2. Piece Supabase (database) mein save hota hai.
3. Panel Vercel ko khabar deta hai aur website khud dobara banti hai.
4. Website banate waqt pieces aur photos database se copy hoti hain. Taqreeban 1 minute mein tabdeeli live ho jati hai.

**Kya cheez kahan badalni hai**

| Kya badalna hai | Kahan |
|---|---|
| Piece, photo, wazan, description | Admin panel mein, code mein nahi |
| WhatsApp number, pata, waqt, email | `src/data/shop.js`, upar wala `SHOP` |
| Home page ki bari photos aur un ka text | `src/data/shop.js`, `heroSlides` |
| "Picked for you" ke sets | `src/data/shop.js`, `gallery` |
| Collections ke naam aur text | `src/data/shop.js`, `COLLECTIONS` |
| Ring ya bangle ke size | `src/data/shop.js`, `SIZES` |
| Discount wali game ke percent | `src/data/shop.js`, `game` |
| Search ke alfaaz | `src/lib/search.js`, upar wala `WORDS` |
| Rang aur fonts | `src/index.css`, sab se pehla hissa |
| Home page ke sections ki tarteeb | `src/pages/Home.jsx`, sab se neeche |

**Apne computer par chalana:** terminal mein is folder mein `npm install` (sirf pehli dafa), phir `npm run dev`, phir http://localhost:5181 kholein.

**Live karna:** GitHub ke `main` par push karte hi website khud live ho jati hai. Is liye push se pehle localhost par dekh lein.

## Commands

| Command | What it does |
|---|---|
| `npm install` | once, and after `package.json` changed |
| `npm run dev` | the site on this computer, http://localhost:5181 |
| `npm run build` | the finished site in `dist`. It stops if the database does not answer |

There are no automatic tests. After a change, run `npm run build` and look at the page on a phone width (375) and a wide screen (1280).

## Where things are

```
index.html            the shell of every page, with the loading screen
vercel.json           security headers and addresses on Vercel
src/
  main.jsx, App.jsx   the start, and the frame around every page
  index.css           all styles; search for "----------" to find a part
  data/               WHAT THE SHOP SAYS
    shop.js             name, number, texts, hero, collections, sizes: the file to edit
    photos.js           helpers for stock photo addresses
    first-pieces.js     finer settings of the first 60 pieces (photo angle, weight per size)
    pieces.js           the pieces. MADE BY tools/pieces.mjs, not in git, never edit
  pages/              one file for each kind of page
  components/         the parts that pages are made of
  lib/                logic without a look: search, addresses, saved pieces, discount, Google texts
  effects/            drawing, movement and sound: chain, turning stones, glove, music
tools/                runs on the computer or on Vercel, never in the browser
  pieces.mjs          copies pieces and photos from the database, before every start and build
  with-panel.js       joins those pieces with data/first-pieces.js
  start.json          how the first 60 pieces were in the panel, to see what Sarim has changed
  google-pages.js     writes one HTML page per address, sitemap.xml and robots.txt
  csp.js              the list of outside services the browser may use
  panel-live.js       this computer only: reloads the site when the panel next door saves
  glove/, sound/      programs that made the glove pictures and the music
public/
  images/, sound/     fixed files
  pieces/             photos from the database. Made by tools/pieces.mjs, not in git
```

## How it is built

- React 18 and Vite, plain CSS. No other library in the browser.
- **Addresses:** `/`, `/c/<collection>`, `/p/<piece>`, `/search/<words>`, `/saved`, `/contact`, `/snap` (`src/lib/router.js`).
- **Pieces:** the database key in `tools/pieces.mjs` is a public one and can only read the pieces that are shown. Photos are copied into the site, so visitors never use up the database's free limit.
- **Hidden when empty:** a collection without pieces, and a homepage set whose piece was deleted, are not shown.
- **Saved pieces, bag and discount** are kept in the visitor's own browser.
- **Google reviews** come from Elfsight (`src/components/GoogleReviews.jsx`).

## Common changes

- **New collection:** add it in four places: `COLLECTIONS` in `src/data/shop.js` here; `COLLECTIONS` (and its kinds) in the panel's `src/shop.js`; the check in the database (see the panel's `supabase/2-other.sql`); and, for a new kind, `KIND` in `src/lib/search.js`.
- **New outside service** (a script, font or photo site): add it in `tools/csp.js`, or the browser blocks it on the live site. It is not blocked in `npm run dev`.
- **New domain:** change `siteUrl` in `src/data/shop.js`, and `WEBSITE` in the panel's `src/shop.js`.
- **Show the site in Google:** `onGoogle: true` in `src/data/shop.js`, only with real photos and weights. Then send `sitemap.xml` in Google Search Console.

## Still to do

- Discount codes are made in the visitor's browser and do not reach the panel yet, so the panel calls a real one "Not our code".
- Many photos are stock photos (`dummy`, `pexels`, `stock` in `src/data`), and many weights are guesses.
- Vercel's free plan is for non-commercial use: take a paid plan or another host before the real launch.
