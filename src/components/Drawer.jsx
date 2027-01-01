/* The panel that slides in from a side: the menu, the enquiry bag and the stone game stand in it */
import { useEffect, useRef } from "react";
import { CloseIcon } from "./Icons.jsx";

export default function Drawer({ title, side, open, onClose, head, children }) {
  const dialog = useRef();
  useEffect(() => {
    if (open && !dialog.current.open) dialog.current.showModal();
    if (!open && dialog.current.open) dialog.current.close();
  }, [open]);

  return (
    <dialog ref={dialog} className={`drawer ${side}`} aria-label={title} onClose={onClose}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="dhead">
        {head ?? <h2>{title}</h2>}
        <button type="button" aria-label="Close" onClick={onClose}><CloseIcon /></button>
      </div>
      {children}
    </dialog>
  );
}
