import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { svelte } from "@sveltejs/vite-plugin-svelte";

import { defineConfig } from "vitest/config";

const projectRootDir = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  root: projectRootDir,
  plugins: [
    svelte({
      compilerOptions: {
        runes: true,
      },
      hot: false,
    }),
  ],
  resolve: {
    alias: {
      "@lib": resolve(projectRootDir, "src"),
    },
    conditions: ["browser"],
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    include: ["tests/**/*.test.ts"],
    reporters: ["verbose"],
  },
});
