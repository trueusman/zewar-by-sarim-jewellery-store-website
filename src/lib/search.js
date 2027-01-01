import { PRODUCTS, NEW_ARRIVALS } from "../data/shop.js";

/* EDIT HERE to add search words. Each line is one meaning: every word on it finds the same pieces.
   English and Roman Urdu; plurals and small spelling mistakes are handled below. */
const WORDS = {
  men: "men man mens male gent gents gentleman gentlemen boy guy him his mard mardana mardon mardo aadmi admi larka larke larkon larko ladka ladke husband shohar bhai father abu groom dulha",
  women: "women woman womens female lady ladies ladis ladiez girl gurl her hers khawateen khwateen aurat aurton zanana zanani larki larkiyan larkiyon ladki ladkiyan wife biwi begum behen sister mother ammi mom bride",
  ring: "ring rign rng angoothi anguthi angothi angoothiyan anguthiyan anghoti angothiyan ungli finger challa chhalla chala",
  necklace: "necklace neckless necless nackless necklas neklace neckpiece haar har mala guluband gulband galay gale gala neck",
  chain: "chain chane chian chen zanjeer zanjir janjeer",
  pendant: "pendant pendent pendet locket loket lockit lokit laket taweez",
  earring: "earring earing eirring eiring airring erring jhumka jhumki jhumke jhumkay jumka jumki bali baliyan baaliyan baali bala top topas kante kanta bunde bunda aweeze awezay kaan ear eir",
  stud: "stud",
  hoop: "hoop",
  nosepin: "nosepin nose pin nath nathli nathni koka laung naak",
  bracelet: "bracelet braclet braslet bracelate brecelet braslate bracket breslet bangle bangel cuff kara karra karay kada kangan kangna choori churi chori chooriyan churiyan kalai wrist hand haath hath",
  set: "set jora jori matching bridal dulhan barat walima",
  stone: "stone gem gemstone crystal cristal diamond dimond daimond zircon zirconia zarkon zircone cz nagina nageena nag pathar patthar heera heere hira moissanite sparkle shiny",
  blue: "blue blu neela neeli neelay nila sapphire safire neelam firoza feroza turquoise",
  red: "red laal lal surkh aqeeq aqiq akik agate yaqoot ruby marjan",
  yellow: "yellow peela peeli zard pukhraj",
  white: "white safed safaid sufaid moonstone opal",
  light: "light halka halke halki sky pastel jade",
  green: "green hara hari haray sabz emerald zamurd zamurrud zamarud panna",
  pink: "pink gulabi rose",
  purple: "purple jamni jamuni amethyst violet lavender",
  black: "black blak kala kali kaala kaali kalay siyah oxidised oxidized dark",
  gold: "gold golden goldan sona sone sonay sunehri sunehra sunehray",
  silver: "silver silvar silwer chandi chaandi 925 sterling jewellery jewelry jewelery jewellry jewlery zewar zevar zewrat zewarat",
  flower: "flower flowar phool phul floral",
  leaf: "leaf leave vine patta patti pattay bel",
  snake: "snake snak saanp sanp naag cobra serpent",
  turkish: "turkish turki turky turkey turk ottoman osmani usmani sultan istanbul",
  pearl: "pearl moti motiyon",
  sword: "sword talwar talwaar zulfiqar",
  dragon: "dragon dragan azdaha ajdaha",
  octopus: "octopus octopas",
  curb: "curb cuban",
  engagement: "engagement engagment wedding weding mangni mangani nikah nikkah shadi shaadi proposal propose solitaire",
  new: "new latest naya nayi naye nai arrival trending",
  sale: "sale discount offer sasta sasti cheap deal",
  /* not in the shop: listed so that a search says "not available" instead of guessing another word */
  anklet: "anklet anklate payal paayal pazeb pajeb toe bichiya",
  tikka: "tikka teeka maang matha jhoomar bindiya",
  brooch: "brooch broach",
  cufflink: "cufflink",
  watch: "watch ghari ghadi"
};

/* words that say nothing about the piece */
const FILLER = new Set(("a an the for of in on with and or to my me i want need show buy please some any design " +
  "hai hain he ho koi kuch bhi chaiye chahye chaye de batao dikhaen please plz pls pics pic picture photo image piece pieces item khareedna lena " +
  "mujhe muje mera meri hum apna wear best good nice beautiful stylish simple khoobsurat acha achi " +
  "ka ke ki ko wala wali wale walay waali mein main me se aur ya liye chahiye dikhao dikha do hai price rate kitne").split(" "));

