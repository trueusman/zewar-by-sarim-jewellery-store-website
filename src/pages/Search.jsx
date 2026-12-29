import { searchProducts } from "../search.js";
import Listing from "./Listing.jsx";

/* the quick buttons: [text on the button, what it searches for] */
const QUICK = [
  ["Men", [["Rings", "men rings"], ["Stone rings", "men stone rings"], ["Bracelets", "men bracelets"], ["Snake rings", "men snake rings"]]],
  ["Ladies", [["Rings", "ladies rings"], ["Bracelets", "ladies bracelets"], ["Earrings", "ladies earrings"], ["Locket sets", "ladies locket sets"], ["Blue stone", "ladies blue stone"]]]
];
const link = text => `#/search/${encodeURIComponent(text)}`;

export default function Search({ query }) {
  const text = query.trim();
  const { items, exact, other } = searchProducts(text);
  const submit = e => {
    e.preventDefault();
    window.location.hash = link(new FormData(e.target).get("q").trim());
  };
  return (
    <Listing title="Search" items={items} empty={<></>}>
      <form className="search" role="search" onSubmit={submit}>
        <input type="search" name="q" defaultValue={text} placeholder="Men rings, blue stone, angoothi" aria-label="Search jewellery" enterKeyHint="search" />
        <button className="btn dark">Search</button>
      </form>
      <nav className="quick" aria-label="Popular searches">
        {QUICK.map(([who, words]) => (
          <div key={who} role="group" aria-label={who}>
            <h2>{who}</h2>
            <div>{words.map(([label, word]) => <a key={word} href={link(word)} aria-current={word === text.toLowerCase() ? "page" : undefined}>{label}</a>)}</div>
          </div>
        ))}
      </nav>
      <div role="status">
        {text && exact && <p className="found">{items.length} {items.length === 1 ? "piece" : "pieces"} for "{text}"</p>}
        {!exact && <div className="not-here">
          <div>
            <h2>"{text}" is not available</h2>
            {other
              ? <p>We do not keep {other.missing || "this piece"} for {other.not}. We have {other.count === 1 ? "one" : "them"} for {other.label}.</p>
              : <p>We do not keep this piece. Try one of the buttons above, or <a href="#/c/all">see all jewellery</a>.</p>}
          </div>
          {other && <a className="btn dark" href={link(other.query)}>See {other.label} pieces ({other.count})</a>}
        </div>}
        {!exact && items.length > 0 && <p className="found">The closest pieces we have:</p>}
      </div>
    </Listing>
  );
}
