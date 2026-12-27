/* ------------------------------------------------------------------
   EDIT THIS FILE to change the shop: name, number, photos, products.
   Photos: put them in the "public/images" folder, then write the path,
   e.g. image: "images/ring-1.jpg".
------------------------------------------------------------------- */

/* DUMMY PHOTOS from Unsplash and Pexels, loaded over the internet. Replace every
   dummy("...") and pexels(...) with the client's own photo before the site goes live. */
const dummy = (id, w = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;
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
     dark: true is for a photo of a piece on a black background: it moves right and fades into the navy */
  heroSlides: [
    { name: "Everyday", image: dummy("1620656798579-1984d9e87df7", 2000), title: ["Silver, worn", "every day"], sub: ["Made to order,", "just for you"], button: "Shop silver", link: "all" },
    { name: "Rings", image: dummy("1605100804763-247f67b3557e", 1800), dark: true, title: ["A ring for", "the big yes"], sub: ["Halos, solitaires", "and coloured stones"], button: "Shop rings", link: "rings" },
    { name: "Bracelets", image: dummy("1573408301185-9146fe634ad0", 1800), dark: true, title: ["Light, held", "at the wrist"], sub: ["Links, chains", "and bangles"], button: "Shop bracelets", link: "bracelets" }
  ],
  leftImage: dummy("1611652022419-a9419f74343d", 1000),                   // two tall photos beside "Made for you"
  rightImage: dummy("1600721391776-b5cd0e0048f9", 1000),
  collarImage: dummy("1506630448388-4e683c67ddb0", 1200),
  gallery: [                       // "Picked for you": first one is the big photo
    { image: pexels(19647000, 1200), focus: "50% 45%", label: "Necklaces", link: "necklaces" },
    { image: dummy("1596944924616-7b38e7cfac36"), label: "Bracelets", link: "bracelets" },
    { image: dummy("1535632066927-ab7c9ab60908"), label: "Earrings", link: "earrings" },
    { image: dummy("1605100804763-247f67b3557e"), label: "Rings", link: "rings" },
    { image: dummy("1598560917505-59a3ad559071"), label: "Pendants", link: "necklaces" }
  ],
  /* customer reviews: real ones only, with the customer's permission. product is the id of the piece (optional)
       { name: "...", city: "...", rating: 5, product: "snake-ring", text: "..." } */
  reviews: []
};

export const COLLECTIONS = [
  { id: "necklaces", name: "Necklaces" },
  { id: "earrings",  name: "Earrings" },
  { id: "bracelets", name: "Bracelets & Bangles" },
  { id: "rings",     name: "Rings" },
  { id: "sets",      name: "Locket Sets" },
  { id: "men",       name: "Men" }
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
  menChain: { label: "Chain length", usual: "22 inch", options: ["18 inch", "20 inch", "22 inch", "24 inch", "26 inch"] },
  menBracelet: { label: "Bracelet length", usual: "8 inch", options: ["7.5 inch", "8 inch", "8.5 inch", "9 inch"] },
  bangle:   { label: "Bangle size", usual: "2.6 / 60 mm", options: ["2.2 / 54 mm", "2.4 / 57 mm", "2.6 / 60 mm", "2.8 / 64 mm", "2.10 / 67 mm"] },
  studs:    { label: "Stud width", usual: "6 mm", options: ["4 mm", "5 mm", "6 mm", "7 mm", "8 mm"] },
  hoops:    { label: "Hoop width", usual: "25 mm", options: ["15 mm", "20 mm", "25 mm", "30 mm", "40 mm", "50 mm"] },
  menHoops: { label: "Hoop width", usual: "22 mm", options: ["16 mm", "18 mm", "20 mm", "22 mm", "25 mm"] },
  drops:    { label: "Earring length", usual: "40 mm", options: ["25 mm", "30 mm", "40 mm", "50 mm", "60 mm"] },
  ring:     { label: "Ring size", usual: ringSizes[14 - 7], options: ringSizes },
  menRing:  { label: "Ring size", usual: ringSizes[22 - 7], options: ringSizes }
};

