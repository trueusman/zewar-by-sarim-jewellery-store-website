import { useEffect, useRef, useState } from "react";
import { SHOP } from "../data/shop.js";
import { useLight } from "../light.js";
import look from "../google-reviews.css?inline";

const SCRIPT = "https://elfsightcdn.com/platform.js";

/* The client's Google reviews, shown by an Elfsight widget. Which reviews it shows is set in the Elfsight account.
   data-elfsight-app-lazy: nothing is counted as a view until the visitor scrolls to it. */
export default function GoogleReviews() {
  const box = useRef();
  const [missing, setMissing] = useState(false);
  const light = useLight();
  const [wanted, setWanted] = useState(!light);  // on slow internet the widget is not fetched
  useEffect(() => { if (!light) setWanted(true); }, [light]);

  useEffect(() => {
    if (!wanted || document.querySelector(`script[src="${SCRIPT}"]`)) return;
    const script = document.createElement("script");
    script.src = SCRIPT;
    script.async = true;
    document.head.append(script);
  }, [wanted]);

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
    if (!wanted) return;
    let timer;
    const check = () => setMissing(!box.current?.querySelector(".es-embed-root")?.shadowRoot?.querySelector(".es-review-container"));
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      timer = setTimeout(check, 7000);
    });
    seen.observe(box.current);
    return () => { seen.disconnect(); clearTimeout(timer); };
  }, [wanted]);

  /* the widget sits in a box of its own, because Elfsight changes that element itself */
  return (
    <div ref={box} className="google-reviews" data-missing={missing || !wanted || undefined}>
      <div className={`elfsight-app-${SHOP.googleWidget}`} data-elfsight-app-lazy="" />
    </div>
  );
}
