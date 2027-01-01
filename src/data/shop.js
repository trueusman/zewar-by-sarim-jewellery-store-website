/* ------------------------------------------------------------------
   EDIT THIS FILE to change the shop: name, number, photos, collections.
   The pieces are changed in the admin panel (zewar-admin), not here.
   Photos: put them in the "public/images" folder, then write the path,
   e.g. image: "/images/ring-1.jpg".
------------------------------------------------------------------- */
import { dummy, pexels } from "./photos.js";

/* The pieces come from Sarim's panel: tools/pieces.mjs writes pieces.js before every start and build */
import { NEW_ARRIVALS, PRODUCTS } from "./pieces.js";
export { NEW_ARRIVALS, PRODUCTS };


export const SHOP = {
  name: "Zewar by Sarim",
  siteUrl: "https://zewar-by-sarim.vercel.app",  // the address of the site, without / at the end. Change it when the domain works
  onGoogle: false,                 // true lets Google show the site. Turn it on when the photos and weights are the real ones
  about: "Silver necklaces, earrings, bracelets, rings and locket sets from Saddar, Karachi. Made to order. Message us on WhatsApp for the price.",  // the text under our name in Google
  shareImage: "/images/products/vine-set-1.jpg",  // the photo WhatsApp shows with a link to the site
  logoMark: "/images/logo-mark.png",  // silver logo, made for dark backgrounds
  logoText: "/images/logo-text.png",
  logoFull: "/images/logo-full.png",
  whatsapp: "923001527338",        // international format, no + or 0
  whatsappDisplay: "0300 1527338",
  email: "zewarbysarim@gmail.com",  // hidden while empty
  /* same details as the Google Business profile; each one is hidden while empty */
  address: "Workshop, Anum Center, Saddar, Karachi",
  hours: ["Monday to Thursday, 11 am to 9 pm", "Friday, 3 pm to 9 pm", "Saturday, 11 am to 9 pm", "Sunday closed"],
  hoursForGoogle: ["Mo-Th 11:00-21:00", "Fr 15:00-21:00", "Sa 11:00-21:00"],  // the same hours in the form Google reads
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
  /* THE SNAP EDIT, a page of its own (/snap): five stones, a glove and the pieces that come up at the snap.
     image: a file in public/images/snap/p. link: the product it opens. Without a link the piece is shown only here
     (licence-free stock photos from Pexels, not Sarim's own work) and a click asks for one like it on WhatsApp.
     The order is one row for each kind, one column for each stone: blue, red, green, purple, yellow */
  snap: {
    title: "The Snap Edit",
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
      { image: "/images/products/vine-set-1.jpg", focus: "50% 55%", closed: "50%", label: "Full set" },
      { image: "/images/products/vine-set-2.jpg", focus: "50% 50%", closed: "50%", label: "Necklace" },
      { image: "/images/products/vine-ring-1.jpg", focus: "50% 50%", closed: "53%", label: "Ring", link: "vine-ring" },
      { image: "/images/products/vine-set-3.jpg", focus: "50% 55%", closed: "46%", label: "Earrings" }
    ] },
    { id: "black-stone-set", name: "Black stone", photos: [
      { image: pexels(20719544), focus: "50% 62%", closed: "47%", label: "Full set" },
      { image: "/images/dummy/black-stone-set-necklace.jpg", focus: "50% 50%", closed: "52%", label: "Necklace" },
      { image: "/images/dummy/black-stone-set-earrings.jpg", focus: "50% 50%", closed: "80%", label: "Earrings" },
      { image: "/images/dummy/black-stone-set-tikka.jpg", focus: "50% 40%", closed: "72%", label: "Maang tikka" }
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

/* note: a line under the title of that page (optional)
   title, about: what Google shows for that page. Use the words customers type, and only say what is true */
const ALL = [
  { id: "necklaces", name: "Necklaces", title: "Silver Necklaces in Karachi, Turkish and Stone",
    note: "Turkish, pearl and stone necklaces in silver. Choose the chain length you like.",
    about: "Silver necklaces (chandi ke haar) in Karachi: Turkish designs, pearls, and green, blue, red and yellow stones. Message us on WhatsApp for the price." },
  { id: "earrings", name: "Earrings", title: "Silver Earrings in Karachi, Studs, Hoops and Drops",
    note: "Studs, hoops and drops in silver, for every day and for weddings.",
    about: "Silver earrings (chandi ki baliyan) in Karachi: studs, hoops and stone drops for every day and for weddings. Message us on WhatsApp for the price." },
  { id: "bracelets", name: "Bracelets & Bangles", title: "Silver Bracelets and Bangles in Karachi",
    note: "Chain bracelets, stone bracelets, bangles and karas in silver.",
    about: "Silver bracelets, bangles (churiyan) and karas for ladies in Karachi, plain and with stones. Message us on WhatsApp for the price." },
  { id: "rings", name: "Rings", title: "Silver Rings for Ladies in Karachi",
    note: "Solitaires, halos, bands and coloured stones in silver, in your size.",
    about: "Silver rings (chandi ki angoothi) for ladies in Karachi: solitaires, bands, and blue, green, purple and yellow stones, in your size. WhatsApp for the price." },
  { id: "sets", name: "Locket Sets", title: "Silver Locket Sets in Karachi",
    note: "A locket with matching earrings, in silver.",
    about: "Silver locket sets with matching earrings in Karachi, plain and with blue, black and clear stones. Message us on WhatsApp for the price." },
  { id: "men", name: "Men", title: "Silver Rings and Bracelets for Men in Karachi",
    note: "Rings and bracelets for men. We do not keep earrings, neck chains or lockets for men.",
    about: "Silver rings for men (mardana chandi ki angoothi) in Karachi with red, blue, green and black stones, and bracelets. Message us on WhatsApp for the price." },
  { id: "other", name: "Other", title: "More Silver Jewellery in Karachi",
    note: "More pieces in silver that do not fit in our other collections.",
    about: "More silver jewellery (chandi ke zewar) from our workshop in Saddar, Karachi, next to our rings, necklaces, earrings and bracelets. WhatsApp for the price." }
];
/* a collection without pieces is not shown anywhere */
export const COLLECTIONS = ALL.filter(c => PRODUCTS.some(p => p.collection === c.id));

/* the lists that collect pieces from more than one collection */
export const LISTS = [
  { id: "all", name: "Shop All", title: "All Silver Jewellery, Karachi", about: "All our silver jewellery in one place: rings, necklaces, earrings, bracelets, bangles and locket sets from Saddar, Karachi. WhatsApp for the price." },
  { id: "new", name: "New Arrivals", title: "New Silver Jewellery in Karachi", about: "The newest silver rings, necklaces, earrings, bracelets and locket sets from our workshop in Saddar, Karachi. WhatsApp for the price." },
  { id: "sale", name: "Monthly Sale", title: "Silver Jewellery on Sale in Karachi", about: "This month's sale pieces in silver, from our workshop in Saddar, Karachi. Message us on WhatsApp for the price." },
  { id: "colour", name: "The Colour edit", title: "Silver Jewellery with Coloured Stones, Karachi", about: "Silver rings, necklaces and earrings with blue, red, green, purple and yellow stones, from Saddar, Karachi. WhatsApp for the price." }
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
