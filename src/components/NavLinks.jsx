import { NAV } from "../utils.js";

export default function NavLinks() {
  return NAV.map(({ id, name }) => <a key={id} href={`#/c/${id}`}>{name}</a>);
}
