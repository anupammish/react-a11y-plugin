import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: path.resolve(__dirname, "src/index.jsx"),
      name: "ReactA11yAnnotator",
      formats: ["es", "cjs"], // <-- important
      fileName: (format) => `react-a11y-annotator.${format}.js`,
    },
    rollupOptions: {
      // Exclude React from the bundle
      external: ["react", "react-dom"],
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
        },
      },
    },
  },
});
