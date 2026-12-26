import Drawer from "./Drawer.jsx";
import NavLinks from "./NavLinks.jsx";

export default function MenuDrawer({ open, onClose }) {
  return (
    <Drawer title="Menu" side="left" open={open} onClose={onClose}>
      <nav aria-label="Mobile" onClick={e => { if (e.target.closest("a")) onClose(); }}>
        <NavLinks />
        <a href="#/contact">Contact</a>
      </nav>
    </Drawer>
  );
}
