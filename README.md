# Project name

> One or two sentences: what this is and what problem it solves.

**Demo:** _link_ · **Time spent:** _~N hours_

## Quick start

Requirements: Node.js 22+, pnpm 10 (`corepack enable`).

```bash
pnpm install
cp .env.example .env.local
pnpm dev            # http://localhost:3000
```

| Command                       | What it does                               |
| ----------------------------- | ------------------------------------------ |
| `pnpm check`                  | format check, lint, FSD lint, types, tests |
| `pnpm test` / `pnpm test:run` | unit and component tests (Vitest)          |
| `pnpm lint:fsd`               | architecture rules (Steiger)               |
| `pnpm build`                  | production build                           |

## Task

> Short restatement of the assignment in your own words.

### Requirements covered

- [ ] Requirement 1
- [ ] Requirement 2

### Assumptions

Questions I could not clarify, and the answer I assumed:

- _Assumption — why it is reasonable._

## Tech stack and why

| Area         | Choice                         | Why                                                         |
| ------------ | ------------------------------ | ----------------------------------------------------------- |
| Framework    | Next.js (App Router), React 19 | _…_                                                         |
| Language     | TypeScript, strict             | `noUncheckedIndexedAccess`, no `any`                        |
| Architecture | Feature-Sliced Design          | explicit layers and import rules, checked by Steiger        |
| Server state | TanStack Query                 | caching, retries, cancellation, loading and error states    |
| Client state | Zustand / local state          | _only where state is truly shared_                          |
| Validation   | Zod                            | API responses and env are validated at the boundary         |
| UI           | Tailwind CSS + shadcn/ui       | accessible Radix primitives, design tokens as CSS variables |
| Tests        | Vitest + Testing Library       | behaviour over implementation                               |

## Architecture

```
app/            Next.js routing only: thin files that re-export pages
src/
  app/          app layer: providers, global styles
  pages/        pages composed from widgets
  widgets/      self-contained page blocks
  features/     user actions
  entities/     business entities: schema, api, ui
  shared/       ui kit, api client, config, lib — no business logic
```

Imports go only downwards; slices of one layer do not import each other; a slice is used only through its `index.ts`.

> Describe the main data flow here: where data is fetched, where state lives, how errors reach the UI.

## Trade-offs

- _Decision — what I gained, what I gave up._

## Quality

- Loading, empty and error states: _where and how_
- Accessibility: _keyboard, labels, focus, contrast_
- Performance: _what was measured or optimised_
- Tests: _what is covered and why that_

## With more time

- _Next steps in priority order._
