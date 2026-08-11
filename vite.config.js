import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

// Injects a Content-Security-Policy meta only into the production build.
// Dev is left untouched so the Vite HMR WebSocket keeps working.
const cspPlugin = {
  name: "inject-csp",
  apply: "build",
  transformIndexHtml(html) {
    const csp = [
      "default-src 'self'",
      "script-src 'self'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src https://fonts.gstatic.com",
      "img-src 'self' data:",
      "connect-src 'self' https://fonts.googleapis.com https://fonts.gstatic.com",
      "manifest-src 'self'",
    ].join("; ");
    return {
      html,
      tags: [
        {
          tag: "meta",
          attrs: { "http-equiv": "Content-Security-Policy", content: csp },
          injectTo: "head-prepend",
        },
      ],
    };
  },
};

export default defineConfig({
  plugins: [react(), cspPlugin],
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.js"],
  },
});
