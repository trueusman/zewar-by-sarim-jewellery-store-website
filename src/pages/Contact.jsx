/* /contact: WhatsApp, address, hours and map */
import { SHOP } from "../data/shop.js";
import { WhatsAppIcon } from "../components/Icons.jsx";
import { external, waLink } from "../lib/utils.js";
import WhatsAppLink from "../components/WhatsAppLink.jsx";

export default function Contact() {
  return (
    <section className="wrap page contact">
      <h1>Contact us</h1>
      <p>For prices, orders and custom pieces, send us a message on WhatsApp.</p>
      <p className="number">{SHOP.whatsappDisplay}</p>
      <WhatsAppLink className="btn wabtn" text="Hi! I have a question about your jewellery."><WhatsAppIcon />Open WhatsApp</WhatsAppLink>
      {SHOP.email && <p>Or email us at <a className="email" href={`mailto:${SHOP.email}`}>{SHOP.email}</a></p>}
      {SHOP.address && <div className="visit">
        <h2>Visit our workshop</h2>
        <address>{SHOP.address}</address>
        {SHOP.hours.map(line => <p key={line}>{line}</p>)}
        {SHOP.mapLink
          ? <a className="btn wabtn" href={SHOP.mapLink} {...external}>Open in Google Maps</a>
          : <p><a href={waLink("Hi! I would like to visit your workshop. Please send me the location.")} {...external}>Ask for the location on WhatsApp</a> before you come, and we will send you the way.</p>}
      </div>}
    </section>
  );
}
