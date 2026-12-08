# React prep

Подготовка к собеседованию на позицию Team Lead React Frontend.

**Стек:** TypeScript, React 19, Next.js 16, Tailwind CSS v4, shadcn/ui, pnpm, ESLint, Skylos, Zod, Zustand, Node.js 22+, Vitest.

```bash
pnpm install
pnpm dev            # http://localhost:3000 — список задач
pnpm check          # lint + typecheck + тесты
pnpm deadcode       # Skylos; установка: pipx install skylos
```

- `/catalog` и `src/` — приложение на Feature-Sliced Design поверх [DummyJSON](https://dummyjson.com); задачи нового формата — баги в его слоях (условия в `tasks/NN-name/README.md`)
- `tasks/01–03` — архив задач старого формата (один файл)
- `theory/` — задачи по теории React: сначала прогноз в `PREDICTION.md`, потом `pnpm theory 01`
- `CLAUDE.md` — инструкции для Claude Code, `PROGRESS.md` — прогресс
