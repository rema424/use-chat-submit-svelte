import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { svelte } from "@sveltejs/vite-plugin-svelte";

import { defineConfig } from "vite";

const projectRootDir = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  root: "demo",
  plugins: [svelte()],
  resolve: {
    alias: {
      "@lib": resolve(projectRootDir, "src"),
    },
  },
  server: {
    port: 3008,
    open: true,
  },
});
