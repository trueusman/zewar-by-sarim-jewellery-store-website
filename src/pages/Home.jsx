/* / : the homepage. The order of its sections is at the end of this file */
import { SHOP, COLLECTIONS } from "../data/shop.js";
import { useDrift } from "../effects/drift.js";
import { inCollection } from "../lib/utils.js";
import { WhatsAppIcon } from "../components/Icons.jsx";
import CustomDesign from "../components/CustomDesign.jsx";
import Gallery from "../components/Gallery.jsx";
import Hero from "../components/Hero.jsx";
import Perks from "../components/Perks.jsx";
import ProductCard from "../components/ProductCard.jsx";
import ProductImage from "../components/ProductImage.jsx";
import ProductSlider from "../components/ProductSlider.jsx";
import Reel from "../components/Reel.jsx";
import Reviews from "../components/Reviews.jsx";
import SectionHead from "../components/SectionHead.jsx";
import Stones from "../components/Stones.jsx";
import WhatsAppLink from "../components/WhatsAppLink.jsx";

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

/* the row is repeated so it is always wider than the screen; the copies are hidden from screen readers */
const Collections = () => {
  const { stage, paused, toggle } = useDrift({ pace: 38, gap: 26, fromLeft: true });
  return (
    <section className="wrap">
      <SectionHead title="Shop by collection"><button type="button" onClick={toggle}>{paused ? "Play" : "Pause"}</button></SectionHead>
      <div className="rounds" ref={stage}>
        {[0, 1, 2].flatMap(copy => TILES.map(({ id, name, product }) => (
          <a key={id + copy} href={`/c/${id}`} aria-hidden={copy > 0 || undefined} tabIndex={copy > 0 ? -1 : undefined}>
            <div>
              <div className="pic"><ProductImage product={product} /></div>
              <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="49.5" pathLength="1" /></svg>
            </div>
            <span>{name}</span>
          </a>
        )))}
      </div>
    </section>
  );
};

const ColourEdit = () => inCollection("colour").length > 0 && (
  <section className="dark-bg edit">
    <div>
      <h2>The Colour edit</h2>
      <p>Blue, green, pink and purple stones, for the days that need a little more.</p>
      <Stones />
      <a className="btn line" href="/c/colour">View the edit</a>
    </div>
    <div className="edit-items">
      {inCollection("colour").slice(0, 3).map(p => <ProductCard key={p.id} product={p} />)}
    </div>
  </section>
);

/* the way into The Snap Edit, which is a page of its own */
const SnapDoor = () => (
  <a className="snap-door" href="/snap">
    <img src="/images/snap/s/hand0.webp" alt="" loading="lazy" width="380" height="535" />
    <span><b>{SHOP.snap.title}</b>Five stones, one glove, one snap.<i className="btn line">Start</i></span>
  </a>
);

const MessageUs = () => (
  <section className="trio">
    <div className="side"><img src={SHOP.leftImage} alt="" loading="lazy" /></div>
    <div className="dark-bg mid">
      <p className="script">with elegance</p>
      <h2>Found something<br />you love?</h2>
      <p>Send us the piece on WhatsApp and we will share the price, sizes and delivery details.</p>
      <WhatsAppLink className="btn light" text="Hi! I would like to know more about your jewellery."><WhatsAppIcon />Message us</WhatsAppLink>
    </div>
    <div className="side"><img src={SHOP.rightImage} alt="" loading="lazy" /></div>
  </section>
);

export default function Home() {
  return (
    <>
      <Hero />
      <Collections />
      <Gallery />
      <SnapDoor />
      <ProductSlider title="New Arrivals" collection="new" />
      <ProductSlider title="For Men" collection="men" />
      <ColourEdit />
      <ProductSlider title="Monthly Sale" collection="sale" />
      <Reel />
      <MessageUs />
      <Perks />
      <CustomDesign />
      <Reviews />
    </>
  );
}
