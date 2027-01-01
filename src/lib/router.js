/* The address of every page: /c/rings, /p/vine-ring, /saved ... Moving inside the site changes the address without loading the page again. */
export function readRoute() {
  const [, page = "", ...rest] = window.location.pathname.replace(/\/+$/, "").split("/");
  let arg = rest.join("/");
  try { arg = decodeURIComponent(arg); } catch { /* keep the raw text */ }
  return { page, arg };
}

export const searchLink = text => `/search/${encodeURIComponent(text)}`;

/* atOnce: the page is drawn right away, without the move between pages */
export function go(url, atOnce = false) {
  if (new URL(url, window.location.href).pathname === window.location.pathname) return;
  window.history.pushState(null, "", url);
  window.dispatchEvent(new CustomEvent("move", { detail: { atOnce } }));
}

/* calls run(atOnce) after every move, the browser's back and forward included */
export function onMove(run) {
  const moved = e => run(!!e.detail?.atOnce), back = () => run(false);
  window.addEventListener("move", moved);
  window.addEventListener("popstate", back);
  return () => {
    window.removeEventListener("move", moved);
    window.removeEventListener("popstate", back);
  };
}

/* links from before, such as /#/p/vine-ring, still work */
function oldLink() {
  if (window.location.hash.startsWith("#/")) window.history.replaceState(null, "", window.location.hash.replace(/^#\/+/, "/"));
}
oldLink();
window.addEventListener("hashchange", () => { oldLink(); window.dispatchEvent(new CustomEvent("move")); });

/* a normal click on a link to one of our own pages */
document.addEventListener("click", e => {
  if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  const link = e.target.closest?.('a[href^="/"]:not([target])');
  if (!link) return;
  e.preventDefault();
  go(link.getAttribute("href"));
});
