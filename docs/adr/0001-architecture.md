# 0001. Architecture: Feature-Sliced Design on Next.js App Router

- Status: accepted
- Date: YYYY-MM-DD

## Context

What problem or constraint made a decision necessary.

## Decision

Routing stays in the root `app/` folder and only re-exports pages. Code lives in `src/` split by FSD layers. Server state goes through TanStack Query, API responses are validated with Zod in `shared/api`.

## Alternatives considered

- Co-location inside `app/` (`_components`): simpler for a small app, but no rules for dependencies between features.
- _Other option — why not._

## Consequences

- Positive: _…_
- Negative / cost: _…_
