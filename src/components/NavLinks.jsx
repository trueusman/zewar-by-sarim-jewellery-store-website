import { NAV } from "../utils.js";

export default function NavLinks({ current }) {
  return NAV.map(({ id, name }) => <a key={id} href={`#/c/${id}`} aria-current={id === current ? "page" : undefined}>{name}</a>);
}
