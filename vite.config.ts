import { VitePWA } from "vite-plugin-pwa";
import { defineConfig } from "vite";
import envCompatible from "vite-plugin-env-compatible";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

// import basicSsl from "@vitejs/plugin-basic-ssl";

// https://vitejs.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
    },
  },
  plugins: [
    // basicSsl(),
    react(),
    envCompatible(),
    VitePWA({
      // injectRegister: "auto",
      strategies: "injectManifest",
      srcDir: "src",
      filename: "sw.js",
      registerType: "autoUpdate",
      devOptions: {
        enabled: true,
        type: "classic",
      },
      //DELETE!!!!!!!!!!!!!!!!!!
      injectManifest: {
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024, // 4 МБ, змінюй на потрібний розмір
      },
      manifest: {
        name: "MoodPhant",
        short_name: "MoodPhant",
        start_url: "/",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#699394",
        icons: [
          {
            src: "pwa-icon-192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
    }),
  ],
});
