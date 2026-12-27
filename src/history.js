/* Remembers how far down each visited page was scrolled, so going back returns to the
   same place. Every page in the browser history gets a number: 1 is the first one opened. */
const places = new Map();
let current = 0;

if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
window.addEventListener("scroll", () => places.set(current, window.scrollY), { passive: true });

/* call after the new page is drawn */
export function arrive() {
  const known = window.history.state?.page;
  current = known ?? current + 1;
  if (!known) window.history.replaceState({ page: current }, "");
  window.scrollTo({ top: known ? places.get(current) ?? 0 : 0, behavior: "instant" });
}

export const canGoBack = () => current > 1;
