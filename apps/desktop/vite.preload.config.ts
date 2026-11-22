import { defineConfig } from "vite";
import path from "node:path";

export default defineConfig({
  publicDir: false,
  build: {
    target: "node22",
    outDir: "dist-electron/app/preload",
    lib: {
      entry: path.resolve(import.meta.dirname, "src/app/preload/index.ts"),
      formats: ["cjs"],
      fileName: () => "index.cjs",
    },
    rolldownOptions: {
      external: ["electron"],
    },
  },
});
