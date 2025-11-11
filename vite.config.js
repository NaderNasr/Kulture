import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,                // ✅ allow LAN IP access (e.g. 192.168.x.x)
    port: 5173,
    allowedHosts: [
      'localhost',
      '127.0.0.1',
      '.local',                // ✅ allow local domain dev tools
      '192.168.0.0/16',        // ✅ allow any local subnet (your phone)
      '.ngrok.io',             // ✅ if using ngrok
      '.loca.lt',              // ✅ if using localtunnel
    ],
    https: false,              // keep false for now — we’ll proxy HTTPS externally
    base: "/kulture/",
  },
});
