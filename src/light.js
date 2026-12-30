import { useSyncExternalStore } from "react";

/* Light mode: while the visitor's internet is slow, or they asked their phone to save data, the parts that
   fetch photos or files by themselves rest (the hero slides, the moving rows, the 3D stones, the Google reviews).
   Animations that need no internet go on.
   Two things tell us: what the browser reports (Chrome, Android) and our own check in network.js (every browser). */
const CALM_DOWN = 15000;  // good internet has to last this long before everything starts again

const link = navigator.connection;
const reported = () => Boolean(link && (link.saveData || /2g|3g/.test(link.effectiveType)));

const listeners = new Set();
let measured = false, light = reported(), timer;

const set = next => {
  if (next === light) return;
  light = next;
  listeners.forEach(tell => tell());
};
const update = () => {
  clearTimeout(timer);
  if (measured || reported()) set(true);
  else if (light) timer = setTimeout(() => set(false), CALM_DOWN);
};
link?.addEventListener?.("change", update);

/* network.js: the check says the internet is slow or gone (true), or fine (false) */
export const reportSlow = slow => { measured = slow; update(); };

export const isLight = () => light;
const subscribe = tell => { listeners.add(tell); return () => listeners.delete(tell); };
export const useLight = () => useSyncExternalStore(subscribe, isLight);
