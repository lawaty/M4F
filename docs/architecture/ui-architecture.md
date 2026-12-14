# Frontend Application Architecture

**Architecture style:** Modular frontend application with feature-owned domain/application layers and replaceable infrastructure adapters.  
**Framework:** Next.js + React.  
**Deployment:** Static export served by OpenLiteSpeed; backend APIs are independently deployed.

## Build and runtime model

Next.js is the frontend development and build framework. With `output: "export"` and `trailingSlash: true`, `next build` emits HTML, CSS, JavaScript, and assets into `out/`. OpenLiteSpeed serves those files directly. No Next.js Node server is required.

Static export does not make the application non-interactive. Client components can manage state, submit forms, call remote APIs, upload files, and use browser-compatible real-time transports. API calls target independently deployed backend services.

Public pages that need indexing should contain meaningful pre-rendered HTML. Private or frequently changing data can be fetched from APIs after the application loads. Build-time route generation requires known paths; request-time rendering requires a separately reviewed deployment strategy.

## Application composition

```text
src/app/                         route files and layouts
src/modules/<feature>/
  domain/                        entities, policies, lifecycle transitions
  application/                   use cases, ports, repository contracts
  infrastructure/                feature-owned mock and future production adapters
  ui/                             pages, presentation components, UI hooks
src/platform/
  application/                    cross-feature workflow contracts and UI-facing hooks
  data/                            shared read-model contracts, provider context, and mock data composition
  mock/                            shared mock composition and cross-feature repository wiring
  preferences/                     appearance preferences
  ui/                              shared shell and cross-feature presentation
```

Route files remain thin and select feature screens. Feature modules own page composition and workflows. `src/app/layout.tsx` mounts `MockApplicationHarness`, the single replaceable composition root for the current fake-adapter runtime. It composes the adapter-neutral `DataProvider` and `ApplicationWorkflowProvider`; production composition can replace the mock root while keeping route and feature UI consumers stable. The application shell contains navigation, account entry, notifications, themes, route feedback, and responsive layout.

## Runtime composition and fake-adapter replacement

`DataProvider` accepts the `M4FDataProviders` contract. `ApplicationWorkflowProvider` accepts the feature-scoped workflow values used by route screens. The mock composition root supplies these through `MockDataProvider` and `MockApplicationProvider`. `createMockProviders(outcomes, storage)` and `createMockRepositories(storage)` support deterministic fake outcomes and isolated storage for integration fixtures. The harness accepts complete provider and repository replacements, so tests need not import mock infrastructure from feature UI.

When backend APIs are ready, replace the mock composition root with an API-backed composition that implements the same data-provider, repository, and workflow contracts. Do not rewrite route pages merely to change adapters. Browser-local mock storage is not the production persistence model.

## Dependency direction

```text
Next.js route
  -> feature page and reusable presentation components
      -> feature UI hook
          -> application use case
              -> domain policy and application port
                  -> injected infrastructure adapter
                      -> mock implementation (current)
                      -> production API/provider implementation (future)
```

- Domain modules own invariants, lifecycle transitions, and authorization policy.
- Application modules coordinate use cases and depend on domain types and ports.
- Infrastructure implements ports and owns browser storage, network access, serialization, and provider SDKs.
- UI renders state and captures intent; it does not own domain policy or manipulate storage keys.
- Composition selects adapters and injects them. Feature screens do not construct concrete repositories. The scoped workflow context module exposes feature-specific hooks only; it does not export a universal aggregate workflow hook.
- Feature UI consumes workflow contracts from `platform/application`; it must not import the mock composition root or infrastructure-specific profile helpers. A repository-wide source audit across 61 production feature UI files found no direct imports from `platform/mock` or feature `infrastructure` modules.
- Member display-name resolution is part of the identity profile repository port; the browser implementation reads local profile state, while other adapters can resolve names from their own source.
- The root layout currently selects `MockDataProvider` and `MockApplicationProvider`. The neutral data context requires explicit provider injection and has no implicit mock fallback.
- Mock and production adapters implement the same contracts.

## Feature ownership

