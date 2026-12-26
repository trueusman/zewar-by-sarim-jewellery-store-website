import { SHOP, COLLECTIONS } from "../data/shop.js";
import { external, inCollection, waLink } from "../utils.js";
import { WhatsAppIcon } from "../components/Icons.jsx";
import ProductCard from "../components/ProductCard.jsx";
import ProductImage from "../components/ProductImage.jsx";
import ProductSlider from "../components/ProductSlider.jsx";
import SectionHead from "../components/SectionHead.jsx";

/* one photo per collection, without repeating a product where possible */
function collectionTiles() {
  const used = new Set();
  return [...COLLECTIONS, { id: "new", name: "New Arrivals" }, { id: "sale", name: "Monthly Sale" }, { id: "all", name: "Shop All" }]
    .map(collection => {
      const list = inCollection(collection.id);
      const product = list.find(p => !used.has(p.id)) ?? list[0];
      if (product) used.add(product.id);
      return { ...collection, product };
    })
    .filter(tile => tile.product);
}
const TILES = collectionTiles();

const Hero = () => (
  <section className="hero">
    <div className="hero-art photo"><img src={SHOP.heroImage} alt="" /></div>
    <div className="hero-copy">
      <h1>Silver, worn<br />every day</h1>
      <p className="sub">Made to order,<br />just for you</p>
      <small>Rings · Earrings · Necklaces · Bracelets</small>
      <a className="btn light" href="#/c/all">Shop silver</a>
    </div>
  </section>
);

const Collections = () => (
  <section className="wrap">
    <SectionHead title="Shop by collection" />
    <div className="grid">
      {TILES.map(({ id, name, product }) => (
        <a key={id} className="tile" href={`#/c/${id}`}>
          <div className="pic"><ProductImage product={product} /></div>
          <span>{name}<i>→</i></span>
        </a>
      ))}
    </div>
  </section>
);

const Gallery = () => (
  <section className="wrap">
    <SectionHead title="Picked for you" />
    <div className="mosaic">
      {SHOP.gallery.map(({ image, label, link }) => (
        <a key={label} href={`#/c/${link}`}><img src={image} alt="" loading="lazy" /><span>{label}</span></a>
      ))}
    </div>
  </section>
);

const ColourEdit = () => (
  <section className="dark-bg edit">
    <div>
      <h2>The Colour edit</h2>
      <p>Blue, pink and red stones, for the days that need a little more.</p>
      <a className="btn line" href="#/c/colour">View the edit</a>
    </div>
    <div className="edit-items">
      {inCollection("colour").slice(0, 3).map(p => <ProductCard key={p.id} product={p} />)}
    </div>
  </section>
);

const MessageUs = () => (
  <section className="trio">
    <div className="side"><img src={SHOP.leftImage} alt="" loading="lazy" /></div>
    <div className="dark-bg mid">
      <p className="script">with elegance</p>
      <h2>Found something<br />you love?</h2>
      <p>Send us the piece on WhatsApp and we will share the price, sizes and delivery details.</p>
      <a className="btn light" href={waLink("Hi! I would like to know more about your jewellery.")} {...external}><WhatsAppIcon />Message us</a>
    </div>
    <div className="side"><img src={SHOP.rightImage} alt="" loading="lazy" /></div>
  </section>
);

const CustomDesign = () => (
  <section className="duo">
    <div className="side"><img src={SHOP.collarImage} alt="" loading="lazy" /></div>
    <div className="dark-bg">
      <h2>Have a design in mind?</h2>
      <p>Share a photo or an idea with us. We will tell you what is possible before anything is made.</p>
      <a className="btn line" href={waLink("Hi! I have a custom design in mind.")} {...external}><WhatsAppIcon />Ask about a custom piece</a>
    </div>
  </section>
);

const Reviews = () => (
  <section className="wrap">
    <SectionHead title="What our customers say" />
    <div className="reviews">
      {SHOP.reviews.map(({ text, name }) => (
        <blockquote key={name + text}><b role="img" aria-label="5 stars">★★★★★</b><p>“{text}”</p><cite>{name}</cite></blockquote>
      ))}
    </div>
  </section>
);

export default function Home() {
  return (
    <>
      <Hero />
      <Collections />
      <Gallery />
      <ProductSlider title="New Arrivals" collection="new" />
      <ColourEdit />
      <ProductSlider title="Monthly Sale" collection="sale" />
      <MessageUs />
      <CustomDesign />
      {SHOP.reviews.length > 0 && <Reviews />}
    </>
  );
}
