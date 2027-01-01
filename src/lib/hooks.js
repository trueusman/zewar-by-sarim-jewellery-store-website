/* Shared React hooks: the page address, scrolling, and the saved pieces and bag kept on the visitor's device */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { changePage } from "../effects/motion.js";
import { onMove, readRoute } from "./router.js";
import { findProduct } from "./utils.js";

export function useRoute() {
  const [route, setRoute] = useState(readRoute);
  const shown = useRef(route);
  useEffect(() => onMove(atOnce => {
    const from = shown.current, to = readRoute();
    if (from.page === to.page && from.arg === to.arg) return;
    shown.current = to;
    if (atOnce) setRoute(to);
    else changePage(from, to, () => setRoute(readRoute()));
  }), []);
  return route;
}

/* limit: how many pixels, or a function that measures it      page: checks again when this changes */
export function useScrolled(limit, page) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > (typeof limit === "function" ? limit() : limit));
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [limit, page]);
  return scrolled;
}

/* fades sections and cards in the first time they are scrolled into view */
const REVEAL = "main .head, .sliding, main .grid > *, .rounds, .reel-head, .picks, .slider, .edit > div:first-child, .edit-items > *, .side, .mid > *, .perks > *, .duo .dark-bg > *, .contact > *, .product > *, .promise > div > *";

export function useReveal(routeKey) {
  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.filter(entry => entry.isIntersecting).forEach(({ target }) => {
        target.dataset.reveal = "in";
        observer.unobserve(target);
      });
    }, { threshold: 0.08 });

    document.querySelectorAll(REVEAL).forEach(el => {
      if (el.dataset.reveal === "in") return;
      const position = [...el.parentElement.children].indexOf(el);
      el.style.setProperty("--delay", `${(position % 4) * 90}ms`);
      el.dataset.reveal = "";
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, [routeKey]);
}

/* sections the visitor cannot see get data-away: their animations rest (index.css), so scrolling stays light on phones */
export function useRest(routeKey) {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => target.toggleAttribute("data-away", !isIntersecting)), { rootMargin: "80px" });
    document.querySelectorAll("main > *, footer > *").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [routeKey]);
}

/* closes an open list when the visitor clicks or tabs somewhere else */
export function useOutside(box, open, close) {
  const latest = useRef(close);
  latest.current = close;
  useEffect(() => {
    if (!open) return;
    const check = e => { if (!box.current?.contains(e.target)) latest.current(); };
    document.addEventListener("pointerdown", check);
    document.addEventListener("focusin", check);
    return () => {
      document.removeEventListener("pointerdown", check);
      document.removeEventListener("focusin", check);
    };
  }, [box, open]);
}

/* the pieces a visitor marked with the heart, newest first; kept on their own device */
export function useSaved() {
  const [ids, setIds] = useState(() => {
    try {
      const list = JSON.parse(localStorage.getItem("saved"));
      return Array.isArray(list) ? list.filter(findProduct) : [];
    } catch { return []; }
  });
  useEffect(() => {
    try { localStorage.setItem("saved", JSON.stringify(ids)); } catch { /* storage is blocked */ }
  }, [ids]);
  return { ids, toggle: id => setIds(list => list.includes(id) ? list.filter(x => x !== id) : [id, ...list]) };
}

function savedBag() {
  try {
    const items = JSON.parse(localStorage.getItem("bag"));
    return Array.isArray(items) ? items.filter(item => findProduct(item?.id)) : [];
  } catch { return []; }
}

export function useBag() {
  const [items, setItems] = useState(savedBag);
  useEffect(() => {
    try { localStorage.setItem("bag", JSON.stringify(items)); } catch { /* storage is blocked */ }
  }, [items]);

  const add = (id, size) => {
    if (items.some(item => item.id === id && item.size === size)) return false;
    setItems([...items, { id, size }]);
    return true;
  };
  const remove = index => setItems(items.filter((_, i) => i !== index));
  return { items, add, remove };
}
