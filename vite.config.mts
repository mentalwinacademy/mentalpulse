import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

const entry = process.env.ADN_UI_ENTRY || "praticien";
const names: Record<string, string> = {
  praticien: "ADNReact",
  client: "ADNClient",
  coach: "ADNCoach",
  administration: "ADNAdmin",
  respiration: "ADNResp",
};
if (!names[entry]) throw new Error("Entrée inconnue");
export default defineConfig({
  publicDir: false,
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  plugins: [react()],
  build: {
    outDir: `.build/ui/${entry}`,
    emptyOutDir: true,
    target: ["es2022", "safari16"],
    manifest: true,
    sourcemap: false,
    lib: {
      entry: resolve(`src/entries/${entry}.tsx`),
      name: names[entry],
      formats: ["iife"],
      fileName: () => `${entry}.js`,
    },
  },
});