const single = word => word.length > 3 && word.endsWith("s") && !word.endsWith("ss") ? word.slice(0, -1) : word;
const split = text => text.toLowerCase()
  .replace(/['’]/g, "")
  .split(/[^a-z0-9]+/).filter(Boolean);

/* "eir rings", "ear men rings", "rings for ears": an ear word and a ring word together mean earrings */
const EAR = /^(ears?|eirs?|air|ier|iar|aer|kaan)$/, RINGS = /^(rings?|rigns?|rngs?)$/;
const joinEar = words => words.some(word => EAR.test(word)) && words.some(word => RINGS.test(word))
  ? words.filter(word => !EAR.test(word)).map(word => RINGS.test(word) ? "earrings" : word)
  : words;

/* what each kind of product is, whatever its name says */
const KIND = {
  necklace: "necklace chain", set: "set necklace earring pendant",
  bracelet: "bracelet", menBracelet: "bracelet", bangle: "bracelet",
  studs: "earring stud", hoops: "earring hoop", drops: "earring drop",
  ring: "ring", menRing: "ring", nosePin: "nosepin", other: "other"
};

const kindsOf = ({ type }) => (KIND[type] ?? KIND.other).split(" ");

/* how a kind is written in "We do not keep earrings for men" */
const PLURAL = { ring: "rings", necklace: "necklaces", chain: "neck chains", pendant: "lockets", earring: "earrings", stud: "earrings", nosepin: "nose pins", hoop: "earrings", drop: "earrings", bracelet: "bracelets", set: "sets" };
const KINDS = new Set(Object.values(KIND).join(" ").split(" "));

const meanings = new Map();  // word -> its meanings
const learn = (word, meaning) => meanings.set(word, (meanings.get(word) ?? new Set()).add(meaning));
for (const [meaning, words] of Object.entries(WORDS)) for (const word of words.split(" ")) learn(single(word), meaning);

const INDEX = PRODUCTS.map(product => {
  const name = split(product.name).map(single);
  const facts = new Set([
    ...kindsOf(product), "silver",
    product.collection === "men" ? "men" : "women",
    ...(product.type === "set" ? ["engagement"] : []),
    ...(product.isNew || NEW_ARRIVALS.includes(product.id) ? ["new"] : []), ...(product.sale ? ["sale"] : []),
    ...(product.tags ?? "").split(" ").filter(Boolean)
  ]);
  for (const word of name) for (const meaning of meanings.get(word) ?? [word]) facts.add(meaning);
  if (facts.has("bracelet")) facts.delete("chain");  // a "Curb Chain Bracelet" is not a chain for the neck
  return { product, name, facts, kind: kindsOf(product)[0] };
});
for (const { name } of INDEX) for (const word of name) if (!meanings.has(word)) learn(word, word);

/* how many letters are different, added, missing or swapped */
function distance(a, b) {
  const rows = [Array.from({ length: b.length + 1 }, (_, j) => j)];
  for (let i = 1; i <= a.length; i++) {
    rows[i] = [i];
    for (let j = 1; j <= b.length; j++) {
      const same = a[i - 1] === b[j - 1];
      rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + (same ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) rows[i][j] = Math.min(rows[i][j], rows[i - 2][j - 2] + 1);
    }
  }
  return rows[a.length][b.length];
}

/* the meanings of one typed word: the word itself, then words that start with it, then near spellings */
function understand(typed) {
  const exact = meanings.get(single(typed));
  if (exact) return exact;
  const collect = test => {
    const found = new Set();
    for (const [word, list] of meanings) if (test(word)) list.forEach(meaning => found.add(meaning));
    return found;
  };
  if (typed.length >= 2) {
    const started = collect(word => word.startsWith(typed));
    if (started.size) return started;
  }
  if (typed.length < 4) return new Set();
  const word = single(typed);
  for (let slips = 1; slips <= (word.length >= 7 ? 2 : 1); slips++) {
    const near = collect(known => known.length >= 4 && distance(word, known) <= slips);
    if (near.size) return near;
  }
  return new Set();
}

/* exact: every word fits. Otherwise the shop does not have it, and items are only close pieces of the same kind:
   "men blue ring" gives the men's rings, "men earrings" gives nothing. */
export function searchProducts(query) {
  const typed = joinEar(split(query)).filter(word => !FILLER.has(word));
  if (!typed.length) return { items: PRODUCTS, exact: true };
  let wanted = typed.map(understand).filter(list => list.size);  // unknown words are left out
  if (wanted.some(list => list.has("bracelet"))) wanted = wanted.filter(list => !(list.size === 1 && list.has("chain")));
  if (wanted.some(list => list.has("nosepin"))) wanted = wanted.filter(list => !(list.size === 1 && list.has("ring")));  // "nose ring"
  if (!wanted.length) return { items: [], exact: false };

  /* "men" and "ladies" are never mixed, even when nothing fits every word */
  const only = ["men", "women"].filter(who => wanted.some(list => list.size === 1 && list.has(who)));
  const scored = INDEX.filter(({ facts }) => only.every(who => facts.has(who)) || only.length > 1).map(({ product, name, facts, kind }) => ({
    product, facts,
    fits: wanted.filter(list => [...list].some(meaning => facts.has(meaning))).length,
    order: (facts.has("women") ? 5 : 0) + (wanted.some(list => list.has(kind)) ? 10 : 0) + typed.filter(word => name.includes(single(word))).length
  }));
  const best = Math.max(0, ...scored.map(item => item.fits));
  const exact = best === wanted.length;
  const kinds = wanted.filter(list => [...list].some(meaning => KINDS.has(meaning)));
  const sameKind = ({ facts }) => kinds.length > 0 && kinds.every(list => [...list].some(meaning => facts.has(meaning)));

  /* "men earrings" has nothing, but the same search for ladies does: offer that one */
  let other;
  if (!exact && only.length === 1) {
    const who = only[0] === "men" ? "women" : "men";
    const isWho = list => list.size === 1 && list.has(only[0]);
    const rest = wanted.filter(list => !isWho(list));
    const count = INDEX.filter(({ facts }) => facts.has(who) && rest.every(list => [...list].some(meaning => facts.has(meaning)))).length;
    const label = who === "men" ? "men" : "ladies";
    /* named only when that whole kind is missing: "men blue ring" must not say there are no rings for men */
    const missing = rest.map(list => list.size === 1 && [...list][0]).filter(kind => PLURAL[kind] && !INDEX.some(({ facts }) => facts.has(only[0]) && facts.has(kind)));
    if (count) other = { label, count, missing: [...new Set(missing.map(kind => PLURAL[kind]))].join(" or "), not: only[0] === "men" ? "men" : "ladies", query: [label, ...typed.filter(word => !isWho(understand(word)))].join(" ") };
  }

  return {
    other,
    items: scored.filter(item => item.fits === best && (exact || sameKind(item))).sort((a, b) => b.order - a.order).map(item => item.product),
    exact
  };
}
