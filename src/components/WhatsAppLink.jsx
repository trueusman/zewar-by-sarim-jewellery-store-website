import { useContext } from "react";
import { Prize } from "../lib/game.js";
import { discountText, external, waLink } from "../lib/utils.js";

/* A link that opens WhatsApp with a message. A discount from the stone game is written under it by itself,
   so it counts for whatever the customer asks about, also days later. */
export default function WhatsAppLink({ text, children, ...rest }) {
  const prize = useContext(Prize);
  return <a {...rest} {...external} href={waLink(prize ? `${text}\n\n${discountText(prize)}` : text)}>{children}</a>;
}
