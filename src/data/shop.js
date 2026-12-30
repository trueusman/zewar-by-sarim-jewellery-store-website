/* ------------------------------------------------------------------
   EDIT THIS FILE to change the shop: name, number, photos, products.
   Photos: put them in the "public/images" folder, then write the path,
   e.g. image: "images/ring-1.jpg".
------------------------------------------------------------------- */

/* DUMMY PHOTOS from Unsplash and Pexels, loaded over the internet. Replace every
   dummy("...") and pexels(...) with the client's own photo before the site goes live. */
const dummy = (id, w = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
/* the client's own photos, in public/images/products: <id>-1.jpg is the main one */
const own = id => ({ image: `images/products/${id}-1.jpg`, views: [2, 3].map(n => `images/products/${id}-${n}.jpg`) });
/* dummy photos cropped from Pexels, in public/images/dummy; count: how many photos there are */
const stock = (id, count = 1) => ({ image: `images/dummy/${id}-1.jpg`, views: Array.from({ length: count - 1 }, (_, n) => `images/dummy/${id}-${n + 2}.jpg`) });
const pexels = (id, w = 800) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const SHOP = {
  name: "Zewar by Sarim",
  siteUrl: "https://zewar-by-sarim.vercel.app",  // photo links in WhatsApp messages; change with the domain
  logoMark: "images/logo-mark.png",  // silver logo, made for dark backgrounds
  logoText: "images/logo-text.png",
  logoFull: "images/logo-full.png",
  whatsapp: "923001527338",        // international format, no + or 0
  whatsappDisplay: "0300 1527338",
  email: "zewarbysarim@gmail.com",  // hidden while empty
  /* same details as the Google Business profile; each one is hidden while empty */
  address: "Workshop, Anum Center, Saddar, Karachi",
  hours: ["Monday to Thursday, 11 am to 9 pm", "Friday, 3 pm to 9 pm", "Saturday, 11 am to 9 pm", "Sunday closed"],
  mapLink: "https://maps.google.com/?cid=6487004354388328950",
  googleReview: "https://search.google.com/local/writereview?placeid=ChIJ6S5PfEU_sz4R9oG6Nxd4Blo",
  googleReviews: "https://search.google.com/local/reviews?placeid=ChIJ6S5PfEU_sz4R9oG6Nxd4Blo",
  googleWidget: "c3aa15ef-5347-4b90-809c-dca34b604361",                // Elfsight widget id: the part after "elfsight-app-" in its code. While empty, only the two Google links show
  instagram: "",                   // full link; hidden while empty
  priceText: "DM for price",
  noSizeText: "Not sure, help me choose",
/* the big slides at the top. Wide photos, about 2000 x 1200.
     dark: true is for a photo of a piece on a black background: it moves right and fades into its tint
     tint: a dark shade of the photo. The see-through header takes this colour while the photo shows, and a dark photo gets it as background
     mono: true takes all colour out of the photo, for silver pieces with a coloured shine */
  heroSlides: [
    { tint: "#38261f", image: dummy("1620656798579-1984d9e87df7", 2000), title: ["Silver, worn", "every day"], sub: ["Made to order,", "just for you"], button: "Shop silver", link: "all" },
    { tint: "#1d1c1e", image: dummy("1605100804763-247f67b3557e", 1800), dark: true, title: ["A ring for", "the big yes"], sub: ["Halos, solitaires", "and coloured stones"], button: "Shop rings", link: "rings" },
    { tint: "#040404", mono: true, image: dummy("1573408301185-9146fe634ad0", 1800), dark: true, title: ["Light, held", "at the wrist"], sub: ["Links, chains", "and bangles"], button: "Shop bracelets", link: "bracelets" }
  ],
  leftImage: dummy("1611652022419-a9419f74343d", 1000),                   // two tall photos beside "Made for you"
  rightImage: dummy("1600721391776-b5cd0e0048f9", 1000),
  collarImage: dummy("1506630448388-4e683c67ddb0", 1200),
  /* THE SNAP EDIT, a page of its own (#/snap): five stones, a glove and the pieces that come up at the snap.
     image: a file in public/images/snap/p. link: the product it opens. Without a link the piece is shown only here
     (licence-free stock photos from Pexels, not Sarim's own work) and a click asks for one like it on WhatsApp.
     The order is one row for each kind, one column for each stone: blue, red, green, purple, yellow */
  snap: {
    title: import.meta.env?.DEV ? "The Avengers Theme" : "The Snap Edit",  // a test name, only on this computer; the live site never gets it
    line: "Five stones. One snap.", end: "Pick your colour",
    pieces: [
      { image: "blue-ring", name: "Blue ring", link: "vine-ring" },
      { image: "nose-pin", name: "Red nose pin", link: "flower-nose-pin" },
      { image: "green-ring", name: "Green ring", link: "leaf-ring" },
      { image: "purple-ring", name: "Purple ring", link: "purple-ring" },
      { image: "yellow-ring", name: "Yellow ring", link: "yellow-stone-ring" },
      { image: "blue-necklace", name: "Blue necklace", link: "vine-set" },
      { image: "red-kara", name: "Red kara", link: "red-cross-kara" },
      { image: "green-necklace", name: "Green necklace", link: "green-halo-necklace" },
      { image: "purple-necklace", name: "Purple necklace", link: "purple-stone-necklace" },
      { image: "yellow-necklace", name: "Yellow necklace", link: "yellow-stone-necklace" },
      { image: "blue-drops", name: "Blue earrings", link: "blue-stone-drops" },
      { image: "red-studs", name: "Red earrings", link: "red-stone-studs" },
      { image: "green-bangles", name: "Green bangles", link: "green-stone-bangles" },
      { image: "purple-drops", name: "Purple earrings", link: "purple-stone-drops" },
      { image: "yellow-drops", name: "Yellow earrings", link: "yellow-stone-drops" }
    ]
  },
  /* "Picked for you": whole sets, one after the other. id: the product the photos lead to (link: another one).
     The first photo shows the full set; 4 or 5 photos each. focus: which part shows when the photo is open.
     closed: where the piece is from the left, so it is still seen when the photo is only a narrow strip */
  gallery: [
    { id: "flower-set", name: "Flower crystal", photos: [
      { image: pexels(31459472), focus: "50% 45%", closed: "42%", label: "Full set" },
      { image: pexels(31459471), focus: "50% 64%", closed: "50%", label: "Necklace" },
      { image: pexels(31459470), focus: "50% 36%", closed: "46%", label: "Ring" },
      { image: pexels(31459468), focus: "50% 54%", closed: "31%", label: "Earrings" },
      { image: pexels(31459469), focus: "50% 46%", closed: "42%", label: "Bracelet" }
    ] },
    { id: "vine-set", name: "Blue vine", photos: [
      { image: "images/products/vine-set-1.jpg", focus: "50% 55%", closed: "50%", label: "Full set" },
      { image: "images/products/vine-set-2.jpg", focus: "50% 50%", closed: "50%", label: "Necklace" },
      { image: "images/products/vine-ring-1.jpg", focus: "50% 50%", closed: "53%", label: "Ring", link: "vine-ring" },
      { image: "images/products/vine-set-3.jpg", focus: "50% 55%", closed: "46%", label: "Earrings" }
    ] },
    { id: "black-stone-set", name: "Black stone", photos: [
      { image: pexels(20719544), focus: "50% 62%", closed: "47%", label: "Full set" },
      { image: "images/dummy/black-stone-set-necklace.jpg", focus: "50% 50%", closed: "52%", label: "Necklace" },
      { image: "images/dummy/black-stone-set-earrings.jpg", focus: "50% 50%", closed: "80%", label: "Earrings" },
      { image: "images/dummy/black-stone-set-tikka.jpg", focus: "50% 40%", closed: "72%", label: "Maang tikka" }
    ] }
  ],
  /* customer reviews: real ones only, with the customer's permission. product is the id of the piece (optional)
       { name: "...", city: "...", rating: 5, product: "snake-ring", text: "..." } */
  reviews: [],
  /* The stone game: a visitor cracks a stone and finds a discount. One stone for each browser.
       on: false hides the whole game            wait: seconds before the small card comes up
       days: how long the discount can be used
       discounts: chance is how many out of 100 visitors find it */
  game: {
    on: true, wait: 10, days: 7,
    discounts: [
      { percent: 10, chance: 45 },
      { percent: 15, chance: 28 },
      { percent: 20, chance: 15 },
      { percent: 25, chance: 8 },
      { percent: 30, chance: 4 }
    ]
  }
};

/* note: a line under the title of that page (optional) */
export const COLLECTIONS = [
  { id: "necklaces", name: "Necklaces" },
  { id: "earrings",  name: "Earrings" },
  { id: "bracelets", name: "Bracelets & Bangles" },
  { id: "rings",     name: "Rings" },
  { id: "sets",      name: "Locket Sets" },
  { id: "men",       name: "Men", note: "Rings and bracelets for men. We do not keep earrings, neck chains or lockets for men." }
];

/* The sizes a customer can pick, by product type. These are common jewellery sizes: change them to
   what the client really makes. Delete a line and that type shows no sizes.
   usual: the size that "grams" in the product list is for. Other sizes get their weight from it.
   Bangles: the local number, then the inside width. 2.4 means 2 and 4/16 inch, so 2.10 is bigger than 2.8.
   Rings: the local number, then the inside width. The number plus 40 is the distance around the finger in mm. */
const ringSizes = Array.from({ length: 24 }, (_, i) => `${i + 7} / ${((i + 47) / Math.PI).toFixed(1)} mm`);  // 7 to 30

export const SIZES = {
  necklace: { label: "Chain length", usual: "18 inch", options: ["14 inch", "16 inch", "18 inch", "20 inch", "22 inch", "24 inch"] },
  set:      { label: "Necklace length", usual: "18 inch", options: ["14 inch", "16 inch", "18 inch", "20 inch"] },
  bracelet: { label: "Bracelet length", usual: "7.5 inch", options: ["6 inch", "6.5 inch", "7 inch", "7.5 inch", "8 inch"] },
  menBracelet: { label: "Bracelet length", usual: "8 inch", options: ["7.5 inch", "8 inch", "8.5 inch", "9 inch"] },
  bangle:   { label: "Bangle size", usual: "2.6 / 60 mm", options: ["2.2 / 54 mm", "2.4 / 57 mm", "2.6 / 60 mm", "2.8 / 64 mm", "2.10 / 67 mm"] },
  studs:    { label: "Stud width", usual: "6 mm", options: ["4 mm", "5 mm", "6 mm", "7 mm", "8 mm"] },
  hoops:    { label: "Hoop width", usual: "25 mm", options: ["15 mm", "20 mm", "25 mm", "30 mm", "40 mm", "50 mm"] },
  drops:    { label: "Earring length", usual: "40 mm", options: ["25 mm", "30 mm", "40 mm", "50 mm", "60 mm"] },
  ring:     { label: "Ring size", usual: ringSizes[14 - 7], options: ringSizes },
  menRing:  { label: "Ring size", usual: ringSizes[22 - 7], options: ringSizes }
};

/* New Arrivals, on the homepage and on its own page: the best pieces, in this order.
   The first four are the ones seen first, so keep them different from each other. Use the ids from PRODUCTS below. */
export const NEW_ARRIVALS = [
  "vine-set", "turkish-fan-necklace", "leaf-ring", "flower-link-bracelet", "yellow-stone-necklace", "red-stone-studs",
  "red-cross-kara", "three-tone-hoops", "green-square-necklace", "vine-ring", "pearl-stone-necklace", "blue-studs",
  "black-stone-set", "turquoise-square-necklace", "teardrop-bracelet", "turkish-drop-necklace"
];

/* collection: one of the ids above      type: one of the names in SIZES
   sale / colour: which lists the product also appears in (New Arrivals has its own list above)
   isNew: only for men's pieces, so that a search for "new" finds them
   "men" pieces only show in Men and in search, never mixed with the others
   mono: true shows a gold-coloured dummy photo in silver tones
   focus: "50% 100%" shows the bottom of a tall photo (optional)
   views: ["images/ring-1-side.jpg", ...] are more photos of the same piece from other angles
   detail: "50% 70%" is the spot the close-up angle shows (optional)
   grams: the weight in the usual size (see SIZES). From similar pieces on other shops, NOT weighed: replace with the client's real weights
   weight: "5 to 6 g" is the client's own weight for every size; it is shown instead of grams
   fixedGrams: the part that weighs the same in every size, such as a pendant on a chain (optional)
   tags: "gold stone" are extra search words that the name does not say (optional). All search words are in src/search.js
   description: "..." is optional and goes above the general text
   wear: "..." is the "How to wear it" text (optional)                 */
export const PRODUCTS = [
  /* the client's own pieces and weights */
  { id: "flower-link-bracelet", name: "Flower Link Bracelet", tags: "stone", collection: "bracelets", type: "bracelet", weight: "5 to 6 g", detail: "52% 68%", ...own("flower-link-bracelet"),
    description: "A four-petal flower set with clear stones, joined by twisted links and four small flowers. The chain at the back has extra links to adjust the length." },
  { id: "vine-set", name: "Blue Stone Vine Set", collection: "sets", type: "set", weight: "25 to 28 g", detail: "50% 58%", ...own("vine-set"), colour: true,
    description: "A pendant and matching drop earrings. Curved vines hold a deep blue pear-shaped stone, with small clear stones on the leaves and a clear drop below." },
  { id: "red-cross-kara", name: "Red Stone Cross Kara", tags: "ruby", collection: "bracelets", type: "bangle", weight: "22 to 26 g", detail: "52% 42%", ...own("red-cross-kara"), colour: true,
    description: "A wide kara with rows of round red stones that cross over panels filled with small clear stones. It opens at a folding clasp, so it goes on without pushing it over the hand.",
    wear: "It is wide and full of stones, so wear it alone on one wrist." },
  { id: "three-tone-hoops", name: "Three Tone Engraved Hoops", tags: "gold rose pink white", collection: "earrings", type: "hoops", weight: "3 to 4 g", detail: "73% 50%", ...own("three-tone-hoops"),
    description: "Wide, softly waved hoops with stars and fine lines cut into the metal. The colour changes from rose to gold to silver, and the inside is polished. They close with a hinged hook." },
  { id: "vine-ring", name: "Blue Stone Vine Ring", collection: "rings", type: "ring", weight: "4 to 6 g", detail: "53% 45%", ...own("vine-ring"), colour: true,
    description: "Vines and leaves wrap around a deep blue pear-shaped stone, with small clear stones along the leaves. It matches our Blue Stone Vine Set." },
  { id: "leaf-ring", name: "Green Stone Leaf Ring", tags: "gold", collection: "rings", type: "ring", weight: "5 to 7 g", detail: "56% 27%", ...own("leaf-ring"), colour: true,
    description: "An oval green stone held by leaves with small clear stones, on a slim band. Shown in a gold-coloured finish." },
  { id: "pave-band", name: "Fine Stone Band", collection: "rings", type: "ring", weight: "2 to 3 g", detail: "32% 40%", ...own("pave-band"),
    description: "A very slim band with a single row of small clear stones. Wear it alone or next to another ring." },
  { id: "curb-bracelet", name: "Curb Chain Bracelet", collection: "men", type: "menBracelet", weight: "4 to 5 g", detail: "50% 75%", ...own("curb-bracelet"), isNew: true,
    description: "Flat, even curb links with a polished finish and a lobster clasp.",
    wear: "Measure your wrist and add about 1 inch for a comfortable fit. Wear it alone or next to a watch." },
  { id: "red-stone-ring", name: "Red Stone Ring", collection: "men", type: "menRing", grams: 9, detail: "50% 45%", ...own("red-stone-ring"), isNew: true,
    description: "A smooth oval red stone in a deep silver setting. The setting and the band are cut with an arrow pattern all the way round.",
    wear: "The stone sits high, so it looks best alone. Take it off before washing your hands or working." },
  /* men's stone rings with dummy photos */
  { id: "blue-feather-ring", name: "Blue Stone Feather Ring", tags: "turkish", collection: "men", type: "menRing", grams: 12, detail: "33% 48%", ...stock("blue-feather-ring", 2), isNew: true,
    description: "A large oval blue stone with a cut surface that catches the light. Fine feathers in dark silver hold it on both sides.",
    wear: "It is a wide ring, so wear it alone on the ring or middle finger." },
  { id: "turquoise-bead-ring", name: "Turquoise Beaded Ring", tags: "turkish blue light stone gold", collection: "men", type: "menRing", grams: 13, detail: "34% 45%", ...stock("turquoise-bead-ring", 2), isNew: true,
    description: "A smooth sky-blue stone in a gold-coloured frame, with rows of small blue beads down both sides of the band.",
    wear: "It is a wide ring, so wear it alone on the ring or middle finger." },
  { id: "black-lattice-ring", name: "Black Stone Lattice Ring", tags: "turkish", collection: "men", type: "menRing", grams: 12, detail: "38% 46%", ...stock("black-lattice-ring", 2), isNew: true,
    description: "A smooth oval black stone on an open lattice band. The dark silver has a rope edge all the way round.",
    wear: "Black goes with everything. Wear it alone, or with a watch on the other hand." },
  { id: "black-sword-ring", name: "Black Stone Sword Ring", tags: "turkish", collection: "men", type: "menRing", grams: 11, detail: "40% 50%", ...stock("black-sword-ring"), isNew: true,
    description: "A flat oval black stone with two crossed swords on the side and deep lines along the band.",
    wear: "The flat stone sits low on the finger, so it is easy to wear every day." },
  { id: "green-antique-ring", name: "Green Stone Antique Ring", tags: "turkish gold", collection: "men", type: "menRing", grams: 12, detail: "49% 50%", ...stock("green-antique-ring"), isNew: true,
    description: "A deep green stone with a cut surface, in a wide patterned frame with an antique finish.",
    wear: "It is a wide ring, so wear it alone on the ring or middle finger." },
  { id: "three-red-stone-ring", name: "Three Red Stone Ring", collection: "men", type: "menRing", grams: 9, detail: "49% 52%", ...stock("three-red-stone-ring"), isNew: true,
    description: "Three long red stones, one above the other, with a row of small black stones on each side and a lined silver band.",
    wear: "It sits low and flat, so it is easy to wear every day." },
  { id: "full-stone-ring", name: "Full Stone Ring", tags: "white", collection: "men", type: "menRing", grams: 14, detail: "50% 35%", ...stock("full-stone-ring"), isNew: true,
    description: "Small clear stones cover the whole ring, from the oval top down both sides. The inside is polished smooth.",
    wear: "It shines from every side, so wear it on its own for a wedding or an event." },

  /* similar pieces with dummy photos; weights as the client gave for this kind of piece */
  { id: "teardrop-bracelet", name: "Teardrop Bracelet", tags: "stone", collection: "bracelets", type: "bracelet", weight: "5 to 6 g", detail: "50% 64%", image: pexels(20141640) },
  { id: "halo-bracelet", name: "Halo Bracelet", tags: "stone", collection: "bracelets", type: "bracelet", weight: "5 to 6 g", detail: "56% 52%", image: pexels(40523380), mono: true },
  { id: "crystal-line-bracelet", name: "Crystal Line Bracelet", collection: "bracelets", type: "bracelet", weight: "5 to 6 g", detail: "60% 58%", image: pexels(5370647) },
  { id: "oval-drop-set", name: "Oval Drop Set", tags: "stone", collection: "sets", type: "set", weight: "25 to 28 g", detail: "60% 62%", image: pexels(8891952), mono: true },
  { id: "swirl-set", name: "Swirl Pendant Set", collection: "sets", type: "set", weight: "25 to 28 g", detail: "78% 45%", image: pexels(8891961), mono: true },
  { id: "black-stone-set", name: "Black Stone Flower Set", collection: "sets", type: "set", weight: "25 to 28 g", detail: "55% 65%", image: pexels(20719544) },

  /* Turkish style and stone necklaces, with dummy photos; weights are a guess */
  { id: "turkish-drop-necklace", name: "Turkish Drop Necklace", tags: "turkish stone pendant white", collection: "necklaces", type: "necklace", grams: 16, fixedGrams: 12, detail: "45% 64%", ...stock("turkish-drop-necklace"),
    description: "A large drop covered in rows of clear stones, in the style of old Ottoman jewellery. The dark finish makes the stones stand out." },
  { id: "antique-turquoise-necklace", name: "Antique Turquoise Necklace", tags: "turkish stone pendant gold blue", collection: "necklaces", type: "necklace", grams: 8, fixedGrams: 5, detail: "51% 57%", ...stock("antique-turquoise-necklace"), colour: true,
    description: "An oval turquoise-blue stone with natural-looking veins, in a lace-like frame with an antique gold-coloured finish." },
  { id: "pearl-stone-necklace", name: "Pearl Necklace with Blue Stone", tags: "turkish pearl moti white", collection: "necklaces", type: "necklace", grams: 45, fixedGrams: 15, detail: "47% 48%", ...stock("pearl-stone-necklace"), colour: true,
    description: "Three rows of pearls meet at a deep blue stone in a frame of small clear stones, with one pearl hanging below. A grand piece for weddings." },
  { id: "turkish-fan-necklace", name: "Turkish Fan Necklace", tags: "turkish pendant pearl moti", collection: "necklaces", type: "necklace", grams: 12, fixedGrams: 9, detail: "50% 55%", ...stock("turkish-fan-necklace"),
    description: "Fine cut-out silver work in the shape of a fan, with a small sun above it and a row of little pearls along the edge." },
  { id: "red-bead-necklace", name: "Red Bead Turkish Necklace", tags: "stone pendant agate", collection: "necklaces", type: "necklace", grams: 50, fixedGrams: 20, detail: "48% 72%", ...stock("red-bead-necklace"), colour: true,
    description: "Round red beads lead to a patterned silver pendant with a red stone and small drops below. A traditional Turkish look." },
  { id: "green-square-necklace", name: "Green Stone Necklace", tags: "pendant emerald", collection: "necklaces", type: "necklace", grams: 6, fixedGrams: 4, detail: "52% 57%", ...stock("green-square-necklace"), colour: true,
    description: "A square green stone in a frame of clear stones, hanging from a small flower. It suits a wedding or a formal dinner." },
  { id: "green-halo-necklace", name: "Green Halo Necklace", tags: "stone pendant emerald", collection: "necklaces", type: "necklace", grams: 4.5, fixedGrams: 2.5, detail: "48% 59%", ...stock("green-halo-necklace"), colour: true,
    description: "An oval green stone with a ring of clear stones around it. Small enough for every day." },
  { id: "turquoise-square-necklace", name: "Turquoise Square Necklace", tags: "stone pendant blue", collection: "necklaces", type: "necklace", grams: 6.5, fixedGrams: 4, detail: "56% 54%", ...stock("turquoise-square-necklace"), colour: true,
    description: "A flat square turquoise-blue stone in a plain silver frame, on a smooth snake chain." },
  { id: "blue-oval-necklace", name: "Blue Oval Necklace", tags: "stone pendant", collection: "necklaces", type: "necklace", grams: 6, fixedGrams: 4, detail: "45% 58%", ...stock("blue-oval-necklace"), colour: true,
    description: "A smooth oval stone in deep blue, set in plain polished silver. Simple and easy to wear." },
  { id: "cushion-pendant", name: "Cushion Pendant Necklace", tags: "stone", collection: "necklaces", type: "necklace", grams: 4, fixedGrams: 2, detail: "52% 78%", focus: "50% 100%", image: dummy("1589128777073-263566ae5e4d"), views: [dummy("1588444968576-f8fe92ce56fd")] },
  { id: "drop-necklace", name: "Crystal Drop Necklace", collection: "necklaces", type: "necklace", grams: 4.5, fixedGrams: 2.5, detail: "48% 55%", image: pexels(7134460), views: [pexels(7134458)], mono: true },
  { id: "halo-studs", name: "Halo Stud Earrings", tags: "stone", collection: "earrings", type: "studs", grams: 2.5, detail: "82% 48%", image: pexels(5370642), views: [pexels(5370644)] },
  { id: "blue-studs", name: "Blue Stone Stud Earrings", collection: "earrings", type: "studs", grams: 2.5, detail: "75% 52%", image: pexels(5370701), views: [pexels(5370706)], colour: true },
  { id: "pink-drops", name: "Pink Stone Drop Earrings", collection: "earrings", type: "drops", grams: 3, detail: "75% 45%", image: pexels(11567606), views: [pexels(11567608)], colour: true, sale: true },
  { id: "classic-hoops", name: "Classic Hoop Earrings", collection: "earrings", type: "hoops", grams: 4, image: pexels(12194348), views: [pexels(12194347), pexels(12194345), pexels(12194346)], mono: true },
  { id: "oval-hoops", name: "Oval Hoop Earrings", collection: "earrings", type: "hoops", grams: 4, image: pexels(12194353), views: [pexels(12194352), pexels(12194354), pexels(12194351)], mono: true, sale: true },
  { id: "beaded-bracelet", name: "Beaded Slider Bracelet", collection: "bracelets", type: "bracelet", grams: 6, image: pexels(12194240), views: [pexels(12194241), pexels(12194239), pexels(12194238)], mono: true },
  { id: "engraved-cuff", name: "Engraved Cuff Bangle", collection: "men", type: "bangle", grams: 25, image: pexels(16304544), views: [pexels(16304598), pexels(16304546), pexels(16304537)],
    description: "An open cuff with a leaf pattern engraved along the whole band and one small gold-coloured detail in the centre. The dark finish in the lines makes the pattern stand out.",
    wear: "Slide it on from the side of the wrist, where it is thinnest, then turn it into place. Try not to bend it open and closed often." },
  { id: "rope-bracelet", name: "Rope Chain Bracelet", collection: "bracelets", type: "bracelet", grams: 15, image: pexels(12194337), views: [pexels(12194336), pexels(12194339), pexels(12194335)], mono: true },
  { id: "solitaire-ring", name: "Solitaire Ring", tags: "stone", collection: "rings", type: "ring", grams: 2.5, detail: "50% 50%", image: pexels(14466158), views: [pexels(14466157)], sale: true },
  { id: "oval-ring", name: "Oval Stone Ring", collection: "rings", type: "ring", grams: 2.5, detail: "50% 48%", image: pexels(14466168), views: [pexels(14466167)], mono: true },
  { id: "purple-ring", name: "Purple Stone Ring", collection: "rings", type: "ring", grams: 5.5, detail: "48% 45%", image: pexels(21906831), views: [pexels(21906834)], colour: true },
  { id: "classic-bands", name: "Classic Channel Band", collection: "rings", type: "ring", grams: 4, detail: "40% 60%", image: pexels(5370645), views: [pexels(5370640)] },
  { id: "flower-set", name: "Flower Crystal Set", collection: "sets", type: "set", grams: 15, fixedGrams: 12, image: pexels(31459472), views: [pexels(31459471), pexels(31459468), pexels(31459470), pexels(31459469)], sale: true },
  { id: "snake-ring", name: "Snake Ring", collection: "men", type: "menRing", grams: 7, image: pexels(15709711), views: [pexels(15709716), pexels(15709714), pexels(15709720)],
    description: "A snake that wraps around the finger and holds its own tail. The scales are cut all the way round, with a dark finish between them.",
    wear: "It has a raised head, so it looks best alone on the index or middle finger." },
  { id: "engraved-ring", name: "Engraved Band Ring", collection: "men", type: "menRing", grams: 6, image: pexels(16274914), views: [pexels(16274925), pexels(16274923), pexels(16274922)],
    description: "An open band with the same leaf pattern as our Engraved Cuff and a small gold-coloured detail on top.",
    wear: "Simple enough for every day. Wear it alone, or with the cuff as a pair." },
  { id: "octopus-ring", name: "Octopus Ring", collection: "men", type: "menRing", grams: 14, image: pexels(15650508), views: [pexels(15650509), pexels(15650544), pexels(15650505)],
    description: "Octopus arms curl around the finger, with every sucker shaped in detail. A large piece that people notice.",
    wear: "Wear it alone on the index or middle finger. It is wide, so ask us if you are between two sizes." },
  { id: "dragon-bracelet", name: "Dragon Bracelet", collection: "men", type: "menBracelet", grams: 37, detail: "52% 25%", image: pexels(39326341), views: [pexels(39326359)],
    description: "A thick woven bracelet that ends in a dragon head, joined by a row of polished beads.",
    wear: "Measure your wrist and add about 1 inch for a comfortable fit. It is heavy, so wear it on its own." },
  { id: "black-snake-ring", name: "Black Snake Ring", collection: "men", type: "menRing", grams: 7, image: pexels(16095157), views: [pexels(16095177), pexels(16095178), pexels(16095162)],
    description: "The snake ring in a deep black finish, with scales all the way round and the head resting on the tail.",
    wear: "A quieter choice than the silver one. Wear it alone or next to a plain band." },

  /* more colours, also shown in The Snap Edit; dummy photos from Pexels, weights are a guess */
  { id: "yellow-stone-necklace", name: "Yellow Stone Necklace", tags: "white wedding", collection: "necklaces", type: "necklace", grams: 28, fixedGrams: 8, detail: "58% 84%", focus: "50% 100%", ...stock("yellow-stone-necklace", 2), colour: true,
    description: "Yellow stones in different shapes run along both sides, joined by small clear stones, with one large drop in the centre. The Yellow Stone Drop Earrings go with it." },
  { id: "yellow-stone-drops", name: "Yellow Stone Drop Earrings", tags: "white wedding", collection: "earrings", type: "drops", grams: 6, detail: "63% 82%", ...stock("yellow-stone-drops", 2), colour: true,
    description: "A square yellow stone at the ear, a small clear row below it and a large yellow drop at the end. They go with the Yellow Stone Necklace." },
  { id: "yellow-stone-ring", name: "Yellow Stone Ring", tags: "engagement", collection: "rings", type: "ring", grams: 2.5, detail: "50% 47%", ...stock("yellow-stone-ring", 2), colour: true,
    description: "One pear-shaped yellow stone on a slim, plain band. Small, bright and easy to wear every day." },
  { id: "purple-stone-necklace", name: "Purple Stone Necklace", tags: "white wedding", collection: "necklaces", type: "necklace", grams: 45, fixedGrams: 10, detail: "53% 58%", ...stock("purple-stone-necklace", 2), colour: true,
    description: "Rows of purple and clear stones on both sides meet at one deep violet-blue stone in the centre. A grand piece for weddings." },
  { id: "purple-stone-drops", name: "Purple Stone Drop Earrings", collection: "earrings", type: "drops", grams: 3, detail: "35% 50%", ...stock("purple-stone-drops", 2), colour: true,
    description: "Small rough purple stones on a fine chain, one below the other. Light on the ear, and they move as you walk." },
  { id: "green-stone-bangles", name: "Green Stone Bangles", tags: "white wedding", collection: "bracelets", type: "bangle", grams: 40, detail: "45% 78%", ...stock("green-stone-bangles", 2), colour: true,
    description: "Wide bangles with rows of small green stones between lace-like borders of clear stones. Shown as a pair; the weight is for one." },
  { id: "red-stone-studs", name: "Red Stone Stud Earrings", collection: "earrings", type: "studs", grams: 2.5, detail: "35% 50%", ...stock("red-stone-studs", 2), colour: true,
    description: "Two pear-shaped red stones, each held by three small round prongs. Simple enough for every day, bright enough for a party." },
  { id: "blue-stone-drops", name: "Blue Stone Drop Earrings", tags: "white flower", collection: "earrings", type: "drops", grams: 12, detail: "30% 68%", ...stock("blue-stone-drops", 2), colour: true,
    description: "Smooth deep blue drops hang from small stars covered in clear stones, with a dark finish between them." },
  { id: "flower-nose-pin", name: "Red Stone Flower Nose Pin", tags: "gold", collection: "earrings", type: "nosePin", grams: 2, detail: "48% 48%", ...stock("flower-nose-pin"), colour: true,
    description: "A round flower with fine rope edges and one red stone in the centre. Shown in a gold-coloured finish.",
    wear: "Tell us on WhatsApp which side you wear it on, and whether your nose is pierced." }
];
