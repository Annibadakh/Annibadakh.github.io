// Build step: turn the single-page app into real HTML pages that search engines and link
// previews can read without running JavaScript. Also writes sitemap.xml, robots.txt and 404.html.
//
// Runs after `vite build` (client) and `vite build --ssr src/entry-server.jsx --outDir dist-ssr`.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrEntry = ["entry-server.js", "entry-server.mjs"].map((f) => path.join(root, "dist-ssr", f)).find(fs.existsSync);
const { render, pages, SITE_URL, OG_IMAGE, structuredData } = await import(pathToFileURL(ssrEntry).href);

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function headTags(page, { noindex = false } = {}) {
  const url = `${SITE_URL}${page.path}`;
  return [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta name="robots" content="${noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}" />`,
    `<meta property="og:type" content="${page.type === "article" ? "article" : page.path === "/" ? "profile" : "website"}" />`,
    `<meta property="og:site_name" content="Aniket Badakh" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Aniket Badakh, software engineer" />`,
    page.path === "/" ? `<meta property="profile:first_name" content="Aniket" />\n    <meta property="profile:last_name" content="Badakh" />` : "",
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(page.title)}" />`,
    `<meta name="twitter:description" content="${esc(page.description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    `<script type="application/ld+json">${JSON.stringify(structuredData(page)).replace(/</g, "\\u003c")}</script>`,
  ]
    .filter(Boolean)
    .join("\n    ");
}

const withHead = (html, tags) => html.replace(/<!-- seo:start[\s\S]*?seo:end -->/, tags);

for (const page of pages) {
  const appHtml = render(page.path);
  const html = withHead(template, headTags(page)).replace('<div id="root"></div>', `<div id="root" data-prerendered="${page.path}">${appHtml}</div>`);
  const outDir = path.join(dist, page.path);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "index.html"), html);
  console.log(`prerendered ${page.path} (${Math.round(appHtml.length / 1024)} KB of HTML)`);
}

// Fallback for unknown paths: empty shell, not indexed. GitHub Pages serves 404.html; Netlify uses _redirects.
const notFound = { path: "/404", title: "Page not found | Aniket Badakh", description: "This page doesn't exist.", type: "website" };
fs.writeFileSync(path.join(dist, "404.html"), withHead(template, headTags(notFound, { noindex: true })));

const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map((p) => `  <url>\n    <loc>${SITE_URL}${p.path}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${p.path === "/" ? "1.0" : p.type === "collection" ? "0.9" : "0.8"}</priority>\n  </url>`)
  .join("\n")}
</urlset>
`
);
fs.writeFileSync(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
// The site used to live at /my-portfolio/ (before the repo became Annibadakh.github.io).
// Each old page gets a redirect page so shared links and search results still land on the right page.
const LEGACY = "/my-portfolio";
const redirectHtml = (target) => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Moved to ${target}</title>
    <link rel="canonical" href="${target}" />
    <meta name="robots" content="noindex, follow" />
    <meta http-equiv="refresh" content="0; url=${target}" />
    <script>location.replace(${JSON.stringify(target)} + location.hash);</script>
  </head>
  <body>
    <p>This page has moved to <a href="${target}">${target}</a>.</p>
  </body>
</html>
`;
for (const page of pages) {
  const dir = path.join(dist, LEGACY, page.path);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), redirectHtml(`${SITE_URL}${page.path}`));
}
console.log(`wrote ${pages.length} redirects from ${LEGACY}/`);

fs.rmSync(path.join(root, "dist-ssr"), { recursive: true, force: true });
console.log("wrote 404.html, sitemap.xml, robots.txt");
