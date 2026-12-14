# Next work

## Direction

Continue building the M4F frontend application with mock adapters. Product journeys are implemented as ordinary application routes and interactions. Alternate identities and capability combinations are exercised through test fixtures.

## Completed in the latest engineering pass

- Audited the feature-owned browser repositories for false empty-state fallbacks and malformed persisted records.
- Identity auth now distinguishes absent records from corrupt accounts, pending accounts, throttle state, and reset challenges.
- Profile settings, notification preferences, appearance preferences, sessions, community interactions, content visibility, member follows, and discovery follows now surface inaccessible or malformed persisted state instead of silently substituting defaults.
- Team governance validates membership, audit, and reputation record shapes. Guide workspace validates guide drafts and saved-guide identifiers.
- Coaching requests and Store quote/order snapshots validate individual records before restore and reject invalid writes.
- Added focused tests for identity, community, discovery, notifications/session, appearance, coaching, Store, Team governance, and guide workspace persistence. Tests are authored only and have not been run.
- Fixed the Community composer avatar to resolve the current display name through the Identity profile repository port rather than a removed mock-only helper.
- Extracted the Team applicant application panel and Store catalogue into focused presentation components. The Guides request/review workspace remains separately extracted.
- Store order history now renders an explicit retryable restore-error state instead of presenting an empty order list when local persistence cannot be read.
- Community interaction restore and persistence failures now fail closed: corrupt/inaccessible records are not replaced with empty collections, and failed writes stop subsequent writes. The page exposes retry and keeps the feed read-only, disabling publishing and interactions until storage access is restored.
- Team governance now exposes a retryable restore error and hides roster/reputation editing panels when their persisted records cannot be restored.
- Extracted Community composer and feed controls, Team reputation and onboarding presentation, Explore filters/results, and Store product request, catalogue, quote-list, order-list, and order-detail presentation into focused feature UI components.
- Explore now loads followed-topic preferences within the page's recoverable loading/error path; a corrupt or inaccessible preference record no longer throws outside the error boundary and leaves the screen stuck loading. Query/filter selection state and search projections now live in focused Explore hooks.
- Completed a repository-wide source UI import audit across 61 production `.ts`/`.tsx` files under `src/modules/**/ui`: no direct imports from `platform/mock` or feature `infrastructure` were found.
- Added `MockApplicationHarness` as the single replaceable frontend composition root. It mounts the generic `DataProvider` and adapter-neutral `ApplicationWorkflowProvider`; the root layout now mounts through this seam.
- Made fake data providers and workflow repositories injectable. `createMockProviders(outcomes, storage)` accepts deterministic outcome behavior and isolated storage; `createMockRepositories(storage)` builds the workflow repository set over the same injected storage. The harness accepts fully supplied `M4FDataProviders` and `MockRepositories`, so tests can replace either side independently.
- Added a composition smoke test proving independently injected data and workflow adapters reach the feature context hooks. This is server-rendered composition coverage, not yet a browser-mounted interaction or full route-journey test.

## Priorities

1. Defer adoption of `VersionedRepository<T>` until production API adapters and concurrent-edit workflows are introduced. The frontend contract is defined; it requires opaque server revisions/ETags, conditional writes, and explicit conflict results. Current browser-local mock repositories remain last-write-wins.
2. The previously identified Community, Team, Store, and Explore decomposition targets now have focused components/hooks or an application service. Continue only when future changes introduce a new concrete ownership or complexity problem; avoid extracting components solely to reduce line count. Team application and moderation action handling now live in focused hooks; Community composer/feed/card composition, Team reputation/onboarding panels, Explore filters/results and search projection hook, Store product-request/catalogue/quote/order presentation, Team application/roster/moderation queues, and Guide request/review presentation are separated from page orchestration.
3. Reconcile implementation-baseline and story coverage documentation whenever a journey's actual behavior changes.
4. Add browser-mounted interaction and route-journey coverage. The composition root and fake adapter injection points now exist; the current Vitest environment is Node-only and the new composition smoke test does not simulate DOM interactions.

## Constraints

- Frontend only; do not build the backend in this workstream.
- Preserve Next.js static export unless an accepted architecture decision changes it.
- Do not invent unresolved Benefits, reputation scoring, topic governance, moderation appeal, coaching, or commercial policy.
- Do not mark work verified without actual test/build/browser evidence.
- Documentation describes the current product and application; it is not a migration diary.
