import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./tests/setup.ts"],
    include: ["tests/unit/**/*.test.ts", "tests/components/**/*.test.tsx"],
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html"],
      include: [
        "src/config/**/*.ts",
        "src/data/**/*.ts",
        "src/lib/**/*.ts",
        "src/actions/**/*.ts",
        "src/components/**/*.{ts,tsx}",
        "src/app/robots.ts",
        "src/app/sitemap.ts",
        "src/app/llms.txt/route.ts",
        "src/app/.well-known/ard.json/route.ts",
        "src/app/api/mcp/route.ts",
      ],
      exclude: ["src/**/*.d.ts"],
      thresholds: {
        statements: 90,
        branches: 90,
        functions: 90,
        lines: 90,
      },
    },
  },
});
