/* The sizes of a piece (SIZES in data/shop.js). A kind without sizes shows nothing */
import { SHOP, SIZES } from "../data/shop.js";
import { weightText } from "../lib/utils.js";

const FEW = 8;  // up to this many sizes are shown as buttons, more go in a menu

export default function SizePicker({ product, value, onChange }) {
  const sizes = SIZES[product.type];
  if (!sizes) return null;
  const { label, options } = sizes;
  const weighs = product.grams || product.weight;

  if (options.length > FEW) return (
    <label>{label}
      <select value={value} onChange={e => onChange(e.target.value)}>
        <option value="">{SHOP.noSizeText}</option>
        {options.map(size => <option key={size} value={size}>{size}{weighs && ` / ${weightText(product, size)}`}</option>)}
      </select>
    </label>
  );

  return (
    <fieldset className="sizes">
      <legend>{label}</legend>
      {["", ...options].map(size => (
        <label key={size}>
          <input type="radio" name="size" value={size} checked={value === size} onChange={() => onChange(size)} />
          <span>{size || SHOP.noSizeText}{size && weighs && <small>{weightText(product, size)}</small>}</span>
        </label>
      ))}
    </fieldset>
  );
}
