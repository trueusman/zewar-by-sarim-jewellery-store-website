import { useRef, useState } from "react";
import { SearchIcon } from "./Icons.jsx";
import ProductImage from "./ProductImage.jsx";

const ZOOM = 2.2;  // same as .zoom.on in index.css
const clamp = n => Math.max(0, Math.min(100, n));

/* The big photo on a product page. Mouse: zooms in where the pointer is and follows it.
   Touch: tap to zoom, drag to look around, tap again to close. Keyboard: Enter. */
export default function ZoomPhoto({ product }) {
  const frame = useRef();
  const point = useRef({ x: 50, y: 50 });
  const touch = useRef(null);
  const [on, setOn] = useState(false);
  const [src, setSrc] = useState(product.image);

  if (!product.image) return <div className="pic big"><ProductImage product={product} /></div>;

  const aim = (x, y) => {
    point.current = { x: clamp(x), y: clamp(y) };
    frame.current.style.setProperty("--x", `${point.current.x}%`);
    frame.current.style.setProperty("--y", `${point.current.y}%`);
  };
  const aimAt = e => {
    const box = frame.current.getBoundingClientRect();
    aim((e.clientX - box.left) / box.width * 100, (e.clientY - box.top) / box.height * 100);
  };
  const open = () => {
    setOn(true);
    /* get a sharper copy the first time; the normal photo stays until it is ready */
    const large = product.image.replace(/([?&]w=)\d+/, "$11800");
    if (large === src) return;
    const img = new Image();
    img.onload = () => setSrc(large);
    img.src = large;
  };

  const enter = e => { if (e.pointerType === "mouse") { aimAt(e); open(); } };
  const leave = e => { if (e.pointerType === "mouse") setOn(false); };
  const down = e => { touch.current = e.pointerType === "mouse" ? null : { x: e.clientX, y: e.clientY, moved: false }; };
  const move = e => {
    if (e.pointerType === "mouse") return aimAt(e);
    const last = touch.current;
    if (!on || !last) return;
    if (!last.moved && Math.hypot(e.clientX - last.x, e.clientY - last.y) < 6) return;
    const { width, height } = frame.current.getBoundingClientRect();
    aim(point.current.x - (e.clientX - last.x) / (width * (ZOOM - 1)) * 100,
      point.current.y - (e.clientY - last.y) / (height * (ZOOM - 1)) * 100);
    touch.current = { x: e.clientX, y: e.clientY, moved: true };
  };
  const click = e => {
    const keyboard = e.detail === 0;
    if (!keyboard && (!touch.current || touch.current.moved)) return;
    if (on) return setOn(false);
    if (keyboard) aim(50, 50); else aimAt(e);
    open();
  };

  return (
    <button type="button" className={`pic big zoom${on ? " on" : ""}`} ref={frame} aria-pressed={on} aria-label={`Zoom photo of ${product.name}`}
      onPointerEnter={enter} onPointerLeave={leave} onPointerDown={down} onPointerMove={move} onClick={click}>
      <ProductImage product={product} src={src} />
      <i className="zoom-icon"><SearchIcon /></i>
    </button>
  );
}
