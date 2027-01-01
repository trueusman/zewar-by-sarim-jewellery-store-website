import { createContext, useContext, useState } from "react";
import { findProduct } from "../lib/utils.js";

/* the saved pieces, given by App.jsx: { ids, toggle } */
export const Saved = createContext({ ids: [], toggle: () => {} });

const SHAPE = "M17.5,1.917a6.4,6.4,0,0,0-5.5,3.3,6.4,6.4,0,0,0-5.5-3.3A6.8,6.8,0,0,0,0,8.967c0,4.547,4.786,9.513,8.8,12.88a4.974,4.974,0,0,0,6.4,0C19.214,18.48,24,13.514,24,8.967A6.8,6.8,0,0,0,17.5,1.917Z";
const HOLE = "m-3.585,18.4a2.973,2.973,0,0,1-3.83,0C4.947,16.006,2,11.87,2,8.967a4.8,4.8,0,0,1,4.5-5.05A4.8,4.8,0,0,1,11,8.967a1,1,0,0,0,2,0,4.8,4.8,0,0,1,4.5-5.05A4.8,4.8,0,0,1,22,8.967C22,11.87,19.053,16.006,13.915,20.313Z";

/* Saves a piece: the heart fills with a pop and a few sparks fly out.
   text: also writes Save or Saved beside the heart */
export default function HeartButton({ id, text }) {
  const { ids, toggle } = useContext(Saved);
  const [popped, setPopped] = useState(false);  // only a click plays the animation, not opening the page
  const saved = ids.includes(id);
  return (
    <button type="button" className={`like${text ? " with-text" : ""}${popped && saved ? " pop" : ""}`} aria-pressed={saved}
      aria-label={text ? undefined : `Save ${findProduct(id).name}`} onClick={() => { setPopped(true); toggle(id); }}>
      <span aria-hidden="true">
        <svg viewBox="0 0 24 24"><path d={saved ? SHAPE : SHAPE + HOLE} /></svg>
        <svg className="sparks" viewBox="0 0 100 100"><path d="M10 10l10 10M10 50h10M20 80l10-10M90 10L80 20M90 50H80M80 80L70 70" /></svg>
      </span>
      {text && (saved ? "Saved" : "Save")}
    </button>
  );
}
