/* Start of the site: draws App into index.html and hides the loading screen */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { hideSplash } from "./effects/splash.js";
import "./index.css";

createRoot(document.getElementById("root")).render(<StrictMode><App /></StrictMode>);
hideSplash();
