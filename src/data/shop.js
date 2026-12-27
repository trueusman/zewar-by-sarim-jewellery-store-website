/* ------------------------------------------------------------------
   EDIT THIS FILE to change the shop: name, number, photos, products.
   Photos: put them in the "public/images" folder, then write the path,
   e.g. image: "images/ring-1.jpg".
------------------------------------------------------------------- */

/* DUMMY PHOTOS from Unsplash and Pexels, loaded over the internet. Replace every
   dummy("...") and pexels.com link with the client's own photo before the site goes live. */
const dummy = (id, w = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const SHOP = {
  name: "Zewar by Sarim",
  siteUrl: "https://zewar-by-sarim.vercel.app",  // photo links in WhatsApp messages; change with the domain
  logoMark: "images/logo-mark.png",  // silver logo, made for dark backgrounds
  logoText: "images/logo-text.png",
  logoFull: "images/logo-full.png",
  whatsapp: "923001527338",        // international format, no + or 0
  whatsappDisplay: "0300 1527338",
  instagram: "",                   // full link; hidden while empty
  priceText: "DM for price",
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
    { image: "https://images.pexels.com/photos/19647000/pexels-photo-19647000.jpeg?auto=compress&cs=tinysrgb&w=1200", focus: "50% 45%", label: "Necklaces", link: "necklaces" },
    { image: dummy("1596944924616-7b38e7cfac36"), label: "Bracelets", link: "bracelets" },
    { image: dummy("1535632066927-ab7c9ab60908"), label: "Earrings", link: "earrings" },
    { image: dummy("1605100804763-247f67b3557e"), label: "Rings", link: "rings" },
    { image: dummy("1598560917505-59a3ad559071"), label: "Pendants", link: "necklaces" }
  ],
  reviews: []                      // real ones only: { text: "...", name: "..." }
};

export const COLLECTIONS = [
  { id: "necklaces", name: "Necklaces" },
  { id: "earrings",  name: "Earrings" },
  { id: "bracelets", name: "Bracelets & Bangles" },
  { id: "rings",     name: "Rings" },
  { id: "sets",      name: "Locket Sets" }
];

/* collection: one of the ids above      type: "ring" shows the size menu
   isNew / sale / colour: which lists the product also appears in
   mono: true shows a gold-coloured dummy photo in silver tones
   focus: "50% 100%" shows the bottom of a tall photo (optional)
   description: "..." is optional                                     */
export const PRODUCTS = [
  { id: "cushion-pendant", name: "Cushion Pendant Necklace", collection: "necklaces", type: "necklace", focus: "50% 100%", image: dummy("1589128777073-263566ae5e4d"), isNew: true },
  { id: "halo-pendant", name: "Halo Pendant Necklace", collection: "necklaces", type: "necklace", image: dummy("1598560917505-59a3ad559071"), isNew: true },
  { id: "layered-chain", name: "Layered Chain Necklace", collection: "necklaces", type: "necklace", focus: "50% 100%", image: dummy("1635767798638-3e25273a8236"), sale: true, mono: true },
  { id: "crescent-necklace", name: "Crescent Layered Necklace", collection: "necklaces", type: "necklace", image: dummy("1599643478518-a784e5dc4c8f"), mono: true },
  { id: "halo-studs", name: "Halo Stud Earrings", collection: "earrings", type: "earrings", image: dummy("1588444650733-d0767b753fc8"), isNew: true },
  { id: "blue-drops", name: "Blue Stone Drop Earrings", collection: "earrings", type: "earrings", image: dummy("1535632066927-ab7c9ab60908"), colour: true, isNew: true },
  { id: "red-drops", name: "Red Stone Drop Earrings", collection: "earrings", type: "earrings", image: dummy("1629224316810-9d8805b95e76"), colour: true, sale: true },
  { id: "halo-bracelet", name: "Halo Link Bracelet", collection: "bracelets", type: "bracelet", image: dummy("1573408301185-9146fe634ad0"), isNew: true },
  { id: "textured-bangle", name: "Textured Bangle", collection: "bracelets", type: "bracelet", image: dummy("1611591437281-460bfbe1220a"), sale: true, mono: true },
  { id: "chain-bracelets", name: "Chain Bracelet Pair", collection: "bracelets", type: "bracelet", image: dummy("1602173574767-37ac01994b2a"), mono: true },
  { id: "cushion-ring", name: "Cushion Halo Ring", collection: "rings", type: "ring", image: dummy("1586104195538-050b9f74f58e"), isNew: true },
  { id: "solitaire-ring", name: "Solitaire Ring", collection: "rings", type: "ring", image: dummy("1605100804763-247f67b3557e"), sale: true },
  { id: "pink-ring", name: "Pink Stone Ring", collection: "rings", type: "ring", image: dummy("1603561591411-07134e71a2a9"), colour: true, isNew: true },
  { id: "classic-bands", name: "Classic Band Pair", collection: "rings", type: "ring", image: dummy("1622398925373-3f91b1e275f5"), mono: true },
  { id: "bridal-set", name: "Bridal Necklace Set", collection: "sets", type: "set", image: dummy("1601121141461-9d6647bca1ed"), mono: true, sale: true }
];
