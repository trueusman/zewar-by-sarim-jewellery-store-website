import { useContext } from "react";
import { Prize } from "../game.js";
import { COLLECTIONS, SHOP } from "../data/shop.js";
import { external } from "../utils.js";
import { WhatsAppIcon } from "./Icons.jsx";
import WhatsAppLink from "./WhatsAppLink.jsx";

const STEPS = [
  ["Choose", "Browse the collection and add the pieces you like."],
  ["Message", "Send your list to us on WhatsApp in one tap."],
  ["Confirm", "We share the price, sizes and delivery details."],
  ["Custom", "Want something different? Send us your idea."]
];
const SHOP_LINKS = [["c/all", "Shop All"], ["c/new", "New Arrivals"], ["c/sale", "Monthly Sale"], ["c/colour", "The Colour edit"], ["saved", "Saved"], ["search", "Search"]];

/* the star of the logo */
const Star = () => <svg viewBox="0 0 34 34" aria-hidden="true"><path d="M7 7h20v20H7zM17 2.9 31.1 17 17 31.1 2.9 17z" /></svg>;

const Links = ({ title, links }) => (
  <nav aria-label={title}>
    <h3>{title}</h3>
    {links.map(([to, name]) => <a key={to} href={`#/${to}`}>{name}</a>)}
  </nav>
);

export default function Footer({ onPlay }) {
  const prize = useContext(Prize);
  return (
    <footer>
      <div className="promise">
        <h2>How it works</h2>
        <div>{STEPS.map(([title, text]) => <div key={title}><Star /><h3>{title}</h3><p>{text}</p></div>)}</div>
      </div>
      <div className="foot">
        <div className="foot-brand">
          <a href="#/"><img src={SHOP.logoFull} alt={`${SHOP.name}, home`} /></a>
          <p>Silver jewellery, made to order in Karachi.</p>
          {onPlay && <button className="btn line" onClick={onPlay}>{prize ? `Your ${prize.percent}% discount` : "Crack the stone"}</button>}
        </div>
        <Links title="Shop" links={SHOP_LINKS} />
        <Links title="Collections" links={COLLECTIONS.map(({ id, name }) => [`c/${id}`, name])} />
        <div className="foot-visit">
          <h3>Talk to us</h3>
          <WhatsAppLink className="foot-number" text="Hi!"><WhatsAppIcon />{SHOP.whatsappDisplay}</WhatsAppLink>
          {SHOP.email && <a className="email" href={`mailto:${SHOP.email}`}>{SHOP.email}</a>}
          {SHOP.instagram && <a href={SHOP.instagram} {...external}>Instagram</a>}
          {SHOP.address && <>
            <address>{SHOP.mapLink ? <a href={SHOP.mapLink} {...external}>{SHOP.address}</a> : SHOP.address}</address>
            <p>{SHOP.hours.map(line => <span key={line}>{line}</span>)}</p>
          </>}
        </div>
      </div>
      <p className="copy"><span>© {new Date().getFullYear()} {SHOP.name}</span>{SHOP.googleReviews && <a href={SHOP.googleReviews} {...external}>Read our Google reviews</a>}</p>
    </footer>
  );
}
