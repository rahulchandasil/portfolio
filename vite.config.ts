import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    // Three.js core alone is ~755 kB minified (~190 kB gzip) and cleanly isolated for caching
    chunkSizeWarningLimit: 800,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: "three-core",
              test: /[\\/]node_modules[\\/]three[\\/]/,
            },
            {
              name: "r3f-vendor",
              test: /[\\/]node_modules[\\/](@react-three|three-stdlib|troika-)[\\/]/,
            },
            {
              name: "motion-vendor",
              test: /[\\/]node_modules[\\/](framer-motion|gsap|@gsap)[\\/]/,
            },
            {
              name: "react-vendor",
              test: /[\\/]node_modules[\\/](react|react-dom|react-router-dom)[\\/]/,
            },
          ],
        },
      },
    },
  },
});
