import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Задачи «почини код» не линтим по умолчанию, чтобы линтер не подсказывал ответы.
    // После решения: pnpm lint:tasks
    "tasks/**",
    // Задача 04 (каталог на FSD) — код с багами лежит прямо в слоях src/.
    // Пока задача не решена, не линтим его. После решения: pnpm lint:tasks,
    // а когда задача закрыта — уберите эти строки.
    "src/entities/**",
    "src/features/**",
    "src/widgets/**",
    "src/shared/api/**",
    "src/shared/lib/use-debounced-value.ts",
  ]),
]);

export default eslintConfig;
