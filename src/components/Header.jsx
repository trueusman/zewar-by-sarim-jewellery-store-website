import { SHOP } from "../data/shop.js";
import { useScrolled } from "../hooks.js";
import { BagIcon, MenuIcon, SearchIcon, WhatsAppIcon } from "./Icons.jsx";
import NavLinks from "./NavLinks.jsx";
import NetworkNotice from "./NetworkNotice.jsx";

export default function Header({ bagCount, current, onOpen }) {
  const scrolled = useScrolled();
  return (
    <header id="header" className={scrolled ? "solid" : ""}>
      <div className="bar">
        <div>
          <button type="button" aria-label="Menu" onClick={() => onOpen("menu")}><MenuIcon /></button>
          <a href="#/search" aria-label="Search"><SearchIcon /></a>
        </div>
        <a className="brand" href="#/">
          <img className="mark" src={SHOP.logoMark} alt="" />
          <img className="word" src={SHOP.logoText} alt={SHOP.name} />
        </a>
        <div>
          <a href="#/contact" aria-label="Contact"><WhatsAppIcon /></a>
          <button type="button" aria-label={`Enquiry bag, ${bagCount} items`} onClick={() => onOpen("bag")}>
            <BagIcon /><b id="count">{bagCount || ""}</b>
          </button>
        </div>
      </div>
      <nav aria-label="Main"><NavLinks current={current} /></nav>
      <NetworkNotice />
    </header>
  );
}
