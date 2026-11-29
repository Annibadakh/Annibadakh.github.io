// Prefix a file in /public with the deploy base path (follows Vite's `base`).
export const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
