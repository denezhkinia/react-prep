import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

// Задачи по теории: pnpm theory 01
// Отдельный конфиг, чтобы pnpm check не запускал их и не раскрывал ответы.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@tasks": fileURLToPath(new URL("./tasks", import.meta.url)),
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    include: ["theory/**/*.test.{js,jsx,ts,tsx}"],
  },
});
