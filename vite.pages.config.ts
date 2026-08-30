import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/job-searching-prep/",
  build: { outDir: "docs", emptyOutDir: true },
});
