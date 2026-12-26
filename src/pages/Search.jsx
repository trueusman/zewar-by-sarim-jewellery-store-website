import { PRODUCTS } from "../data/shop.js";
import Listing from "./Listing.jsx";

export default function Search({ query }) {
  const text = query.trim().toLowerCase();
  const results = PRODUCTS.filter(p => `${p.name} ${p.collection}`.toLowerCase().includes(text));
  const submit = e => {
    e.preventDefault();
    window.location.hash = "#/search/" + encodeURIComponent(new FormData(e.target).get("q"));
  };
  return (
    <Listing title="Search" items={results}>
      <form className="search" onSubmit={submit}>
        <input type="search" name="q" defaultValue={query} placeholder="Search rings, halo, pendant" aria-label="Search jewellery" />
        <button className="btn dark">Search</button>
      </form>
    </Listing>
  );
}
