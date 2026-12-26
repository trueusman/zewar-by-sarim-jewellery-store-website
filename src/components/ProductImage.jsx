export default function ProductImage({ product }) {
  if (!product.image) return <span>Photo coming soon</span>;
  return (
    <img src={product.image} alt={product.name} loading="lazy"
      className={product.mono ? "mono" : undefined}
      style={product.focus ? { objectPosition: product.focus } : undefined} />
  );
}
