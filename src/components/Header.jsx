/* The top of every page. Phones and tablets get the bar here, wide screens get WideHeader.jsx */
import { flushSync } from "react-dom";
import { SHOP } from "../data/shop.js";
import { useScrolled } from "../lib/hooks.js";
import { calm } from "../effects/motion.js";
import { go } from "../lib/router.js";
import { BagIcon, MenuIcon, SearchIcon, WhatsAppIcon } from "./Icons.jsx";
import NetworkNotice from "./NetworkNotice.jsx";
import WideHeader from "./WideHeader.jsx";

/* where the big photo has gone behind the header */
const heroEnd = () => (document.querySelector(".hero")?.offsetHeight ?? 0) - document.getElementById("header").offsetHeight;

/* the search icon on phones: the search page glides in with the cursor already in the field.
   All in one step, because iPhones open the keyboard only during the tap itself. */
function toSearch(e) {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;  // opens a new tab
  e.preventDefault();
  const here = document.querySelector(".search");
  if (!here) {
    flushSync(() => go("/search", true));
  }
  document.querySelector(".search input").focus({ preventScroll: true });
  if (here) return window.scrollTo({ top: 0, behavior: calm() ? "instant" : "smooth" });
  if (calm()) return;
  const glide = (part, from, delay) => part.animate([{ opacity: 0, transform: from }, { opacity: 1, transform: "none" }],
    { duration: 500, delay, easing: "cubic-bezier(.22,.8,.25,1)", fill: "backwards" });
  const page = document.querySelector(".search").parentElement;
  [...page.children].forEach((part, i) => glide(part, part.matches(".search") ? "translateX(-48px)" : "translateY(18px)", Math.min(i, 4) * 70));
}

export default function Header({ page, arg, bagCount, savedCount, onOpen }) {
  const scrolled = useScrolled(40, page);
  const pastHero = useScrolled(heroEnd, page);
  return (
    <header id="header" className={[scrolled && "solid", pastHero && "past"].filter(Boolean).join(" ")}>
      <div className="bar">
        <div>
          <button type="button" aria-label="Menu" onClick={() => onOpen("menu")}><MenuIcon /></button>
          <a href="/search" aria-label="Search" onClick={toSearch}><SearchIcon /></a>
        </div>
        <a className="brand" href="/">
          <img className="mark" src={SHOP.logoMark} alt="" />
          <img className="word" src={SHOP.logoText} alt={SHOP.name} />
        </a>
        <div>
          <a href="/contact" aria-label="Contact"><WhatsAppIcon /></a>
          <button type="button" aria-label={`Enquiry bag, ${bagCount} items`} onClick={() => onOpen("bag")}>
            <BagIcon /><b id="count">{bagCount || ""}</b>
          </button>
        </div>
      </div>
      <WideHeader page={page} arg={arg} bagCount={bagCount} savedCount={savedCount} onOpen={onOpen} />
      <NetworkNotice />
    </header>
  );
}
