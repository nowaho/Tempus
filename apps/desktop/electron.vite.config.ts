import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "electron-vite";
import svgr from "vite-plugin-svgr";
import { cspPlugin } from "./cspConfig.ts";

const fromDesktop = (file: string) => resolve(import.meta.dirname, file);
const shared = fromDesktop("src/shared");

export default defineConfig({
  main: {
    build: {
      outDir: fromDesktop("dist-electron/app/main"),
      rolldownOptions: {
        input: fromDesktop("src/app/main/index.ts"),
      },
    },
    resolve: {
      alias: { "#": fromDesktop("src/main"), shared },
    },
  },
  preload: {
    build: {
      outDir: fromDesktop("dist-electron/app/preload"),
      externalizeDeps: false,
      rolldownOptions: {
        input: fromDesktop("src/app/preload/index.ts"),
        output: {
          format: "cjs",
          entryFileNames: "index.cjs",
          codeSplitting: false,
        },
      },
    },
    resolve: {
      alias: { shared },
    },
  },
  renderer: {
    root: fromDesktop("src/app/renderer"),
    publicDir: fromDesktop("public"),
    build: {
      outDir: fromDesktop("dist-react"),
      minify: true,
      rolldownOptions: {
        input: fromDesktop("src/app/renderer/index.html"),
      },
    },
    resolve: {
      alias: { "@": fromDesktop("src/renderer"), shared },
    },
    plugins: [react(), tailwindcss(), svgr(), cspPlugin()],
    server: {
      port: 5123,
      strictPort: true,
    },
  },
});
