import { useEffect, useRef, useState } from "react";
import { SearchIcon } from "./Icons.jsx";
import ProductImage from "./ProductImage.jsx";

const ZOOM = 2.2;  // same as .zoom.on in index.css
const clamp = n => Math.max(0, Math.min(100, n));
const width = (src, w) => src.replace(/([?&]w=)\d+/, `$1${w}`);

/* A piece with more photos ("views" in shop.js) shows those, plus a close-up when there are fewer than four.
   A piece with only one photo has that photo turned in 3D instead; add "views" and the turning goes away by itself. */
const TILTS = ["", "left", "right", "above", "close"];
const anglesOf = ({ image, views }) => {
  if (!views?.length) return TILTS.map(tilt => ({ photo: image, tilt }));
  const angles = [image, ...views].map(photo => ({ photo, tilt: "" }));
  return angles.length < 4 ? [...angles, { photo: image, tilt: "close" }] : angles;
};

const Behind = ({ product: { image, focus, mono } }) => (
  <img src={width(image, 200)} alt="" className={`behind${mono ? " mono" : ""}`} style={focus ? { objectPosition: focus } : undefined} />
);

/* The big photo on a product page.
   Click, tap or Enter: shows the next angle; the small photos pick one.
   Zoom: a mouse zooms in where it points; on touch use the round button, then drag to look around. */
export default function ZoomPhoto({ product }) {
  const frame = useRef();
  const point = useRef({ x: 50, y: 50 });
  const touch = useRef(null);
  const [on, setOn] = useState(false);
  const [{ now, before }, setShown] = useState({ now: 0, before: null });
  const [sharp, setSharp] = useState({});
  const [loadAll, setLoadAll] = useState(false);

  /* the first photo gets the connection to itself */
  useEffect(() => {
    const timer = setTimeout(() => setLoadAll(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (!product.image) return <div className="pic big"><ProductImage product={product} /></div>;

  const turns = !product.views?.length;
  const photos = turns ? [product.image] : [product.image, ...product.views];
  const angles = anglesOf(product);
  const shown = photos.indexOf(angles[now].photo);  // which photo is on top
  const under = before === null ? -1 : photos.indexOf(angles[before].photo);
  const closeAt = product.detail ? { transformOrigin: product.detail } : undefined;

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
    if (!on || !last) return;
    if (!last.moved && Math.hypot(e.clientX - last.x, e.clientY - last.y) < 6) return;
    const box = frame.current.getBoundingClientRect();
    aim(point.current.x - (e.clientX - last.x) / (box.width * (ZOOM - 1)) * 100,
      point.current.y - (e.clientY - last.y) / (box.height * (ZOOM - 1)) * 100);
    touch.current = { x: e.clientX, y: e.clientY, moved: true };
  };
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
          onPointerEnter={enter} onPointerLeave={leave} onPointerDown={down} onPointerMove={move} onClick={click}>
          {photos.map((photo, i) => (i === 0 || i === shown || loadAll) && (
            <span key={photo} className={i === shown ? "now" : i === under ? "before" : undefined}>
              {turns && <Behind product={product} />}
              <span className={`angle ${i === shown ? angles[now].tilt : ""}`} style={closeAt}>
                <ProductImage product={i ? { ...product, focus: undefined } : product} src={sharp[photo] || photo} />
              </span>
            </span>
          ))}
          <span className="count" aria-hidden="true">{now + 1} / {angles.length}</span>
        </button>
        <button type="button" className="zoom-icon" aria-pressed={on} aria-label="Zoom photo"
          onClick={() => { if (on) return setOn(false); aim(50, 50); open(); }}><SearchIcon /></button>
      </div>
      <div className="thumbs">
        {angles.map(({ photo, tilt }, i) => (
          <button key={photo + tilt} type="button" aria-label={`Angle ${i + 1}`} aria-current={i === now || undefined} onClick={() => show(i)}>
            {turns && tilt && <Behind product={product} />}
            <span className={`angle ${tilt}`} style={closeAt}>
              <img src={width(photo, 200)} alt="" className={product.mono ? "mono" : undefined}
                style={product.focus && photo === product.image ? { objectPosition: product.focus } : undefined} />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
