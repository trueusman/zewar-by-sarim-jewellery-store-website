import { SHOP } from "../data/shop.js";
import { WhatsAppIcon } from "../components/Icons.jsx";
import { external, waLink } from "../utils.js";

export default function Contact() {
  return (
    <section className="wrap page contact">
      <h1>Contact us</h1>
      <p>For prices, orders and custom pieces, send us a message on WhatsApp.</p>
      <p className="number">{SHOP.whatsappDisplay}</p>
      <a className="btn wabtn" href={waLink("Hi! I have a question about your jewellery.")} {...external}><WhatsAppIcon />Open WhatsApp</a>
      {SHOP.email && <p>Or email us at <a className="email" href={`mailto:${SHOP.email}`}>{SHOP.email}</a></p>}
    </section>
  );
}
