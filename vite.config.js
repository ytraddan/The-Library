import { defineConfig } from "vite";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  build: {
    // Make vite never use inline svgs and instead place them into assets folder
    assetsInlineLimit: 0,
    rolldownOptions: {
      output: {
        // Place main script next to html file and assets folder after build
        entryFileNames: "main.js",
      },
    },
  },
  resolve: {
    alias: {
      // Create alias for src folder
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});
