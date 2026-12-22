import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The site is served from GitHub Pages under the repository name.
export default defineConfig(({ command }) => ({
  base: command === "build" ? "/TamirBanay-movies-app-frontend--live/" : "/",
  plugins: [react()],
  server: { port: 3000, open: true },
  build: { outDir: "build", chunkSizeWarningLimit: 1000 },
}));
