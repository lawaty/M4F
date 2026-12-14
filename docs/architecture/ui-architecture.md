# UI Architecture

**Status:** Current implementation baseline, reconciled against `src/` on 2026-12-13.
**Architecture style:** Modular monolith / Next.js application with feature-owned workflows and browser-local demo adapters. This is not a microservice design.

## Static export and hosting

Next.js is used only as the front-end UI framework. `next build` runs with `output: "export"` and `trailingSlash: true`, emitting a static site to `out/`; no Next.js server, middleware, API route, or request-time rendering is part of the delivered application. The three dynamic routes (`/members/[memberId]`, `/posts/[postId]`, `/topics/[slug]`) are enumerated at build time with `generateStaticParams` from the demo data. The deployment static host (OpenLiteSpeed) serves `out/` directly, with `404.html` as the not-found page; the legacy `/community` and `/notifications` routes export as static redirect stubs. Because all demo data is browser-local (`localStorage`), static hosting preserves the current behavior. See `DECISIONS.md` §D-011.

## Runtime composition

```text
src/app/layout.tsx
  ├── DataProvider
  │     └── M4FDataProviders (read models + shared infrastructure contracts)
  ├── DemoWorkflowProvider
  │     ├── createDemoRepositories()
  │     ├── demo scenarios / current Principal
  │     ├── feature application workflow services
  │     └── feature-scoped workflow contexts
  └── WorkspaceShell
        ├── shared navigation / route loading
        ├── demo actor switcher
        ├── notifications popover
        └── feature route content
```

Route files under `src/app` are intentionally thin. The root route renders the Community feed. Exact routes are listed in [Product Screen & Interaction Specification §16](../specifications/product-interaction-specification.md#16-current-implementation-mapping).

## Dependency direction

```text
Next.js route
  -> feature UI screen / presentation components
      -> feature workflow hook / scoped context
          -> application service / repository port
              -> browser-local demo repository adapter
                  -> injected BrowserStorage
```

- Domain modules own invariants, lifecycle transitions, and capability decisions.
- Application modules coordinate use cases and repository operations.
- Infrastructure adapters own browser persistence and compatibility/migration behavior.
- UI components render state and invoke workflow operations; they must not own domain policy or manipulate storage keys directly.
- `platform/demo` is the prototype composition root. It selects the demo Principal, creates repositories/services, and supplies feature-scoped contexts.
- `platform/data` supplies seeded/read-model providers and shared contracts. Its read-model providers are not the only workflow mechanism: mutations and persistence are handled through feature repository ports and scoped workflow contexts.
- `platform/ui` owns the shared shell and cross-feature presentation such as the global demo actor switcher.

## Feature ownership

| Feature | Current code ownership |
|---|---|
| Identity | Demo account lifecycle, session/return path, onboarding, profile and privacy settings |
| Community | Posts, media metadata, comments, Q&A/analysis lifecycles, reactions, saves, member follows, visibility and reports |
| Discovery | Explore/search projections, canonical topic detail and follow preferences, saved-content discovery |
| Knowledge | Official guides, revisions, authoring/review/publish/retire, guide requests and saved-guide workspace state |
| Team | Applications, applicant/reviewer workflow, conduct acceptance, membership, capabilities, roster, audit and reputation decisions |
| Benefits | Entitlement resolution and explicit unconfigured states |
| Coaching | Offerings and local coaching request/session lifecycle |
| Store | Catalogue, quotes, recipient IDs, simulated payment and fulfillment/order state |
| Notifications | In-app notification records, destinations, unread state and preferences |

This describes code ownership, not a one-to-one mapping to future services. See the [Domain Model](../domain/domain-model.md) for conceptual boundaries.

## Workflow contexts and application services

The demo composition exposes independently memoized contexts for Team, Guide, Moderation, Community, Discovery, Coaching, Identity, Notifications, and Store. Feature screens consume the narrowest context that provides their use cases. Team moderation surfaces compose Team governance with Moderation rather than treating moderation as a Team domain responsibility.

Workflow mutations are delegated to feature-owned application services and hooks. Extracted examples include Team application/membership and roster governance; Guide authoring and guide requests; Moderation report/decision actions; Community feed, composer, post detail and interaction actions; Coaching request actions; Store quote/order workflow; Identity/profile/onboarding; and Discovery topic-follow/saved-content projections.

A composite `useDemoWorkflows()` helper remains exported for compatibility/composition convenience, but feature UI files have been migrated away from importing it. New feature screens must use scoped contexts.

## Browser persistence

A shared `BrowserStorage` contract is injected into browser-backed repositories. Feature-owned repositories isolate data/key ownership for identity/auth/session, profile/privacy, onboarding, community interactions and visibility, member/topic follows, guide requests/workspace, team applications/workflows/governance, moderation, coaching, Store, notifications, and appearance/preferences.

- Browser persistence is local to the current browser profile. It is not a shared database and does not synchronize between users/devices.
- Repositories distinguish first-use absence from malformed or unavailable storage where implemented. Restore failures surface retry/error states and must not be silently replaced with empty defaults.
- Existing keys may be read for compatibility/migration; new writes belong to the owning feature adapter.
- The inline pre-hydration theme bootstrap in `app/layout.tsx` is an intentional exception so theme/accent can be applied before React hydration.

## Demo and authorization model

The shared header exposes 15 deterministic demo personas. Switching persona is a development simulation, not authentication. Team membership and capabilities are separate; privileged actions require explicit capabilities and reasoned/audited operations where specified. Domain authorization is still required even when the UI hides a control.

Demo adapters simulate external boundaries. They do not provide secure sessions, server-side authorization, real email, durable media hosting, real coaching availability, payment, inventory, shipping, or fulfillment.

## Current limitations and architecture debt

- The root demo composition remains responsible for scenario/principal selection and wiring many feature services. It is smaller and feature-scoped, but remains a composition hotspot.
- Some screens—especially Team governance and parts of Guides/Community—remain large and combine several presentation regions. Further decomposition is maintainability work, not a reason to change accepted journeys.
- Read-model fixtures and workflow repositories are browser-local; there is no backend adapter in this prototype.
- UI/interaction and end-to-end coverage is incomplete. Server-rendered component tests do not prove mounted callbacks, persistence, cross-route journeys, accessibility, or browser behavior.
- A source scan showing no storage calls in feature UI is not a full architecture or compilation guarantee.

## Change rules

1. Keep domain invariants out of JSX and infrastructure adapters.
2. Keep repository interfaces owned by the feature that owns the data.
3. Use scoped feature contexts; do not recreate a universal feature context.
4. Keep route components thin and presentation components explicit-prop where practical.
5. Preserve visible restore/save errors; never turn an adapter failure into a false empty state or success.
6. Update this document and the [Current Prototype Baseline](../delivery/current-prototype-baseline.md) when ownership, persistence, composition, or route structure changes.
