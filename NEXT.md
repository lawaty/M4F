# Next work

## Direction

Continue building the M4F frontend application with mock adapters. Product journeys are implemented as ordinary application routes and interactions. Alternate identities and capability combinations are exercised through test fixtures.

## Completed in the latest persistence pass

- Browser-local storage now distinguishes a missing key from a failed read; failures from get, set, remove, and key enumeration are surfaced instead of being converted to empty state.
- Guide workflow persistence validates required guide fields and status values, and no longer swallows restore or write failures.
- Team workflow persistence validates application and membership structure before exposing or saving snapshots.
- Moderation workflow persistence validates report and decision record shapes before exposing or saving snapshots.
- Added focused repository tests for malformed records and failed writes. Tests are authored only and have not been run.

## Priorities

1. Add explicit concurrency semantics to application repository ports. The current browser-local adapter is last-write-wins and offers no transaction, compare-and-swap, or cross-tab lock. Do not simulate conflict safety; production API adapters must use server revisions/ETags or another explicit concurrency protocol.
2. Continue splitting high-density page components into reusable presentation components and focused feature workflow hooks without moving business rules into JSX.
3. Reconcile implementation-baseline and story coverage documentation whenever a journey's actual behavior changes.
4. Keep feature UI dependent on application-facing contracts rather than concrete infrastructure modules.
5. Audit remaining browser repositories for runtime shape validation and consistent read/write failure behavior, prioritizing any adapter that still treats inaccessible/corrupt data as an empty first-use state.

## Constraints

- Frontend only; do not build the backend in this workstream.
- Preserve Next.js static export unless an accepted architecture decision changes it.
- Do not invent unresolved Benefits, reputation, topic governance, moderation appeal, coaching, or commercial policy.
- Do not mark work verified without actual test/build/browser evidence.
- Documentation describes the current product and application; it is not a migration diary.
