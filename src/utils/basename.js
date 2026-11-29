// Deploy base path without the trailing slash ("/" for a root deploy). Follows Vite's `base`.
export const basename = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";
