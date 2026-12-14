# Next work

## Direction

Continue building the M4F frontend application with mock adapters. Product journeys remain normal application routes and interactions; test fixtures are not exposed as product controls. Product journeys are normal application routes and interactions.

## Priorities

1. Keep mock adapter names and composition boundaries consistent across features.
2. Keep one configured mock current identity in application composition. Use tests to exercise alternate identity and permission states.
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
