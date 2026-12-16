import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  site: "https://paolopreziuso.com",
  vite: {
    server: {
      watch: {
        ignored: [
          "**/node_modules/**",
          "**/dist/**",
          "**/.claude/**",
          "**/.carl/**",
          "**/.paul/**",
          "**/.github/**",
          "**/.vscode/**",
          "**/tests/**",
          "**/playwright-report/**",
          "**/test-results/**",
        ],
      },
    },
  },
});
