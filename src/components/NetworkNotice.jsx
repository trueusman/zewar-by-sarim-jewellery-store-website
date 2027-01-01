/* The line that says the internet is slow or gone (lib/network.js measures it) */
import { useEffect, useState } from "react";
import { useNetwork } from "../lib/network.js";
import { CloseIcon } from "./Icons.jsx";

const MESSAGES = {
  slow: "Your internet is slow. Some moving parts are resting so the photos can load first.",
  offline: "No internet connection. Photos will load when you are back online.",
  back: "You are back online."
};

export default function NetworkNotice() {
  const status = useNetwork();
  const [closed, setClosed] = useState("");
  /* a closed slow notice stays closed; losing the connection is always news */
  useEffect(() => { if (status === "back") setClosed(""); }, [status]);

  const text = status !== closed && MESSAGES[status];
  return (
    <div className="net" role="status">
      {text && <div><p>{text}</p><button onClick={() => setClosed(status)} aria-label="Close message"><CloseIcon /></button></div>}
    </div>
  );
}
