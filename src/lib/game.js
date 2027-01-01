/* The stone game's rules: which discount a visitor finds, and that they get only one. The numbers are in data/shop.js. */
import { createContext, useState } from "react";
import { SHOP } from "../data/shop.js";

export const Prize = createContext(null);  // the discount that can still be used, or null

const DAY = 24 * 60 * 60 * 1000;
const read = key => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage is blocked */ } };

const below = n => crypto.getRandomValues(new Uint32Array(1))[0] % n;
const LETTERS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";  // none that look alike

export function pickDiscount({ discounts, days } = SHOP.game) {
  let left = below(discounts.reduce((sum, s) => sum + s.chance, 0));
  const { percent } = discounts.find(s => (left -= s.chance) < 0);
  const until = new Date(Date.now() + days * DAY).setHours(23, 59, 59, 0);
  return { percent, until, code: `ZS${percent}-${Array.from({ length: 5 }, () => LETTERS[below(LETTERS.length)]).join("")}` };
}

const valid = p => p && p.percent > 0 && p.until > 0 && typeof p.code === "string" ? p : null;

export function useGame() {
  const [prize, setPrize] = useState(() => { const kept = valid(read("stone")); return kept?.opened ? kept : null; });
  const [hidden, setHidden] = useState(() => !!read("stone-card"));
  const [quiet, setQuiet] = useState(() => !!read("quiet"));
  return {
    quiet,
    setQuiet(now) { setQuiet(now); write("quiet", now ? 1 : 0); },
    prize,
    usable: prize && prize.until > Date.now() ? prize : null,
    /* chosen and kept at the first hit, so loading the page again gives the same discount */
    start() {
      const kept = valid(read("stone")) ?? pickDiscount();
      write("stone", kept);
      return kept;
    },
    finish(found) {
      const opened = { ...found, opened: true };
      write("stone", opened);
      setPrize(opened);
    },
    cardHidden: hidden,
    hideCard() { setHidden(true); write("stone-card", 1); }
  };
}
