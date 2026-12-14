# Application Implementation Baseline

**Reconciled:** 2026-12-14  
**Repository:** `lawaty/M4F`, branch `main`.  
**Application:** Next.js + React frontend with mock adapters.

## Routes

| Route | Responsibility | Feature |
|---|---|---|
| `/` | Community feed and application landing | Community |
| `/community` | Feed alias | Routing |
| `/explore` | Search and discovery across posts, topics, guides, members | Discovery |
| `/saved` | Saved posts and published guides | Discovery |
| `/topics/:slug` | Topic detail and following | Discovery |
| `/posts/:postId` | Post detail, comments, answers, analysis, reporting | Community |
| `/members/:memberId` | Public member profile | Identity |
| `/register`, `/verify`, `/login`, `/forgot-password` | Account lifecycle | Identity |
| `/onboarding`, `/profile` | Player setup, profile, privacy, preferences | Identity |
| `/guides` | Official guide library, reader, requests, authoring/governance | Knowledge |
| `/benefits` | Benefits and progression | Benefits |
| `/coaching` | Coaching offerings and request/session lifecycle | Coaching |
| `/store` | Catalogue, quotes, orders, fulfillment | Store |
| `/team` | Team information, applications, governance, capability-scoped workspace | Team + Moderation |
| `/notifications` | Feed redirect; notifications are in the header popover | Routing |

## Shared application shell

Arabic/RTL layout; responsive navigation; account entry; notification popover; Light/Dark/System themes; accent preferences; skip link and keyboard focus; reduced-motion support; route loading feedback; skeleton, error, and not-found states. No scenario selector or test-persona controls are included in the product UI.

## Feature behavior

Identity supports registration, verification, sign-in, recovery, onboarding, profile, visibility, preferences, and local account-data closure. Community supports posts, media references, comments, reactions, saves, follows, question and analysis lifecycles, and reporting. Composer, feed-control, and feed-card composition are extracted; persisted interaction restore/write failures fail closed with retry; the feed remains read-only and publishing is disabled until storage access is restored. Discovery supports Explore, canonical topics, member projections, follows, and saved content. Explore filters and result rendering are focused presentation components; `use-explore-search.ts` owns search/result projections and `use-explore-filter-state.ts` owns query/filter selection state. Followed-topic preference restoration participates in the retryable page loading/error state. Knowledge supports guide reading, requests, drafts, revisions, review, approval, publication, and retirement. Team supports applications, membership, scoped capabilities, roster, reasons, and audit. Applicant, membership onboarding, review queue, roster, moderation queue, and reputation presentation are separated components; Team application and moderation action coordination lives in focused UI hooks; unreadable governance state blocks dependent roster/reputation editing and exposes retry. Principal membership is resolved by a team application service after identity/workflow state hydrates; only active membership and explicit capability grants are reflected in the principal. Moderation supports reports and reasoned human decisions. Benefits exposes configured/unconfigured entitlements. Coaching supports request and session lifecycle. Store supports quote/order/payment-simulation/fulfillment workflow through a feature-owned application workflow service, with distinct retryable restore failures for both quote and order history. Catalogue, quote-list, order-list, and order-detail presentation are extracted from the page orchestration. Notifications and preferences support in-app state.

## Mock adapter boundary

Deterministic mock read models and workflow repositories supply current data. The root layout explicitly composes `MockDataProvider` and `MockApplicationProvider`; the neutral data provider context requires an injected implementation and does not silently fall back to mocks. Feature workflow consumers import their contracts and hooks from `platform/application`, not from the mock composition root. A source audit across 61 production feature UI files found no direct imports from `platform/mock` or feature `infrastructure` modules. Feature-specific read fixtures and mock workflow persistence hooks are owned by their feature infrastructure; `platform/mock` assembles them at the root. Member display-name lookup is now exposed by the identity profile repository contract rather than a mock-only UI helper. Browser persistence is injected through `BrowserStorage` and scoped to one browser profile. The frontend currently connects to mock adapters; production backend integration is not part of this frontend workstream. Mock identity/session, verification/recovery, media, email, coaching availability, Store payment/fulfillment, and notifications do not represent real external integrations.

The UI and domain/application layers depend on ports so production adapters can replace mock implementations. Team applicant application and reputation UI, Store catalogue UI, Community composer/feed controls, Explore result rendering, and Guide request/review UI are focused feature presentation components; Store quote/order command transitions are coordinated by a feature application service, while UI hooks retain view-state coordination. Some page-level feed/search state remains in parent pages. Identity registration, verification, login, and password recovery are separate page modules behind the stable `auth-pages` export facade. Browser storage is neither shared persistence nor a security boundary. Missing keys represent first use; inaccessible storage, malformed persisted records, and failed writes are surfaced. Guide workflow/workspace, Team workflow/governance, Moderation, Identity auth/profile/session, Notification and Appearance preferences, Community interaction/visibility/follow, Discovery follow, Coaching request, and Store quote/order repositories validate persisted records at their infrastructure boundaries. Narrow display-name resolution retains a non-critical fallback; privacy restoration fails closed. The current synchronous local-storage contract is last-write-wins and does not provide transactions, compare-and-swap, or cross-tab locking. `src/platform/application/versioned-repository.ts` defines the production conditional revision/ETag port with explicit conflict outcomes; production concurrent-edit flows should adopt it, while local mocks must not claim atomic conflict safety.

The Guides screen delegates request submission and request review presentation to a focused `GuideRequestWorkspace` component; the page retains orchestration and workflow hooks.

## Product constraints

Community and Knowledge contribution are one operational team responsibility for now, while community posts and official guides remain distinct product models. Team membership does not grant blanket capabilities. Benefits and reputation values remain unconfigured until policy is approved. Topic-suggestion governance and moderation appeals remain unresolved. Arabic/RTL is implemented; English/LTR parity is deferred.

## Runtime composition and adapter replacement

`src/app/layout.tsx` mounts the frontend through `MockApplicationHarness`. The harness composes generic `DataProvider` and `ApplicationWorkflowProvider` mount points and accepts injected data providers and workflow repositories. `createMockProviders(outcomes, storage)` and `createMockRepositories(storage)` provide deterministic fake adapters and isolated storage for tests. A composition smoke test verifies the injected values reach feature workflow/data hooks. This is not a browser-mounted interaction or complete route-journey test; Vitest remains configured with the Node environment.

When backend APIs are introduced, provide production implementations of the same provider/repository/workflow contracts and replace the mock root composition. Feature UI and routes should not need to change solely because adapters change.

## Verification

Authored tests and source inspection are not runtime verification. Do not claim the current repository has passed typecheck, lint, tests, production build, mounted browser journeys, accessibility review, or responsive review without recorded execution evidence.
