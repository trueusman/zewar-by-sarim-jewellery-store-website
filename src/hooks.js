import { useEffect, useLayoutEffect, useState } from "react";
import { findProduct } from "./utils.js";

/* "#/p/pink-ring" -> { page: "p", arg: "pink-ring" } */
function readHash() {
  const [, page = "", ...rest] = window.location.hash.split("/");
  let arg = rest.join("/");
  try { arg = decodeURIComponent(arg); } catch { /* keep the raw text */ }
  return { page, arg };
}

export function useRoute() {
  const [route, setRoute] = useState(readHash);
  useEffect(() => {
    const update = () => setRoute(readHash());
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  return route;
}

export function useScrolled(limit = 40) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > limit);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [limit]);
  return scrolled;
}

/* fades sections and cards in the first time they are scrolled into view */
const REVEAL = "main .head, main .grid > *, .rounds, .reel-head, .mosaic > *, .slider, .edit > div:first-child, .edit-items > *, .side, .mid > *, .duo .dark-bg > *, .contact > *, .product > *, .promise > div > *";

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