/* collection: one of the ids above      type: one of the names in SIZES
   isNew / sale / colour: which lists the product also appears in
   "men" pieces only show in Men and in search, never mixed with the others
   mono: true shows a gold-coloured dummy photo in silver tones
   focus: "50% 100%" shows the bottom of a tall photo (optional)
   views: ["images/ring-1-side.jpg", ...] are more photos of the same piece from other angles
   detail: "50% 70%" is the spot the close-up angle shows (optional)
   grams: the weight in the usual size (see SIZES). From similar pieces on other shops, NOT weighed: replace with the client's real weights
   fixedGrams: the part that weighs the same in every size, such as a pendant on a chain (optional)
   description: "..." is optional and goes above the general text
   wear: "..." is the "How to wear it" text (optional)                 */
export const PRODUCTS = [
  { id: "cushion-pendant", name: "Cushion Pendant Necklace", collection: "necklaces", type: "necklace", grams: 4, fixedGrams: 2, detail: "52% 78%", focus: "50% 100%", image: dummy("1589128777073-263566ae5e4d"), views: [dummy("1588444968576-f8fe92ce56fd")], isNew: true },
  { id: "drop-necklace", name: "Crystal Drop Necklace", collection: "necklaces", type: "necklace", grams: 4.5, fixedGrams: 2.5, detail: "48% 55%", image: pexels(7134460), views: [pexels(7134458)], mono: true, isNew: true },
  { id: "curb-chain", name: "Curb Chain Necklace", collection: "men", type: "menChain", grams: 15, image: pexels(16109177), views: [pexels(16109172), pexels(16109170), pexels(16109179)],
    description: "A flat curb chain with close, even links and a small bulldog head that closes on a bone. The clasp is part of the design, so it can sit at the front or the side.",
    wear: "Wear it over a plain T-shirt or inside an open collar. 20 inch sits at the collarbone, 24 inch falls on the chest." },
  { id: "halo-studs", name: "Halo Stud Earrings", collection: "earrings", type: "studs", grams: 2.5, detail: "82% 48%", image: pexels(5370642), views: [pexels(5370644)], isNew: true },
  { id: "blue-studs", name: "Blue Stone Stud Earrings", collection: "earrings", type: "studs", grams: 2.5, detail: "75% 52%", image: pexels(5370701), views: [pexels(5370706)], colour: true, isNew: true },
  { id: "pink-drops", name: "Pink Stone Drop Earrings", collection: "earrings", type: "drops", grams: 3, detail: "75% 45%", image: pexels(11567606), views: [pexels(11567608)], colour: true, sale: true },
  { id: "classic-hoops", name: "Classic Hoop Earrings", collection: "earrings", type: "hoops", grams: 4, image: pexels(12194348), views: [pexels(12194347), pexels(12194345), pexels(12194346)], mono: true, isNew: true },
  { id: "oval-hoops", name: "Oval Hoop Earrings", collection: "earrings", type: "hoops", grams: 4, image: pexels(12194353), views: [pexels(12194352), pexels(12194354), pexels(12194351)], mono: true, sale: true },
  { id: "beaded-bracelet", name: "Beaded Slider Bracelet", collection: "bracelets", type: "bracelet", grams: 6, image: pexels(12194240), views: [pexels(12194241), pexels(12194239), pexels(12194238)], mono: true, isNew: true },
  { id: "engraved-cuff", name: "Engraved Cuff Bangle", collection: "men", type: "bangle", grams: 25, image: pexels(16304544), views: [pexels(16304598), pexels(16304546), pexels(16304537)],
    description: "An open cuff with a leaf pattern engraved along the whole band and one small gold-coloured detail in the centre. The dark finish in the lines makes the pattern stand out.",
    wear: "Slide it on from the side of the wrist, where it is thinnest, then turn it into place. Try not to bend it open and closed often." },
  { id: "rope-bracelet", name: "Rope Chain Bracelet", collection: "bracelets", type: "bracelet", grams: 15, image: pexels(12194337), views: [pexels(12194336), pexels(12194339), pexels(12194335)], mono: true },
  { id: "solitaire-ring", name: "Solitaire Ring", collection: "rings", type: "ring", grams: 2.5, detail: "50% 50%", image: pexels(14466158), views: [pexels(14466157)], sale: true },
  { id: "oval-ring", name: "Oval Stone Ring", collection: "rings", type: "ring", grams: 2.5, detail: "50% 48%", image: pexels(14466168), views: [pexels(14466167)], mono: true, isNew: true },
  { id: "purple-ring", name: "Purple Stone Ring", collection: "rings", type: "ring", grams: 5.5, detail: "48% 45%", image: pexels(21906831), views: [pexels(21906834)], colour: true, isNew: true },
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
  { id: "oxidised-chain", name: "Oxidised Curb Chain", collection: "men", type: "menChain", grams: 15, image: pexels(16124747), views: [pexels(16124746), pexels(16124750), pexels(16124751)],
    description: "Our bulldog and bone curb chain in a dark, oxidised finish. The links look almost black, with silver showing on the edges.",
    wear: "Works well with black and grey. 20 inch sits at the collarbone, 24 inch falls on the chest." },
  { id: "snake-pendant", name: "Snake Pendant Necklace", collection: "men", type: "menChain", grams: 11, fixedGrams: 6, detail: "60% 85%", image: pexels(16109229), views: [pexels(16109189)],
    description: "A coiled snake with a textured body, hanging from a fine ball chain.",
    wear: "Wear it long over a dark shirt, or under a shorter chain for a layered look." },
  { id: "dragon-bracelet", name: "Dragon Bracelet", collection: "men", type: "menBracelet", grams: 37, detail: "52% 25%", image: pexels(39326341), views: [pexels(39326359)],
    description: "A thick woven bracelet that ends in a dragon head, joined by a row of polished beads.",
    wear: "Measure your wrist and add about 1 inch for a comfortable fit. It is heavy, so wear it on its own." },
  { id: "black-snake-ring", name: "Black Snake Ring", collection: "men", type: "menRing", grams: 7, image: pexels(16095157), views: [pexels(16095177), pexels(16095178), pexels(16095162)],
    description: "The snake ring in a deep black finish, with scales all the way round and the head resting on the tail.",
    wear: "A quieter choice than the silver one. Wear it alone or next to a plain band." },
  { id: "cuban-chain", name: "Cuban Link Chain", collection: "men", type: "menChain", grams: 15, image: pexels(16109317), views: [pexels(16109230), pexels(16109239), pexels(16109321)],
    description: "A classic Cuban link chain. The links are close and smooth, so it lies flat and catches the light.",
    wear: "The easiest chain to start with. Wear it alone, or add a pendant on a longer chain." },
  { id: "spine-pendant", name: "Spine Pendant Necklace", collection: "men", type: "menChain", grams: 13, fixedGrams: 7, image: pexels(15955366), views: [pexels(15955365), pexels(15955368), pexels(15955362)],
    description: "A curved spine made of separate ridged sections, on a ball chain. The dark finish shows the shape of each one.",
    wear: "Hang it long, around 24 inch, so the whole pendant shows on the chest." },
  { id: "octopus-pendant", name: "Octopus Pendant Necklace", collection: "men", type: "menChain", grams: 20, fixedGrams: 14, image: pexels(15650521), views: [pexels(15650530), pexels(15650529), pexels(15650528)],
    description: "Curled octopus arms hanging from a fine ball chain, with the same detail as our Octopus Ring.",
    wear: "Wear it at 20 to 22 inch over a plain shirt, or with the ring as a pair." },
  { id: "snake-hoops", name: "Snake Hoop Earrings", collection: "men", type: "menHoops", grams: 5, detail: "42% 58%", image: pexels(15799470), views: [pexels(15799473), pexels(15799484), pexels(15799483)],
    description: "Small hoops shaped like a snake, with scales along the body and the head meeting the tail.",
    wear: "They sit close to the ear. Wear one or both." },
  { id: "layered-chains", name: "Layered Chain Set", collection: "men", type: "menChain", grams: 30, detail: "50% 45%", image: pexels(16109228), views: [pexels(16109235), pexels(16109300)],
    description: "Two chains worn together: a curb chain on top and a longer ball chain below.",
    wear: "The length you choose is for the shorter chain. Tell us on WhatsApp if you want a different gap between the two." }
];
