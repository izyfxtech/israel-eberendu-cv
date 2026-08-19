import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Plain Vite SPA config — no server framework. Build output is a static
// bundle deployable to any static host (Cloudflare Pages, Netlify, Vercel,
// GitHub Pages, etc).
export default defineConfig({
  plugins: [tailwindcss(), viteReact()],
  css: {
    transformer: "lightningcss" as const,
  },
  resolve: {
    tsconfigPaths: true,
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    host: true,
    port: 8080,
  },
});
