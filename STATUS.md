# Application status

**Current state:** M4F frontend application with mock adapters.  
**Repository:** `lawaty/M4F`, branch `main`.

## Application

- Unified Next.js/React application with routes for Community, Explore, Saved, Guides, Benefits, Coaching, Store, Team, Identity, and Profile.
- Feature-owned domain, application, infrastructure, and UI modules.
- Shared application shell, responsive navigation, theme preferences, loading/error/empty states, and reusable presentation components.
- User journeys are implemented through normal routes and interactions. No scenario selector or test-persona controls are included in the product UI.
- A mock identity adapter supplies the current signed-in/visitor state. Authorization remains capability-based and is enforced by domain/application operations.

## Data and integrations

- Read models and workflow repositories are supplied by deterministic mock adapters.
- Browser persistence is injected through `BrowserStorage` and scoped to the current browser profile.
- Browser storage distinguishes missing keys from inaccessible storage; reads, writes, removals, and key enumeration surface failures rather than silently substituting empty state or successful writes.
- Guide workflow/workspace, Team workflow/governance, Moderation, Identity, Profile, Notification preferences, Appearance preferences, Community interactions/visibility/follows, Discovery follows, Coaching requests, and Store quote/order adapters validate persisted structures at their infrastructure boundaries. Quote/order command transitions are coordinated by `src/modules/store/application/store-workflow-service.ts`, not by page JSX. Explore preference restore failures now use the same retryable page error path as its other discovery data. Store order history now distinguishes an inaccessible/corrupt restore from a genuinely empty order list and exposes retry. Community interaction restore/write failures and Team governance restore failures now fail closed and surface retryable errors rather than replacing unreadable state with empty collections; Community switches to a read-only feed and disables publishing until storage access is restored.
- Member display-name resolution intentionally has a fallback for non-critical labels, while profile privacy restoration fails closed on corrupt or inaccessible state.
- Focused tests cover persistence absence, malformed records, blocked storage, and failed writes across the adapters above. They are authored only and unrun.
- Community feed/workflow records and Store/Coaching nested records are structurally validated; nested recipient values are copied when Store state is read.
- Mock integrations cover identity/session, profiles, onboarding, community, discovery, guides, team governance, moderation, coaching, Store, notifications, and preferences.
- Email, payments, fulfillment, coaching availability, media hosting, and external services are simulated or explicitly unavailable.
- No production backend, shared database, cross-device persistence, secure server session, server-side authorization, or real payment/booking/shipping integration is included.
- Domain rules and application ports remain independent of mock implementations.
- The root layout explicitly injects mock data and workflow providers. The neutral data context has no implicit mock fallback, and feature workflow consumers use contracts/hooks from `src/platform/application`.
- Feature UI modules use application-facing workflow contexts and identity profile ports; feature-owned mock read providers and workflow persistence hooks live in their feature infrastructure, while `platform/mock` handles cross-feature composition. A source audit across 61 production feature UI files found no direct imports from `platform/mock` or feature infrastructure.
- Team application and reputation presentation, Store catalogue/quote/order-list presentation, Community composer/feed controls/card composition, and Explore filters/results are separated into focused feature UI components. The Store order restore-error state is explicit; Store quote/order workflow orchestration remains in the page. Guide request/review presentation is also a focused component. Identity auth is split into four route-level modules plus shared UI/helpers, with the existing route export facade preserved. SSR presentation tests have been added but not run.
- A conditional revision-based `VersionedRepository<T>` application port now specifies production save/delete conflict semantics. Current browser-local mocks remain explicitly last-write-wins.

## Product boundaries

- Community and Knowledge operational contribution are one responsibility in the current team organization; community posts and official guides remain distinct product models.
- Team membership is separate from individual capabilities. Active membership is projected into the current principal by a team application service after state hydration; only explicitly granted capabilities are carried forward.
- Benefits and reputation values remain unconfigured where policy is not approved.
- Topic-suggestion governance and moderation appeals remain unresolved.
- Arabic/RTL is implemented; English/LTR parity is deferred.

## Persistence limitations

- Browser-local persistence is scoped to one browser profile and is not a security boundary or shared database.
- The current synchronous storage contract has no transaction, compare-and-swap, or cross-tab locking guarantee. Concurrent writes may overwrite one another. `src/platform/application/versioned-repository.ts` now defines a production-facing conditional revision/ETag port with explicit saved/conflict outcomes; no current browser mock adapter claims to implement it.
- Browser-local data is disposable simulation state, not a durable source of truth.

## Runtime composition and adapter seams

- `src/platform/mock/mock-application-harness.tsx` is the single replaceable root composition used by `src/app/layout.tsx`.
- `DataProvider` and `ApplicationWorkflowProvider` are adapter-neutral context mount points. Mock composition supplies their values through `MockDataProvider` and `MockApplicationProvider`.
- `createMockProviders(outcomes, storage)` supports injected fake read-provider behavior and isolated storage. `createMockRepositories(storage)` builds the feature workflow repository set over injected storage. `MockApplicationHarness` also accepts complete replacement provider/repository objects.
- `mock-application-harness.test.tsx` covers server-rendered composition wiring only. It does not claim browser-mounted interactions or complete route journeys.

## Verification

Authored tests are not evidence that they pass. No current claim is made that the latest repository head has passed typecheck, lint, tests, production build, mounted browser journeys, accessibility review, or responsive review. Record actual commands and results before marking work verified.

## Next engineering priorities

1. Defer `VersionedRepository<T>` adoption until production API adapters and concurrent-edit workflows are introduced; browser-local mocks remain last-write-wins.
2. Maintain the extracted feature components, workflow hooks, and application service boundaries as new changes are introduced.
3. Reconcile the story/route matrix with implementation whenever a journey's actual behavior changes; do not invent unresolved product policy.
4. Add browser-mounted interaction and route-journey coverage; composition and fake adapter injection points now exist, but Vitest is still configured for Node and no DOM-driven journeys are authored.
5. Keep new feature UI dependent on application-facing contracts rather than concrete infrastructure modules; the current 61-file source UI audit found no direct infrastructure/mock imports.
