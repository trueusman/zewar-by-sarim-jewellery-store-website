/* Finds out whether the visitor's internet is fine, slow or gone */
import { useEffect, useState } from "react";
import { SHOP } from "../data/shop.js";
import { reportSlow } from "../effects/light.js";

const PATIENCE = 5000;  // how long a visible photo may take before we check the internet
const RECHECK = 5000;   // pause between two checks
const HEARTBEAT = 15000; // how often to look for a lost connection while all is well
const SLOW = 1200;      // our small logo normally arrives in well under this many ms
const TIMEOUT = 4000;   // no answer in this long is slow for certain

const failed = img => img.complete && !img.naturalWidth && Boolean(img.currentSrc || img.src);

function onScreen(img) {
  const box = img.getBoundingClientRect();
  return box.width > 0 && box.bottom > 0 && box.right > 0 && box.top < window.innerHeight && box.left < window.innerWidth;
}

const photoMissing = () => [...document.images].some(img => (!img.complete || failed(img)) && onScreen(img));

function retryFailedPhotos() {
  [...document.images].filter(failed).forEach(img => { img.src = img.src; });
}

/* On localhost our own files load even without internet, so ask the live site instead. */
const isLocal = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname);
const CHECK_URL = isLocal ? SHOP.siteUrl + SHOP.logoMark : SHOP.logoMark;

const wait = ms => new Promise(done => setTimeout(done, ms));

/* Asks for our own small logo to see how the visitor's internet is doing.
   If this is quick, a missing photo is not the internet's fault. */
async function ask(method) {
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), TIMEOUT);
  const start = performance.now();
  try {
    const reply = await fetch(`${CHECK_URL}?net=${Date.now()}`, { method, cache: "no-store", signal: abort.signal });
    await reply.arrayBuffer();
    return performance.now() - start > SLOW ? "slow" : "good";
  } catch {
    return abort.signal.aborted ? "stuck" : "offline";
  } finally { clearTimeout(timer); }
}

/* navigator.onLine only knows about WiFi or cable, not whether internet really comes
   through, so a failed request counts too. One bad answer can be chance, so ask twice. */
async function checkInternet(method) {
  if (!navigator.onLine) return "offline";
  const first = await ask(method);
  if (first === "good") return "good";
  if (first === "stuck") return "slow";
  if (first === "offline") await wait(1500);
  const second = await ask(method);
  return second === "stuck" ? "slow" : second;
}

/* "" (nothing to say), "slow", "offline" or "back" */
export function useNetwork() {
  const [status, setStatus] = useState(navigator.onLine ? "" : "offline");

  useEffect(() => {
    let current = navigator.onLine ? "" : "offline";
    let waitingSince = 0, lastCheck = Date.now() - RECHECK, checking = false, stopped = false, backTimer;

    const show = next => {
      if (next === current) return;
      clearTimeout(backTimer);
      current = next;
      setStatus(next);
      if (next === "back") backTimer = setTimeout(() => show(""), 3000);
    };

    const check = async (method = "GET") => {
      if (checking) return;
      checking = true;
      const result = await checkInternet(method);
      checking = false;
      lastCheck = Date.now();
      if (stopped) return;
      reportSlow(result !== "good");
      if (result === "offline") return show("offline");
      if (current === "offline") { retryFailedPhotos(); waitingSince = 0; return show("back"); }
      if (result === "slow" && photoMissing()) { retryFailedPhotos(); return show("slow"); }
      if (current === "slow") show("");
    };

    const tick = () => {
      if (document.hidden) { waitingSince = 0; return; }
      const now = Date.now();
      if (current === "offline") { if (now - lastCheck > RECHECK) check(); return; }
      if (!photoMissing()) {
        waitingSince = 0;
        if (current === "slow") show("");
        if (now - lastCheck > HEARTBEAT) check("HEAD");
        return;
      }
      waitingSince ||= now;
      if (now - waitingSince >= PATIENCE && now - lastCheck > RECHECK) check();
    };

    const goOnline = () => check();
    const goOffline = () => { reportSlow(true); show("offline"); };
    const timer = setInterval(tick, 1000);
    window.addEventListener("offline", goOffline);
    window.addEventListener("online", goOnline);
    return () => {
      stopped = true;
      clearInterval(timer);
      clearTimeout(backTimer);
      window.removeEventListener("offline", goOffline);
      window.removeEventListener("online", goOnline);
    };
  }, []);

  return status;
}
