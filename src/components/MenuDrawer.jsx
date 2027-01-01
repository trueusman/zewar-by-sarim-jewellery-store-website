/* The menu on phones and tablets: search, saved pieces, lists and a photo for each collection */
import { useContext } from "react";
import { Prize } from "../lib/game.js";
import { COLLECTIONS, SHOP } from "../data/shop.js";
import { external, inCollection, NAV } from "../lib/utils.js";
import Drawer from "./Drawer.jsx";
import { Saved } from "./HeartButton.jsx";
import { ArrowIcon, CloseIcon, HeartIcon, SearchIcon, WhatsAppIcon } from "./Icons.jsx";
import ProductImage from "./ProductImage.jsx";
import SearchBox from "./SearchBox.jsx";
import WhatsAppLink from "./WhatsAppLink.jsx";

const LISTS = NAV.filter(link => !COLLECTIONS.some(c => c.id === link.id));  // Shop All, New Arrivals, Monthly Sale

export default function MenuDrawer({ open, onClose, onPlay, current }) {
  const prize = useContext(Prize);
  const count = useContext(Saved).ids.length;
  const here = id => id === current ? "page" : undefined;

  return (
    <Drawer title="Menu" side="left menu" open={open} onClose={onClose}
      head={<a className="menu-brand" href="/" onClick={onClose}><img src={SHOP.logoMark} alt="" /><img src={SHOP.logoText} alt={`${SHOP.name}, home`} /></a>}>
      <SearchBox key={open} className="menu-search" placeholder="Men rings, blue stone, sets" onGo={onClose} 
        before={<button className="swap" aria-label="Search"><SearchIcon /><ArrowIcon /></button>}
        after={<button type="reset" className="clear" aria-label="Clear"><CloseIcon /></button>} />
      <nav aria-label="Menu" onClick={e => { if (e.target.closest("a")) onClose(); }}>
        <div className="menu-lists">
          <a className={count ? "menu-saved full" : "menu-saved"} href="/saved" aria-current={here("saved")}><HeartIcon /><span>Saved pieces</span><b>{count}</b></a>
          {LISTS.map(({ id, name }) => <a key={id} href={`/c/${id}`} aria-current={here(id)}>{name}</a>)}
          <a href="/snap">{SHOP.snap.title}</a>
        </div>
        <div className="menu-tiles">
          {COLLECTIONS.map(({ id, name }, i) => (
            <a key={id} href={`/c/${id}`} aria-current={here(id)} style={{ "--i": i }}>
              <div className="pic"><ProductImage product={inCollection(id)[0]} /></div>
              <span>{name.split(" & ")[0]}</span>
            </a>
          ))}
        </div>
      </nav>
      <div className="menu-foot">
        {onPlay && <button className="menu-game" onClick={onPlay}><img src="/images/stones/rough.webp" alt="" width="56" height="56" loading="lazy" />{prize ? `Your discount: ${prize.percent}% off` : "Crack the stone, find a discount"}</button>}
        <WhatsAppLink className="btn line" text="Hi! I have a question about your jewellery."><WhatsAppIcon />Chat on WhatsApp</WhatsAppLink>
        <p>{SHOP.address}</p>
        <p className="menu-links">
          <a href="/contact" onClick={onClose}>Contact and hours</a>
          {SHOP.googleReviews && <a href={SHOP.googleReviews} {...external}>Google reviews</a>}
        </p>
      </div>
    </Drawer>
  );
}
