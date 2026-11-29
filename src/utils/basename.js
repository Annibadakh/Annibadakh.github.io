// "/" in dev and on Netlify, "/my-portfolio" on GitHub Pages.
export const basename = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";
