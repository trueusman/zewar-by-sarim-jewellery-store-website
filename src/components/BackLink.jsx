import { canGoBack } from "../lib/history.js";
import { findProduct } from "../lib/utils.js";

/* Goes to the page the visitor came from. If they opened this page directly, for example
   from a WhatsApp link, it goes to the product's collection or the home page instead. */
export default function BackLink({ page, arg }) {
  const product = page === "p" && findProduct(arg);
  const goBack = e => {
    if (!canGoBack()) return;
    e.preventDefault();
    window.history.back();
  };
  return (
    <a className="back" href={product ? `/c/${product.collection}` : "/"} onClick={goBack}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M20 12H4m6-6-6 6 6 6" /></svg>Back
    </a>
  );
}
