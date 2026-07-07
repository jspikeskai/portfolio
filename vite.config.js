import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// The GitHub Pages workflow passes --base=/<repo-name>/ at build time,
// so no base path configuration is needed here for local development.
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
