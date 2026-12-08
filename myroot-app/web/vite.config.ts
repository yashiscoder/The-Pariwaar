import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// /api calls are proxied to the .NET API, so the browser never needs CORS.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173, proxy: { "/api": "http://localhost:5080" } },
});
