import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useBag, useReveal, useRoute, useSaved } from "./hooks.js";
import { collectionName, external, findProduct, inCollection, waLink } from "./utils.js";
import { COLLECTIONS } from "./data/shop.js";
import { arrive } from "./history.js";
import BackLink from "./components/BackLink.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import MenuDrawer from "./components/MenuDrawer.jsx";
import EnquiryBag from "./components/EnquiryBag.jsx";
import { Saved } from "./components/HeartButton.jsx";
import { WhatsAppIcon } from "./components/Icons.jsx";
import Home from "./pages/Home.jsx";
import Listing from "./pages/Listing.jsx";
import Product from "./pages/Product.jsx";
import Search from "./pages/Search.jsx";
import Contact from "./pages/Contact.jsx";

export default function App() {
  const { page, arg } = useRoute();
  const bag = useBag();
  const saved = useSaved();
  const [drawer, setDrawer] = useState(null); // "menu", "bag" or null
  const [toast, setToast] = useState({ text: "", show: false });
  const timer = useRef();
  const main = useRef();

  useLayoutEffect(() => {
    document.body.classList.toggle("home", page === "");
    arrive();
    setDrawer(null);
  }, [page, arg]);

  useReveal(`${page}/${arg}`);

  useEffect(() => () => clearTimeout(timer.current), []);

  const addToBag = (id, size) => {
    setToast({ text: bag.add(id, size) ? "Added to your bag" : "Already in your bag", show: true });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(t => ({ ...t, show: false })), 2200);
  };

  const pages = {
    c: () => <Listing title={collectionName(arg)} note={COLLECTIONS.find(c => c.id === arg)?.note} items={inCollection(arg)} />,
    p: () => <Product key={arg} id={arg} onAdd={addToBag} />,
    search: () => <Search key={arg} query={arg} />,
    saved: () => <Listing title="Saved" items={saved.ids.map(findProduct)}
      empty={<p className="empty">Nothing saved yet. Press the heart on a piece to keep it here. <a href="#/c/all">See all jewellery</a></p>} />,
    contact: () => <Contact />
  };
  const render = Object.hasOwn(pages, page) ? pages[page] : () => <Home />;

  return (
    <Saved.Provider value={saved}>
      <a className="skip" href="#main" onClick={e => { e.preventDefault(); main.current.focus(); }}>Skip to content</a>
      <Header page={page} arg={arg} bagCount={bag.items.length} savedCount={saved.ids.length} onOpen={setDrawer} />
      <main id="main" tabIndex={-1} ref={main}>
        {page !== "" && <BackLink page={page} arg={arg} />}
        {render()}
      </main>
      <Footer />
      <MenuDrawer current={page === "c" ? arg : ""} open={drawer === "menu"} onClose={() => setDrawer(null)} />
      <EnquiryBag open={drawer === "bag"} onClose={() => setDrawer(null)} items={bag.items} onRemove={bag.remove} />
      <a className="wa" href={waLink("Hi! I am interested in your jewellery.")} {...external} aria-label="Chat on WhatsApp"><WhatsAppIcon /></a>
      <div id="toast" role="status" className={toast.show ? "on" : ""}>{toast.text}</div>
    </Saved.Provider>
  );
}
