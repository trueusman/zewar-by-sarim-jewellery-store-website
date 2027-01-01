/* A photo of a piece, with a grey place until it has loaded */
import { useState } from "react";

export default function ProductImage({ product, src = product.image }) {
  const [loading, setLoading] = useState(true);
  if (!product.image) return <span>Photo coming soon</span>;

  const done = () => setLoading(false);
  const className = [product.mono && "mono", loading && "loading"].filter(Boolean).join(" ");
  return (
    <img src={src} alt={product.name} loading="lazy" onLoad={done} onError={done}
      className={className || undefined}
      style={product.focus ? { objectPosition: product.focus } : undefined} />
  );
}
