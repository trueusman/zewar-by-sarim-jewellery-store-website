import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import productPages from "./product-pages.js";

export default defineConfig({ base: "./", plugins: [react(), productPages()] });
