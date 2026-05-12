import { VitePWA } from "vite-plugin-pwa";
import { defineConfig } from "vite";
import envCompatible from "vite-plugin-env-compatible";
import react from "@vitejs/plugin-react";
import { resolve } from "path";
/// <reference types="vitest" />

// https://vitejs.dev/config/
export default defineConfig(() => {
  return {
    resolve: {
      alias: {
        "@": resolve(__dirname, "./src"),
      },
    },
    test: {
      globals: true,
      environment: "node",
      include: ["src/**/*.{test,spec}.{ts,tsx}"],
    },
    plugins: [
      react(),
      envCompatible(),
      VitePWA({
        strategies: "generateSW",
        registerType: "prompt",
        workbox: {
          importScripts: ["push-handler.js"],
          runtimeCaching: [
            {
              urlPattern:
                /\.(?:woff2?|ttf|eot|png|jpg|jpeg|svg|gif|webp|ico|css|js|json)$/,
              handler: "CacheFirst",
              options: {
                cacheName: "static-assets",
                expiration: {
                  maxEntries: 100,
                  maxAgeSeconds: 30 * 24 * 60 * 60, // 30 днів
                },
              },
            },
          ],
        },
        manifest: {
          name: "MoodPhant",
          short_name: "MoodPhant",
          start_url: "/",
          display: "standalone",
          background_color: "#699394",
          theme_color: "#699394",
          icons: [
            {
              src: "pwa-icon-192.png",
              sizes: "192x192",
              type: "image/png",
            },
            {
              src: "pwa-icon-512.png",
              sizes: "512x512",
              type: "image/png",
            },
          ],
        },
      }),
    ],
  };
});
