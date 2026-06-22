import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  // Served from https://<user>.github.io/eat-n-split/, so assets must be
  // referenced relative to that subpath instead of the domain root.
  base: "/eat-n-split/",
  plugins: [react(), tailwindcss()],
});
