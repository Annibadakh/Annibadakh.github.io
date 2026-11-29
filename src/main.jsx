import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ThemeProvider } from "./context/ThemeContext";
import "./index.css";
import { basename } from "./utils/basename";

const root = document.getElementById("root");
const app = (
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);

// Prerendered pages already contain the HTML for their own path: attach to it.
// Anything else (the empty 404 fallback, or a server that answers unknown paths with another
// page's HTML) renders from scratch.
const here = window.location.pathname.slice(basename === "/" ? 0 : basename.length).replace(/\/?$/, "/");
if (root.hasChildNodes() && root.dataset.prerendered === here) {
  ReactDOM.hydrateRoot(root, app);
} else {
  root.textContent = "";
  ReactDOM.createRoot(root).render(app);
}
