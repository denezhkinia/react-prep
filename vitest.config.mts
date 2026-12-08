import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

export default defineConfig({
  plugins: [react()],
  resolve: {
    // Явные алиасы: tsconfig-пути не применяются к .jsx задач (они вне "include").
    alias: {
      "@tasks": fileURLToPath(new URL("./tasks", import.meta.url)),
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    include: ["**/*.test.{ts,tsx,js,jsx}"],
    // theory/ запускается отдельно (pnpm theory), чтобы pnpm check не раскрывал ответы.
    exclude: ["node_modules", ".next", "theory/**"],
  },
});
