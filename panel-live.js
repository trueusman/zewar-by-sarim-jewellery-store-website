import { unwatchFile, watchFile } from "node:fs";
import { bringPieces } from "./tools/pieces.mjs";

/* ONLY ON THIS COMPUTER: the panel next door (../zewar-admin) touches this file when something was saved, and the local
   website gets the pieces again. Online, saving in the panel starts a new build instead. */
const SAVED = new URL("../zewar-admin/.local/saved", import.meta.url).pathname;

export default function panelLive() {
  return {
    name: "panel-live",
    apply: "serve",
    configureServer(server) {
      const saved = () => bringPieces().catch(error => server.config.logger.error(`pieces: ${error.message}`));
      watchFile(SAVED, { interval: 400 }, saved);
      server.httpServer?.once("close", () => unwatchFile(SAVED, saved));
    }
  };
}
