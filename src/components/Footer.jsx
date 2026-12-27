import { SHOP } from "../data/shop.js";
import { external, waLink } from "../utils.js";
import NavLinks from "./NavLinks.jsx";

const STEPS = [
  ["Choose", "Browse the collection and add the pieces you like."],
  ["Message", "Send your list to us on WhatsApp in one tap."],
  ["Confirm", "We share the price, sizes and delivery details."],
  ["Custom", "Want something different? Send us your idea."]
];

export default function Footer() {
  return (
    <footer>
      <div className="promise">
        <h2>How it works</h2>
        <div>{STEPS.map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}</div>
      </div>
      <div className="foot">
        <a className="brand" href="#/"><img className="full" src={SHOP.logoFull} alt={SHOP.name} /></a>
        <nav aria-label="Footer">
          <NavLinks />
          <a href="#/contact">Contact</a>
          <a href="#/search">Search</a>
          {SHOP.instagram && <a href={SHOP.instagram} {...external}>Instagram</a>}
          <a href={waLink("Hi!")} {...external}>WhatsApp {SHOP.whatsappDisplay}</a>
          {SHOP.email && <a className="email" href={`mailto:${SHOP.email}`}>{SHOP.email}</a>}
        </nav>
      </div>
      <p className="copy">{SHOP.address && <>Shop: {SHOP.address}<br /></>}© {new Date().getFullYear()} {SHOP.name}</p>
    </footer>
  );
}
