import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // base: "/ais_semester_report_DMI_RPL_1/", // aktifkan kembali saat deploy ke GitHub Pages
  server: { host: "127.0.0.1", port: 5173 },
});