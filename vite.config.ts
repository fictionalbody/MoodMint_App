import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";
import envCompatible from "vite-plugin-env-compatible";

// https://vitejs.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
    },
  },
  plugins: [react(), envCompatible()],
});
