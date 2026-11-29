// Server entry used only at build time to prerender each page to static HTML (see scripts/prerender.mjs).
import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppRoutes } from "./App";
import { basename } from "./utils/basename";
import { ThemeProvider } from "./context/ThemeContext";

export { pages, SITE_URL, OG_IMAGE, structuredData } from "./data/seo";

export function render(path) {
  const location = basename === "/" ? path : `${basename}${path}`;
  return renderToString(
    <React.StrictMode>
      <ThemeProvider>
        <StaticRouter basename={basename} location={location} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <AppRoutes />
        </StaticRouter>
      </ThemeProvider>
    </React.StrictMode>
  );
}
