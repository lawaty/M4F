# Next work

## Direction

Continue building the M4F frontend application with mock adapters. Do not introduce a separate separate demonstration mode, journey/story selector, or user-facing persona switcher. Product journeys are normal application routes and interactions.

## Priorities

1. Replace remaining mock-adapter-oriented composition terminology with mock-adapter terminology.
2. Keep one mock current identity in application composition. Use tests to exercise alternate identity and permission states.
3. Ensure each feature depends on application ports/contracts rather than concrete mock implementations.
4. Add adapter contract tests for persistence, failures, empty results, conflicts, and authorization.
5. Add mounted interaction and cross-route tests for the highest-risk journeys.
6. Continue splitting large page components into reusable presentation components and feature workflow hooks without moving business rules into JSX.

## Constraints

- Frontend only; do not build the backend in this workstream.
- Preserve Next.js static export unless an accepted architecture decision changes it.
- Do not invent unresolved Benefits, reputation, topic governance, moderation appeal, coaching, or commercial policy.
- Do not mark work verified without actual test/build/browser evidence.
- Documentation describes the current product and application; it is not a migration diary.