Identity owns account lifecycle, session, onboarding, and profile. Community owns posts, media metadata, comments, Q&A/analysis lifecycles, reactions, saves, follows, and reports. Discovery owns canonical topics, search projections, and saved-content discovery. Knowledge owns official guides, requests, drafts, revisions, review, publication, and retirement. Team owns applications, membership, capability grants, roster, governance, and audit. Moderation owns reports and human decisions. Benefits owns entitlements. Coaching owns offerings and request/session lifecycle. Store owns catalogue, quotes, orders, and payment/fulfillment boundaries. Notifications owns records, destinations, unread state, and preferences.

Community and Knowledge contribution are one operational team responsibility for now; their product content models remain distinct.

## Ports, adapters, and data contracts

Each feature owns its repository/service ports. Current mock implementations provide deterministic read models and workflow behavior. Browser persistence uses the injected `BrowserStorage` contract. The mock provider is selected only at the root composition boundary; application-facing data and workflow contexts do not choose an implementation. Production adapters implement the same ports and contracts.

- Name ports by capability, not implementation.
- Keep fixture data outside domain entities and UI components. Feature-specific read fixtures and workflow persistence hooks live in the owning feature's infrastructure; `platform/mock` owns cross-feature composition only.
- Map API payloads into stable application read models.
- Model loading, empty, partial, denied, conflict, and failure states explicitly.
- A missing browser-storage key means first use; inaccessible storage and malformed persisted records are errors. Adapters must surface those failures rather than silently substituting empty state or swallowing failed writes. This applies across Identity, Profile, Notifications, Appearance, Community, Discovery, Knowledge, Team, Coaching, and Store persistence. UI state restoration must also fail closed: do not replace unreadable member interactions, roster, reputation decisions, or order history with empty collections and then persist those collections. After a persistence write failure, suppress further writes and switch the dependent UI to a recoverable read-only state. Present a retryable error, keep dependent surfaces read-only, and suppress edits until restoration succeeds. Narrow display-name fallback is permitted only for non-critical labels; privacy and workflow restoration must fail closed.
- Browser storage is not shared persistence or a security boundary. The current synchronous `BrowserStorage` seam has no transaction, compare-and-swap, or cross-tab locking guarantee; concurrent writes can overwrite one another. Do not claim conflict-safe multi-tab behavior from localStorage alone.
- `platform/application/versioned-repository.ts` defines the production conditional-write port: opaque server-issued revision/ETag, expected-revision save/delete, and explicit conflict outcomes. Browser-local mocks cannot implement this atomically and must not claim conflict safety; production API adapters adopt this port when concurrent editing is introduced.
- Do not represent mock email, payment, booking, fulfillment, verification, or media hosting as real.
- Replacing an adapter should not require changing domain rules or page composition.

## Identity and authorization

The application consumes one current principal from its identity/session provider. The mock identity adapter supplies the current account when signed in and an unauthenticated principal when signed out. Alternate principals and capability combinations are instantiated directly by automated tests.

Team membership and capabilities are independent. The configured mock account has a deliberately limited set of capabilities for exercising the authorized application paths; it does not define default permissions for real members. Every privileged operation enforces authorization at the application/domain boundary. Production APIs repeat authorization on the server.

## Static hosting and API integration

The static frontend is hosted on OpenLiteSpeed. Backend APIs can be implemented independently in PHP, ASP.NET, Python, Java, or another suitable technology. Browser API requests require an agreed base URL, CORS policy, authentication mechanism, CSRF strategy where applicable, and secure token/session handling. Secrets must not be embedded in the static bundle.

## Change rules

1. Keep domain invariants out of JSX and infrastructure adapters.
2. Keep repository interfaces owned by their feature.
3. Use scoped feature contexts rather than a universal workflow context.
4. Keep route components thin and presentation components explicit-prop where practical. Team application/onboarding/reputation presentation and application/moderation action hooks, Store product-request/catalogue/quote/order lists and order details, Community composer/feed controls/card composition, Explore filters/results, search projection and filter-state hooks, and Guide request/review UI are separated from page orchestration. Store command transitions are coordinated by a feature application service; UI hooks coordinate view state and adapter outcomes. Explore query/filter selection state and remaining feed/search state orchestration remain candidates for further decomposition.
5. Preserve visible restore/save errors.
6. Test alternate identities and permissions without adding a persona selector.
7. Update this document and the application implementation baseline when routes, ownership, persistence, or composition changes.
