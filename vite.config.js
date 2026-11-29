import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The site is served from the root of annibadakh.github.io (user Pages repo), Netlify and local dev alike.
// Only VITE_* variables are exposed to the client (Vite default); do not inject process.env.
export default defineConfig({
  base: "/",
  plugins: [react()],
  server: { host: true, port: 5173 },
});
