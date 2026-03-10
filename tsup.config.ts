import { defineConfig } from "tsup";


export default defineConfig({
    entry: ["src/index.ts"],
    format: ["esm"],
    platform: "browser",
    target: "es2022",
    outDir: "dist",
    sourcemap: true,
    splitting: false,
    dts: true,
    clean: true,
    minify: false
});
