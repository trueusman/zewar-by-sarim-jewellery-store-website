import { useRef, useState } from "react";
import { NEW_ARRIVALS, SHOP } from "../data/shop.js";
import { useOutside } from "../lib/hooks.js";
import { go as goTo, searchLink } from "../lib/router.js";
import { searchProducts } from "../lib/search.js";
import { findProduct } from "../lib/utils.js";
import ProductImage from "./ProductImage.jsx";

const TRENDING = ["Turkish necklace", "Men stone rings", "Blue stone", "Locket sets", "Earrings"];

/* A search field with a list below it: trending searches first, then matching pieces while typing.
   quiet: the list only opens while typing      onGo: runs when the visitor opens something */
export default function SearchBox({ className, initial = "", placeholder, quiet, onGo, before, after }) {
  const [typed, setTyped] = useState(initial);
  const [open, setOpen] = useState(false);
  const box = useRef();
  useOutside(box, open, () => setOpen(false));

  const text = typed.trim();
  const searching = text.length > 1;  // one letter fits too much
  const { items, exact, other } = searching ? searchProducts(text) : { items: NEW_ARRIVALS.map(findProduct), exact: true };
  const go = () => { setOpen(false); onGo?.(); };

  const submit = e => {
    e.preventDefault();
    if (!text) return box.current.querySelector("input").focus();
    goTo(searchLink(text));
    go();
  };
  /* for a clear button: <button type="reset"> in before or after */
  const clear = e => {
    e.preventDefault();
    setTyped("");
    box.current.querySelector("input").focus();
  };
  const keys = e => {
    if (!open) return;
    if (e.key === "Escape") {
      e.preventDefault();  // keeps the text, and keeps the menu around it open
      box.current.querySelector("input").focus();
      setOpen(false);
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const stops = [...box.current.querySelectorAll("input, .found-list a")];
      stops[stops.indexOf(document.activeElement) + (e.key === "ArrowDown" ? 1 : -1)]?.focus();
    }
  };

  return (
    <form className={`search-box ${className}`} role="search" ref={box} onSubmit={submit} onReset={clear} onKeyDown={keys}>
      {before}
      <input type="search" name="q" value={typed} placeholder={placeholder} aria-label="Search jewellery" autoComplete="off" enterKeyHint="search"
        onFocus={() => { if (!quiet) setOpen(true); }} onClick={() => { if (!quiet) setOpen(true); }}
        onChange={e => { setTyped(e.target.value); setOpen(!quiet || e.target.value.trim().length > 1); }} />
      {after}
      {open && (
        <div className="found-list" onClick={e => { if (e.target.closest("a")) go(); }}>
          {!searching && <>
            <h2>Trending searches</h2>
            <p className="trending">{TRENDING.map(word => <a key={word} href={searchLink(word.toLowerCase())}>{word}</a>)}</p>
          </>}
          <div role="status">
            {exact ? <h2>{searching ? "Pieces" : "New in"}</h2> : <>
              <h2>"{text}" is not available</h2>
              {other && <a className="all" href={searchLink(other.query)}>See {other.label} pieces</a>}
              {items.length > 0 && <p>The closest pieces we have:</p>}
            </>}
          </div>
          {items.slice(0, searching ? 4 : 3).map(p => (
            <a key={p.id} className="hit" href={`/p/${p.id}`}>
              <span className="thumb"><ProductImage product={p} /></span>
              <span><b>{p.name}</b><i>{SHOP.priceText}</i></span>
            </a>
          ))}
          {searching && exact && items.length > 4 && <a className="all" href={searchLink(text)}>See all</a>}
          {items.length === 0 && !other && <a className="all" href="/c/all">See all jewellery</a>}
        </div>
      )}
    </form>
  );
}
