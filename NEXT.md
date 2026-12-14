# Next work

## Direction

Continue building the M4F frontend application with mock adapters. Product journeys are implemented as ordinary application routes and interactions. Alternate identities and capability combinations are exercised through test fixtures.

## Priorities

1. Keep the mock composition root limited to adapter selection, state hydration, and scoped context composition. Team principal resolution and applicant/reviewer application projection are feature-owned application services; feature-specific read fixtures and mock workflow persistence now live in their owning infrastructure modules.
2. Strengthen adapter contracts for persistence, failures, empty results, conflicts, authorization, and concurrent updates so production API adapters can replace mocks without page/domain rewrites.
3. Continue splitting high-density page components into reusable presentation components and focused feature workflow hooks without moving business rules into JSX.
4. Reconcile implementation-baseline and story coverage documentation whenever a journey's actual behavior changes.
5. Keep feature UI dependent on application-facing contracts rather than concrete infrastructure modules.

## Constraints

- Frontend only; do not build the backend in this workstream.
- Preserve Next.js static export unless an accepted architecture decision changes it.
- Do not invent unresolved Benefits, reputation, topic governance, moderation appeal, coaching, or commercial policy.
- Do not mark work verified without actual test/build/browser evidence.
- Documentation describes the current product and application; it is not a migration diary.
