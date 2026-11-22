import path from "node:path";
import { defineConfig } from "vite";

export default defineConfig(({ mode }) => {
  const isMain = mode === "main";

  return {
    publicDir: false,
    resolve: {
      alias: {
        ...(isMain && { "#": path.resolve(import.meta.dirname, "src/main") }),
        shared: path.resolve(import.meta.dirname, "src/shared"),
      },
    },
    build: {
      target: "node22",
      outDir: isMain ? "dist-electron" : "dist-electron/app/preload",
      lib: {
        entry: path.resolve(
          import.meta.dirname,
          isMain ? "src/app/main/index.ts" : "src/app/preload/index.ts",
        ),
        formats: [isMain ? "es" : "cjs"],
        fileName: () => isMain ? "app/main/index.js" : "index.cjs",
      },
      rolldownOptions: {
        external: ["electron", /^node:/],
      },
    },
  };
});
