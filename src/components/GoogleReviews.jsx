import { useEffect } from "react";
import { SHOP } from "../data/shop.js";

const SCRIPT = "https://elfsightcdn.com/platform.js";

/* The client's Google reviews, shown by an Elfsight widget. Its look is set in the Elfsight account.
   data-elfsight-app-lazy: nothing is counted as a view until the visitor scrolls to it. */
export default function GoogleReviews() {
  useEffect(() => {
    if (document.querySelector(`script[src="${SCRIPT}"]`)) return;
    const script = document.createElement("script");
    script.src = SCRIPT;
    script.async = true;
    document.head.append(script);
  }, []);
  return <div className={`google-reviews elfsight-app-${SHOP.googleWidget}`} data-elfsight-app-lazy="" />;
}
