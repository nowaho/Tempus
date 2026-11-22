import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import path from "path";
import tailwindcss from "@tailwindcss/vite";
import svgr from "vite-plugin-svgr";

import { cspPlugin } from "./cspConfig.ts";

// https://vite.dev/config/
export default defineConfig({
  root: path.resolve(import.meta.dirname, "src/app/renderer"),
  publicDir: path.resolve(import.meta.dirname, "public"),
  plugins: [react(), tailwindcss(), svgr(), cspPlugin()],
  resolve: {
    alias: {
      "@ren": path.resolve(import.meta.dirname, "./src/renderer"),
      "@ipc": path.resolve(import.meta.dirname, "./src/shared/ipc"),
    },
  },
  base: "./",
  build: {
    outDir: path.resolve(import.meta.dirname, "dist-react"),
    emptyOutDir: true,
  },
  server: {
    port: 5123,
    strictPort: true,
  },
});
