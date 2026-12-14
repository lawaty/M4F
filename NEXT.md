# Next work

## Direction

Continue building the M4F frontend application with mock adapters. Product journeys are implemented as ordinary application routes and interactions. Alternate identities and capability combinations are exercised through test fixtures.

## Priorities

1. Remove direct `readMockDisplayName` imports from UI and the shared shell; expose member display-name resolution through an identity/profile port.
2. Extract workflow orchestration currently assembled in `src/platform/mock/application-workflows.tsx` into feature-owned application services/use cases, leaving the mock layer responsible for adapter implementations and composition only.
3. Keep one configured mock current identity in application composition. Use test fixtures for alternate identity and permission states.
4. Complete adapter contracts for persistence, failures, empty results, conflicts, and authorization so production API adapters can replace mocks without page/domain rewrites.
5. Continue splitting large page components into reusable presentation components and feature workflow hooks without moving business rules into JSX.
6. Reconcile implementation-baseline and story coverage documentation whenever a journey's actual behavior changes.

## Constraints

- Frontend only; do not build the backend in this workstream.
- Preserve Next.js static export unless an accepted architecture decision changes it.
- Do not invent unresolved Benefits, reputation, topic governance, moderation appeal, coaching, or commercial policy.
- Do not mark work verified without actual test/build/browser evidence.
- Documentation describes the current product and application; it is not a migration diary.
