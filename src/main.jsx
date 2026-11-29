import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ThemeProvider } from "./context/ThemeContext";
import "./index.css";
import { basename } from "./utils/basename";

// Old links from when the site lived at /my-portfolio/: send them to the same path at the root.
// Known pages have static redirect pages; this catches anything else that falls through to 404.html.
if (window.location.pathname.startsWith("/my-portfolio")) {
  const rest = window.location.pathname.replace(/^\/my-portfolio\/?/, "/");
  window.location.replace(rest + window.location.search + window.location.hash);
}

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
