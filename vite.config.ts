import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "./",
  plugins: [react()],
  server: { port: 5704, strictPort: true },
  preview: { port: 5704, strictPort: true },
  build: { target: "es2022" },
});
