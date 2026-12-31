import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import googlePages from "./google-pages.js";
import panelLive from "./panel-live.js";

export default defineConfig({ plugins: [react(), googlePages(), panelLive()] });
