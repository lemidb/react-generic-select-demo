import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // The package imports this app's own "@/components/ui/*". Pre-bundling would
  // freeze a copy of them, so edits to those files would not hot-reload.
  optimizeDeps: {
    exclude: ["react-generic-select"],
  },
  resolve: {
    alias: [
      // Temporary: use the bundled 0.3.0 build until it is on npm.
      // See src/vendor/react-generic-select/README.md
      {
        find: /^react-generic-select$/,
        replacement: path.resolve(
          __dirname,
          "src/vendor/react-generic-select/index.mjs"
        ),
      },
      { find: "@", replacement: path.resolve(__dirname, "src") },
    ],
  },
});
