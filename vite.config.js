/* Settings of the build tool. The three helpers are in tools/ */
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import googlePages from "./tools/google-pages.js";
import panelLive from "./tools/panel-live.js";

export default defineConfig({ plugins: [react(), googlePages(), panelLive()] });
