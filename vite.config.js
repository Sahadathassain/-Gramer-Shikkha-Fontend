import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "prompt", // never reload in the middle of a lesson or quiz
      includeAssets: ["icon.svg", "icon-192.png"],
      manifest: {
        name: "গ্রামের শিক্ষা",
        short_name: "গ্রামের শিক্ষা",
        description: "একবার ডাউনলোড করুন। ইন্টারনেট ছাড়াই পড়ুন।",
        lang: "bn",
        start_url: "/",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#14532d",
        icons: [
          { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,woff2,svg}"],
        // Students never pay for screens they cannot open, or for the PDF engine until they need it.
        globIgnores: ["**/admin-*.js", "**/teacher-*.js", "**/pdf*", "**/*latin-ext*"],
        navigateFallback: "/index.html",
        cleanupOutdatedCaches: true,
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.origin === self.location.origin && /\/assets\/pdf.*\.(js|mjs)$/.test(url.pathname),
            handler: "CacheFirst",
            // Servers may answer "Vary: Origin", which would otherwise make the stored copy unusable.
            options: { cacheName: "pdf-engine", matchOptions: { ignoreVary: true } },
          },
        ],
      },
    }),
  ],
  build: { target: ["chrome87", "safari14", "firefox78"] },
  test: { include: ["tests/**/*.test.js"], setupFiles: ["fake-indexeddb/auto"] },
});
