import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  dts: {
    resolve: true,
  },
  sourcemap: true,
  clean: true,
  target: "es2019",
  minify: false,
  treeshake: true,
  splitting: false,
  external: ["svelte"],
});
