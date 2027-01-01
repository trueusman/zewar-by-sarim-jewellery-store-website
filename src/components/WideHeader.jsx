import { useEffect, useRef, useState } from "react";
import { COLLECTIONS, SHOP } from "../data/shop.js";
import { useOutside } from "../lib/hooks.js";
import { BagIcon, HeartIcon, SearchIcon, WhatsAppIcon } from "./Icons.jsx";
import SearchBox from "./SearchBox.jsx";

/* the links in the bar; the others are in the Collections list */
const FIRST = { id: "new", name: "New In" };
const REST = [{ id: "sets", name: "Locket Sets" }, { id: "men", name: "Men" }, { id: "sale", name: "Monthly Sale" }].filter(({ id }) => id === "sale" || COLLECTIONS.some(c => c.id === id));
const LIST = [{ id: "all", name: "Shop All" }, ...COLLECTIONS.filter(c => !REST.some(r => r.id === c.id))];

/* The one-line header for wide screens. Phones and tablets get the bar in Header.jsx. */
export default function WideHeader({ page, arg, bagCount, savedCount, onOpen }) {
  const [open, setOpen] = useState(false);
  const list = useRef();
  const current = page === "c" ? arg : "";
  const link = ({ id, name }) => <a key={id} href={`/c/${id}`} aria-current={id === current ? "page" : undefined}>{name}</a>;

  useEffect(() => setOpen(false), [page, arg]);
  useOutside(list, open, () => setOpen(false));

  const byMouse = value => e => { if (e.pointerType === "mouse") setOpen(value); };
  const escape = e => {
    if (e.key !== "Escape" || !open) return;
    setOpen(false);
    list.current.querySelector("button").focus();
  };

  return (
    <div className="wide">
      <a className="wide-brand" href="/" aria-label={`${SHOP.name}, home`}>
        <img src={SHOP.logoMark} alt="" /><img src={SHOP.logoText} alt="" />
      </a>
      <nav aria-label="Main">
        {link(FIRST)}
        <div className={open ? "drop open" : "drop"} ref={list} onPointerEnter={byMouse(true)} onPointerLeave={byMouse(false)} onKeyDown={escape}>
          {/* the mouse opens the list by itself, so only a key or a finger switches it */}
          <button type="button" aria-expanded={open} data-here={LIST.some(c => c.id === current) || undefined}
            onClick={e => setOpen(e.nativeEvent.pointerType === "mouse" ? true : !open)}>
            Collections<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" /></svg>
          </button>
          <div className="drop-list"><div>{LIST.map(link)}</div></div>
        </div>
        {REST.map(link)}
        <a href="/snap" aria-current={page === "snap" ? "page" : undefined}>{SHOP.snap.title}</a>
      </nav>
      <SearchBox key={page + arg} className="wide-search" initial={page === "search" ? arg : ""} placeholder="Search jewellery..." 
        after={<button className="go" aria-label="Search"><SearchIcon /></button>} />
      <div className="wide-icons">
        <a href="/saved" aria-label={`Saved pieces, ${savedCount}`}><HeartIcon />{savedCount > 0 && <b>{savedCount}</b>}</a>
        <a href="/contact" aria-label="Contact"><WhatsAppIcon /></a>
        <button type="button" aria-label={`Enquiry bag, ${bagCount} items`} onClick={() => onOpen("bag")}><BagIcon />{bagCount > 0 && <b>{bagCount}</b>}</button>
      </div>
    </div>
  );
}
