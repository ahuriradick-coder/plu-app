import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "./src") },
  },
  build: {
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules/react-dom")) return "react-vendor";
          if (id.includes("node_modules/react/")) return "react-vendor";
          if (id.includes("node_modules/react-router")) return "router";
          if (id.includes("node_modules/lucide-react")) return "ui-vendor";
          if (id.includes("node_modules/sonner")) return "ui-vendor";
          if (id.includes("node_modules/i18next")) return "i18n-vendor";
          if (id.includes("node_modules/react-i18next")) return "i18n-vendor";
          if (id.includes("node_modules/i18next-browser-languagedetector")) return "i18n-vendor";
        },
      },
    },
  },
  server: {
    port: 5175,
    host: true,
    proxy: {
      "/api": {
        target: "http://localhost:4000",
        changeOrigin: true,
        secure: false,
      },
      "/uploads": {
        target: "http://localhost:4000",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
