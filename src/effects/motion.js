/* Movement between pages, and the photo that flies into the bag */
import { flushSync } from "react-dom";

const EASE = "cubic-bezier(.22,.8,.25,1)";
export const calm = () => matchMedia("(prefers-reduced-motion:reduce)").matches;

const inView = el => {
  const box = el.getBoundingClientRect();
  return box.width > 0 && box.bottom > 80 && box.top < innerHeight && box.right > 0 && box.left < innerWidth;
};
/* the photo of a piece on this page: the big one on its own page, or the one on a card */
const photoOf = (id, own) => own
  ? [...document.querySelectorAll(".product .big")].find(inView)
  : [...document.querySelectorAll("main .card a")].filter(a => a.getAttribute("href") === `/p/${id}`).map(a => a.querySelector(".pic")).find(inView);

/* Moves from one page to the next: pages fade into each other, and between a card and its product page
   the photo itself grows or shrinks into place (the "piece" rules in index.css).
   from, to: { page, arg }      draw: shows the new page. Browsers without view transitions just draw it. */
export function changePage(from, to, draw) {
  if (!document.startViewTransition || calm()) return draw();
  const id = to.page === "p" ? to.arg : from.page === "p" ? from.arg : "";
  const before = id && photoOf(id, to.page !== "p");
  let after;
  const still = [];
  if (before) before.style.viewTransitionName = "piece";

  const change = document.startViewTransition(async () => {
    const back = !!window.history.state?.page;  // been here before (history.js numbers every page)
    flushSync(draw);
    /* going back shows the page as it was left, without bringing everything in again */
    if (back) document.querySelectorAll('main [data-reveal=""]').forEach(el => {
      el.dataset.reveal = "in";
      still.push(el, ...el.querySelectorAll("img"));
    });
    still.forEach(el => { el.style.transition = "none"; });
    if (!before) return;
    before.style.viewTransitionName = "";
    after = photoOf(id, to.page === "p");
    if (!after) return;
    after.style.viewTransitionName = "piece";
    after.dataset.moved = "";
    /* it arrives by moving, so its usual entrance is skipped */
    const holder = after.closest("[data-reveal]");
    const parts = [holder, ...after.querySelectorAll("img")].filter(Boolean);
    still.push(...parts);
    parts.forEach(el => { el.style.transition = "none"; });
    if (holder) holder.dataset.reveal = "in";
    await Promise.race([after.querySelector("img")?.decode().catch(() => {}), new Promise(done => setTimeout(done, 150))]);
  });
  change.ready.catch(() => {});  // a quick second click skips the first move
  change.finished.catch(() => {}).then(() => {
    if (after) after.style.viewTransitionName = "";
    still.forEach(el => { el.style.transition = ""; });
  });
}

/* a small round photo flies from the button to the bag in the header, and the bag nods */
export function flyToBag(image, start) {
  const bag = [...document.querySelectorAll("#header [aria-label^='Enquiry bag']")].find(el => el.offsetWidth);
  if (!bag || !start || !image || calm()) return;
  const a = start.getBoundingClientRect(), b = bag.getBoundingClientRect(), size = 84;
  const box = document.createElement("div"), img = new Image();
  box.className = "flying";
  box.setAttribute("aria-hidden", "true");
  box.style.left = `${a.left + a.width / 2 - size / 2}px`;
  box.style.top = `${a.top + a.height / 2 - size / 2}px`;
  img.src = image;
  box.append(img);
  document.body.append(box);
  const x = b.left + b.width / 2 - a.left - a.width / 2, y = b.top + b.height / 2 - a.top - a.height / 2;
  /* sideways and upwards run at different speeds, which bends the path */
  box.animate([{ transform: "none" }, { transform: `translateX(${x}px)` }], { duration: 900, easing: "cubic-bezier(.45,0,.75,.6)", fill: "forwards" });
  img.animate([{ opacity: 0, transform: "scale(.6)" }, { opacity: 1, transform: "translateY(-30px)", offset: .28 }, { opacity: 1, transform: `translateY(${y}px) scale(.36)`, offset: .92 }, { opacity: 0, transform: `translateY(${y}px) scale(.2)` }],
    { duration: 900, easing: "cubic-bezier(.4,.1,.5,.9)", fill: "forwards" }).finished.catch(() => {}).then(() => {
    box.remove();
    bag.animate([{ transform: "none" }, { transform: "scale(1.28)" }, { transform: "none" }], { duration: 420, easing: EASE });
  });
}
