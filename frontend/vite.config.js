import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    allowedHosts: ["aitrack.tech", "frontend", "localhost"],
    host: true,
    port: 3000,
  },
});

