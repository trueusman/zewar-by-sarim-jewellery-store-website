import { COLLECTIONS, SHOP } from "../data/shop.js";
import { external, inCollection, NAV, waLink } from "../utils.js";
import Drawer from "./Drawer.jsx";
import { SearchIcon, WhatsAppIcon } from "./Icons.jsx";
import ProductImage from "./ProductImage.jsx";

const LISTS = NAV.filter(link => !COLLECTIONS.some(c => c.id === link.id));  // Shop All, New Arrivals, Monthly Sale

export default function MenuDrawer({ open, onClose, current }) {
  const here = id => id === current ? "page" : undefined;

  const search = e => {
    e.preventDefault();
    const text = new FormData(e.target).get("q").trim();
    if (!text) return;
    location.hash = `#/search/${encodeURIComponent(text)}`;
    e.target.reset();
    onClose();
  };

  return (
    <Drawer title="Menu" side="left menu" open={open} onClose={onClose}
      head={<a className="menu-brand" href="#/" onClick={onClose}><img src={SHOP.logoMark} alt="" /><img src={SHOP.logoText} alt={`${SHOP.name}, home`} /></a>}>
      <form className="menu-search" role="search" onSubmit={search}>
        <input name="q" type="search" placeholder="Men rings, blue stone, sets" aria-label="Search" enterKeyHint="search" />
        <button aria-label="Search"><SearchIcon /></button>
      </form>
      <nav aria-label="Menu" onClick={e => { if (e.target.closest("a")) onClose(); }}>
        <div className="menu-lists">
          {LISTS.map(({ id, name }) => <a key={id} href={`#/c/${id}`} aria-current={here(id)}>{name}</a>)}
        </div>
        <div className="menu-tiles">
          {COLLECTIONS.map(({ id, name }, i) => (
            <a key={id} href={`#/c/${id}`} aria-current={here(id)} style={{ "--i": i }}>
              <div className="pic"><ProductImage product={inCollection(id)[0]} /></div>
              <span>{name.split(" & ")[0]}</span>
            </a>
          ))}
        </div>
      </nav>
      <div className="menu-foot">
        <a className="btn line" href={waLink("Hi! I have a question about your jewellery.")} {...external}><WhatsAppIcon />Chat on WhatsApp</a>
        <p>{SHOP.address}</p>
        <p className="menu-links">
          <a href="#/contact" onClick={onClose}>Contact and hours</a>
          {SHOP.googleReviews && <a href={SHOP.googleReviews} {...external}>Google reviews</a>}
        </p>
      </div>
    </Drawer>
  );
}
