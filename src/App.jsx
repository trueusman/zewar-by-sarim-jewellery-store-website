/* The frame around every page: header, menu, bag, footer, and the page that fits the address.
   New page: add it to "pages" below, to pageInfo in lib/seo.js, and (if Google should see it) to LISTED in tools/google-pages.js */
import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useBag, useRest, useReveal, useRoute, useSaved } from "./lib/hooks.js";
import { collectionName, findProduct, inCollection } from "./lib/utils.js";
import { COLLECTIONS, SHOP } from "./data/shop.js";
import { pageInfo } from "./lib/seo.js";
import { flyToBag } from "./effects/motion.js";
import { arrive } from "./lib/history.js";
import { Prize, useGame } from "./lib/game.js";
import BackLink from "./components/BackLink.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import MenuDrawer from "./components/MenuDrawer.jsx";
import EnquiryBag from "./components/EnquiryBag.jsx";
import { Saved } from "./components/HeartButton.jsx";
import { WhatsAppIcon } from "./components/Icons.jsx";
import WhatsAppLink from "./components/WhatsAppLink.jsx";
import StoneCard from "./components/StoneCard.jsx";
import Home from "./pages/Home.jsx";
import Listing from "./pages/Listing.jsx";
import Product from "./pages/Product.jsx";
import Search from "./pages/Search.jsx";
import Contact from "./pages/Contact.jsx";
import SnapEdit from "./components/SnapEdit.jsx";

const StoneGame = lazy(() => import("./components/StoneGame.jsx"));  // fetched only when somebody plays

export default function App() {
  const { page, arg } = useRoute();
  const bag = useBag();
  const saved = useSaved();
  const game = useGame();
  const [drawer, setDrawer] = useState(null); // "menu", "bag", "game" or null
  const shut = name => setDrawer(now => now === name ? null : now);  // a closing drawer must not close the next one
  const play = SHOP.game.on ? () => setDrawer("game") : null;
  const [toast, setToast] = useState({ text: "", show: false });
  const timer = useRef();
  const main = useRef();

  useLayoutEffect(() => {
    document.body.classList.toggle("home", page === "");
    arrive();
    setDrawer(null);
    document.title = pageInfo(page, arg).title;
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", SHOP.siteUrl + window.location.pathname);  // phones share this address
  }, [page, arg]);

  useReveal(`${page}/${arg}`);
  useRest(`${page}/${arg}`);

  useEffect(() => () => clearTimeout(timer.current), []);

  const addToBag = (id, size) => {
    const added = bag.add(id, size);
    if (added) flyToBag(findProduct(id).image, main.current.querySelector(".info .btn.dark"));
    setToast({ text: added ? "Added to your bag" : "Already in your bag", show: true });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(t => ({ ...t, show: false })), 2200);
  };

  const pages = {
    "": () => <Home />,
    c: () => <Listing title={collectionName(arg)} note={COLLECTIONS.find(c => c.id === arg)?.note} items={inCollection(arg)} />,
    p: () => <Product key={arg} id={arg} onAdd={addToBag} />,
    search: () => <Search key={arg} query={arg} />,
    saved: () => <Listing title="Saved" items={saved.ids.map(findProduct)}
      empty={<p className="empty">Nothing saved yet. Open a piece and press Save to keep it here. <a href="/c/all">See all jewellery</a></p>} />,
    contact: () => <Contact />,
    snap: () => <SnapEdit />
  };
  const render = Object.hasOwn(pages, page) ? pages[page] : () => <Listing title="Page not found" items={[]} />;

  return (
    <Saved.Provider value={saved}><Prize.Provider value={game.usable}>
      <a className="skip" href="#main" onClick={e => { e.preventDefault(); main.current.focus(); }}>Skip to content</a>
      <Header page={page} arg={arg} bagCount={bag.items.length} savedCount={saved.ids.length} onOpen={setDrawer} />
      <main id="main" tabIndex={-1} ref={main}>
        {page !== "" && page !== "snap" && <BackLink page={page} arg={arg} />}
        {render()}
      </main>
      <Footer onPlay={play} />
      <MenuDrawer current={page === "c" ? arg : page} open={drawer === "menu"} onPlay={play} onClose={() => shut("menu")} />
      <EnquiryBag open={drawer === "bag"} onClose={() => shut("bag")} items={bag.items} onRemove={bag.remove} />
      {SHOP.game.on && !game.prize && !game.cardHidden && page !== "snap" && <StoneCard busy={!!drawer} onPlay={play} onHide={game.hideCard} />}
      {drawer === "game" && <Suspense><StoneGame game={game} onClose={() => { game.hideCard(); setDrawer(null); }} /></Suspense>}
      <WhatsAppLink className="wa" text="Hi! I am interested in your jewellery." aria-label="Chat on WhatsApp"><WhatsAppIcon /></WhatsAppLink>
      <div id="toast" role="status" className={toast.show ? "on" : ""}>{toast.text}</div>
    </Prize.Provider></Saved.Provider>
  );
}
