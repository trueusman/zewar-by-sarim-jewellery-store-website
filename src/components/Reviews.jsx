import { useEffect, useRef, useState } from "react";
import { SHOP } from "../data/shop.js";
import { useDrift } from "../effects/drift.js";
import { external, findProduct, waLink } from "../lib/utils.js";
import { WhatsAppIcon } from "./Icons.jsx";
import GoogleReviews from "./GoogleReviews.jsx";
import ProductImage from "./ProductImage.jsx";
import SectionHead from "./SectionHead.jsx";
import SlidingTitle from "./SlidingTitle.jsx";

/* Made-up reviews and names, only to see the design while working on the site (npm run dev).
   The live site never shows them: it only shows the real ones in SHOP.reviews. */
const SAMPLES = import.meta.env.DEV ? [
  { rating: 5, product: "solitaire-ring", name: "Ayesha K.", city: "Karachi", text: "I was not sure about my size, so they helped me on WhatsApp first. The ring fits perfectly and the stone catches the light beautifully." },
  { rating: 5, product: "snake-ring", name: "Hamza R.", city: "Karachi", text: "Heavier than I expected, in a good way. The detail on the scales is really clean." },
  { rating: 4, product: "flower-set", name: "Maryam S.", city: "Karachi", text: "Bought it for my sister's nikah. The set looked lovely with her dress. Delivery took a little longer than I hoped, but they kept me updated." },
  { rating: 5, product: "curb-bracelet", name: "Bilal A.", city: "Karachi", text: "Simple, solid and sits flat. I wear it every day." },
  { rating: 5, product: "blue-studs", name: "Zainab M.", city: "Karachi", text: "Small but they sparkle. A gift for my mother and she has not taken them off." },
  { rating: 4, product: "beaded-bracelet", name: "Hira T.", city: "Karachi", text: "The slider makes it easy to adjust. I would love a slightly thicker version too." }
].map(review => ({ ...review, sample: true })) : [];

const ASK = waLink("Hi! I would like to leave a review.\n\nPiece:\nStars out of 5:\nMy review:\nName and city to show:");

const Stars = ({ rating }) => (
  <p className="stars" role="img" aria-label={`${rating} out of 5 stars`}>
    {[1, 2, 3, 4, 5].map(n => <span key={n} className={n > rating ? "off" : undefined}>★</span>)}
  </p>
);

const Review = ({ text, name, city, rating, sample, product: id, copy, open, onToggle }) => {
  const product = findProduct(id);
  const words = useRef();
  const [long, setLong] = useState(false);

  /* "Read more" is only there when the text does not fit in the closed card */
  useEffect(() => {
    if (open) return;
    const el = words.current;
    const size = new ResizeObserver(() => setLong(el.scrollHeight > el.clientHeight + 2));
    size.observe(el);
    return () => size.disconnect();
  }, [open]);

  return (
    <figure className="review" aria-hidden={copy || undefined}>
      <Stars rating={rating} />
      {sample && <span className="tag">Sample</span>}
      <div className="words">
        <blockquote ref={words} className={open ? undefined : "short"}>{text}</blockquote>
        {long && <button type="button" aria-expanded={open} tabIndex={copy ? -1 : undefined} onClick={onToggle}>{open ? "Read less" : "Read more"}</button>}
      </div>
      <figcaption>
        {product && <a className="pic" href={`/p/${id}`} aria-label={product.name} tabIndex={copy ? -1 : undefined}><ProductImage product={product} /></a>}
        <div>
          <cite>{name}</cite>
          <span>{[city, product?.name].filter(Boolean).join(", ")}</span>
        </div>
      </figcaption>
    </figure>
  );
};

const Score = ({ reviews }) => (
  <span className="score">{(reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)} out of 5, from {reviews.length} reviews</span>
);

/* The cards move to the right, leave on that side and come back in from the left.
   They are repeated so the row is wider than any screen; the copies are hidden from screen readers. */
const MovingReviews = ({ reviews }) => {
  const [open, setOpen] = useState("");  // one review at a time, and the row waits while it is read
  const { stage, paused, toggle, slide } = useDrift({ pace: 42, gap: 20, fromLeft: true, item: ".review", hold: open !== "" });
  const go = direction => { setOpen(""); slide(direction); };
  const copies = Array.from({ length: Math.max(2, Math.ceil(12 / reviews.length)) }, (_, i) => i);
  return (
    <>
      <SectionHead title="Customer reviews">
        <div className="review-tools"><Score reviews={reviews} /><button type="button" onClick={toggle}>{paused ? "Play" : "Pause"}</button></div>
      </SectionHead>
      <div className="review-row">
        <button type="button" className="arrow prev" aria-label="Previous review" onClick={() => go(1)}>‹</button>
        <div className="reviews moving" ref={stage}>
          {copies.flatMap(copy => reviews.map((review, i) => {
            const key = `${copy}-${i}`;
            return <Review key={key} {...review} copy={copy > 0} open={open === key} onToggle={() => setOpen(open === key ? "" : key)} />;
          }))}
        </div>
        <button type="button" className="arrow next" aria-label="Next review" onClick={() => go(-1)}>›</button>
      </div>
    </>
  );
};

const FewReviews = ({ reviews }) => {
  const [open, setOpen] = useState(-1);
  return (
    <>
      <SectionHead title="Customer reviews" />
      {reviews.length > 0 && <div className="reviews">
        {reviews.map((review, i) => <Review key={i} {...review} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />)}
      </div>}
    </>
  );
};

export default function Reviews() {
  const reviews = SHOP.reviews.length > 0 ? SHOP.reviews : SAMPLES;
  const google = Boolean(SHOP.googleWidget);
  const ask = (
    <div className="review-ask">
      <div>
        <h3>Bought a piece from us?</h3>
        <p>{SHOP.googleReview ? "Tell others how it looks and feels, or read what customers say on Google." : "Tell us how it looks and feels. With your permission, we will share your words here."}</p>
      </div>
      {SHOP.googleReview
        ? <div className="review-links">
            <a className="btn dark" href={SHOP.googleReview} {...external}>Review us on Google</a>
            <a href={SHOP.googleReviews} {...external}>Read our Google reviews</a>
          </div>
        : <a className="btn wabtn" href={ASK} {...external}><WhatsAppIcon />Write a review</a>}
    </div>
  );
  return (
    <section className="wrap">
      {google
        ? <><SlidingTitle title="Customer reviews" /><GoogleReviews />{ask}</>
        : <>{reviews.length >= 3 ? <MovingReviews reviews={reviews} /> : <FewReviews reviews={reviews} />}{ask}</>}
    </section>
  );
}
