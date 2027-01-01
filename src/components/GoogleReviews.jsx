import { useEffect, useRef, useState } from "react";
import { SHOP } from "../data/shop.js";
import { useLight } from "../effects/light.js";
import look from "../google-reviews.css?inline";

const SCRIPT = "https://elfsightcdn.com/platform.js";

/* The client's Google reviews, shown by an Elfsight widget. Which reviews it shows is set in the Elfsight account.
   Nothing is loaded, or counted as a view, until the visitor is close. The widget is heavy, so it waits for a moment
   without scrolling: started in the middle of a swipe it would hold up the page. */
export default function GoogleReviews() {
  const box = useRef();
  const [missing, setMissing] = useState(false);
  const light = useLight();
  const [wanted, setWanted] = useState(!light);  // on slow internet the widget is not fetched
  useEffect(() => { if (!light) setWanted(true); }, [light]);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (near) return;
    let timer, close = false;
    const wait = () => { clearTimeout(timer); if (close) timer = setTimeout(() => setNear(true), 220); };
    const watch = new IntersectionObserver(([entry]) => { close = entry.isIntersecting; wait(); }, { rootMargin: "700px 0px" });
    watch.observe(box.current);
    window.addEventListener("scroll", wait, { passive: true });
    return () => { clearTimeout(timer); watch.disconnect(); window.removeEventListener("scroll", wait); };
  }, [near]);

  useEffect(() => {
    if (!wanted || !near || document.querySelector(`script[src="${SCRIPT}"]`)) return;
    const script = document.createElement("script");
    script.src = SCRIPT;
    script.async = true;
    document.head.append(script);
  }, [wanted, near]);

  /* The widget is closed off from the site's own CSS, so its look is put inside it once it is there.
     Each card gets data-in when the visitor reaches it, which starts its animation. */
  useEffect(() => {
    const reached = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.dataset.in = "";
      reached.unobserve(target);
    }), { threshold: .35 });
    const inside = new MutationObserver(() => findCards());
    let root;
    const findCards = () => root.querySelectorAll(".es-review-container:not([data-in])").forEach(card => reached.observe(card));
    const dress = () => {
      const found = box.current?.querySelector(".es-embed-root")?.shadowRoot;
      if (!found || found === root) return;
      root = found;
      if (!root.querySelector("style[data-zewar]")) {
        const style = document.createElement("style");
        style.dataset.zewar = "";
        style.textContent = look;
        root.append(style);
      }
      inside.observe(root, { childList: true, subtree: true });
      findCards();
    };
    const watch = new MutationObserver(dress);
    watch.observe(box.current, { childList: true, subtree: true });
    dress();
    return () => { watch.disconnect(); inside.disconnect(); reached.disconnect(); };
  }, []);

  /* No reviews some seconds after the visitor gets here (blocked, offline, or the free views are used up):
     the section closes the empty space */
  useEffect(() => {
    if (!wanted || !near) return;
    let timer;
    const check = () => setMissing(!box.current?.querySelector(".es-embed-root")?.shadowRoot?.querySelector(".es-review-container"));
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      timer = setTimeout(check, 7000);
    });
    seen.observe(box.current);
    return () => { seen.disconnect(); clearTimeout(timer); };
  }, [wanted, near]);

  /* the widget sits in a box of its own, because Elfsight changes that element itself */
  return (
    <div ref={box} className="google-reviews" data-missing={missing || !wanted || undefined}>
      {near && <div className={`elfsight-app-${SHOP.googleWidget}`} />}
    </div>
  );
}
