import { useEffect, useRef, useState } from "react";
import { useLight } from "../effects/light.js";
import { SearchIcon } from "./Icons.jsx";
import ProductImage from "./ProductImage.jsx";

const ZOOM = 2.2;  // same as .zoom.on in index.css
const HOLD = 260;  // how long a finger rests on the photo before it zooms in, in milliseconds
const ABOVE = 50;  // the zoomed spot is this far above the finger, so the finger does not cover it
const clamp = n => Math.max(0, Math.min(100, n));
const width = (src, w) => src.replace(/([?&]w=)\d+/, `$1${w}`);

/* The product's own photos ("views" in shop.js), plus a close-up of the first when there are fewer than four */
const anglesOf = ({ image, views = [] }) => {
  const angles = [image, ...views].map(photo => ({ photo, close: false }));
  return angles.length < 4 ? [...angles, { photo: image, close: true }] : angles;
};

/* The big photo on a product page.
   Click, tap or Enter: shows the next angle; the small photos pick one.
   Zoom: a mouse zooms in where it points. A finger that stays on the photo does the same until it is lifted; the button
   keeps the zoom open, then drag to look around. */
export default function ZoomPhoto({ product }) {
  const frame = useRef();
  const point = useRef({ x: 50, y: 50 });
  const touch = useRef(null);
  const finger = useRef({});  // holding: the finger has zoomed in; start, timer: it may still become a tap or a scroll
  const [on, setOn] = useState(false);
  const [{ now, before }, setShown] = useState({ now: 0, before: null });
  const [sharp, setSharp] = useState({});
  const [loadAll, setLoadAll] = useState(false);

  /* the first photo gets the connection to itself; on slow internet the others wait for a tap */
  const light = useLight();
  useEffect(() => {
    if (light) return;
    const timer = setTimeout(() => setLoadAll(true), 1200);
    return () => clearTimeout(timer);
  }, [light]);

  const photos = [product.image, ...(product.views || [])];
  const angles = anglesOf(product);
  const shown = photos.indexOf(angles[now].photo);  // which photo is on top
  const under = before === null ? -1 : photos.indexOf(angles[before].photo);
  const closeAt = product.detail ? { transformOrigin: product.detail } : undefined;

  const aim = (x, y) => {
    point.current = { x: clamp(x), y: clamp(y) };
    frame.current.style.setProperty("--x", `${point.current.x}%`);
    frame.current.style.setProperty("--y", `${point.current.y}%`);
  };
  const aimAt = (e, above = 0) => {
    const box = frame.current.getBoundingClientRect();
    aim((e.clientX - box.left) / box.width * 100, (e.clientY - above - box.top) / box.height * 100);
  };
  const open = () => {
    setOn(true);
    /* get a sharper copy the first time; the normal photo stays until it is ready */
    const photo = photos[shown], large = width(photo, 1800);
    if (large === photo || sharp[photo]) return;
    const img = new Image();
    img.onload = () => setSharp(s => ({ ...s, [photo]: large }));
    img.src = large;
  };
  const show = i => {
    setOn(false);
    setLoadAll(true);
    if (i !== now) setShown({ now: i, before: now });
  };

  const enter = e => { if (e.pointerType === "mouse") { aimAt(e); open(); } };
  const leave = e => { if (e.pointerType === "mouse") setOn(false); };
  const down = e => { touch.current = e.pointerType === "mouse" ? null : { x: e.clientX, y: e.clientY, moved: false }; };
  const move = e => {
    if (e.pointerType === "mouse") return on && aimAt(e);
    const last = touch.current;
    if (!on || !last || finger.current.holding) return;
    if (!last.moved && Math.hypot(e.clientX - last.x, e.clientY - last.y) < 6) return;
    const box = frame.current.getBoundingClientRect();
    aim(point.current.x - (e.clientX - last.x) / (box.width * (ZOOM - 1)) * 100,
      point.current.y - (e.clientY - last.y) / (box.height * (ZOOM - 1)) * 100);
    touch.current = { x: e.clientX, y: e.clientY, moved: true };
  };
  /* a finger that rests on the photo. These cannot be React's onTouch...: only a listener that is not passive can stop the page from scrolling */
  const held = useRef();
  held.current = e => {
    const f = finger.current, [spot] = e.touches;
    if (e.type === "touchstart") {
      clearTimeout(f.timer);
      if (on || e.touches.length > 1) return;
      f.start = { clientX: spot.clientX, clientY: spot.clientY };
      f.timer = setTimeout(() => { f.holding = true; aimAt(f.start, ABOVE); open(); }, HOLD);
    } else if (e.type === "touchmove") {
      if (f.holding) { e.preventDefault(); aimAt(spot, ABOVE); }
      else if (f.start && Math.hypot(spot.clientX - f.start.clientX, spot.clientY - f.start.clientY) > 8) clearTimeout(f.timer);  // a scroll
    } else {
      clearTimeout(f.timer);
      if (!f.holding) return;
      if (e.cancelable) e.preventDefault();  // no click after it, which would show the next angle
      f.holding = false;
      setOn(false);
    }
  };
  useEffect(() => {
    const el = frame.current?.querySelector(".photos"), run = e => held.current(e), names = ["touchstart", "touchmove", "touchend", "touchcancel"];
    if (!el) return;
    for (const name of names) el.addEventListener(name, run, { passive: name === "touchstart" });
    return () => { clearTimeout(finger.current.timer); for (const name of names) el.removeEventListener(name, run); };
  }, [product.id]);

  if (!product.image) return <div className="pic big"><ProductImage product={product} /></div>;

  const click = e => {
    const tap = e.detail !== 0 && touch.current;
    if (tap && tap.moved) return;
    if (on && tap) return setOn(false);  // a tap closes the zoom first
    show((now + 1) % angles.length);
  };

  return (
    <div>
      <div className={`pic big zoom${on ? " on" : ""}`} ref={frame}>
        <button type="button" className="photos" aria-label={`${product.name}, angle ${now + 1} of ${angles.length}. Show the next angle`}
          onPointerEnter={enter} onPointerLeave={leave} onPointerDown={down} onPointerMove={move} onClick={click}
          onContextMenu={e => { if (finger.current.start) e.preventDefault(); }}>
          {photos.map((photo, i) => (i === 0 || i === shown || loadAll) && (
            <span key={photo} className={i === shown ? "now" : i === under ? "before" : undefined}>
              <span className={`angle${i === shown && angles[now].close ? " close" : ""}`} style={closeAt}>
                <ProductImage product={i ? { ...product, focus: undefined } : product} src={sharp[photo] || photo} />
              </span>
            </span>
          ))}
          <span className="count" aria-hidden="true">{now + 1} / {angles.length}</span>
        </button>
        <button type="button" className="zoom-icon" aria-pressed={on} aria-label="Zoom photo"
          onClick={() => { if (on) return setOn(false); aim(50, 50); open(); }}><SearchIcon /><span>{on ? "Close" : "Hold to zoom"}</span></button>
      </div>
      <div className="thumbs">
        {angles.map(({ photo, close }, i) => (
          <button key={i} type="button" aria-label={`Angle ${i + 1}`} aria-current={i === now || undefined} onClick={() => show(i)}>
            <span className={`angle${close ? " close" : ""}`} style={closeAt}>
              <img src={width(photo, 200)} alt="" className={product.mono ? "mono" : undefined}
                style={product.focus && photo === product.image ? { objectPosition: product.focus } : undefined} />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
