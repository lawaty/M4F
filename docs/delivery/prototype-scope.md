# Prototype Delivery Scope

**Objective:** The prototype is the concrete initial product foundation/reference implementation, not an investor demo or disposable mockup. It establishes real domain transitions, local workflows, persistence adapters, feature boundaries, and reviewable user journeys.

**Current implementation snapshot:** [Current Prototype Baseline](current-prototype-baseline.md).

## Current included prototype scope

- Unified Arabic/RTL Next.js application with shared responsive workspace shell, semantic themes, accent presets, loading/error/empty states, navigation feedback, focus visibility, reduced-motion and forced-colors support.
- Visitor and 15 deterministic demo personas, selected through a shared development actor switcher.
- Local demo registration, verification, login, password recovery, resumable onboarding, profile editing, privacy preferences, notification preferences, and browser-local account-data closure.
- Media-led Community feed with independent content categories and interaction intents; local posts, reactions, comments, saves, follows, share links, post detail, question lifecycle, analysis lifecycle, and reporting.
- Discovery across All/Posts/Topics/Guides/Members, contextual filters, canonical topic detail/following, public member profiles, and saved posts/guides.
- Official guide library/reader, guide requests, multiple authoring drafts, immutable revisions, review/request-changes/rejection/approval, publishing, new revisions, retirement, and author notifications.
- Team application/review/onboarding, scoped membership capabilities, roster management, reasoned changes, audit history, moderation review, and human-reviewed reputation decisions/reversals.
- Benefits/entitlement domain and explicit unconfigured UI state; no policy values are fabricated.
- Coaching inquiry/request lifecycle with provider-side accept/decline/schedule/reschedule/complete demo transitions.
- Store quote/order lifecycle with recipient IDs, owner correction, manager pricing, quote acceptance, simulated payment/retry, and local fulfillment timeline.
- In-app notification popover, safe contextual destinations, read/unread state, retry, and per-kind notification preferences.
- Feature-owned domain/application/infrastructure layers, scoped workflow contexts, browser repositories, and injected BrowserStorage adapters.
- Domain/repository/provider tests and selected server-rendered UI component tests authored for important rules and states. These tests remain unrun.

## Explicitly deferred or not implemented

- English/LTR parity and locale switching. Arabic/RTL is the only active UI direction; keep the locale selector unavailable.
- Topic-suggestion governance and moderation appeals until product policy is approved.
- Benefits/reputation formulas, thresholds, discounts, amounts, quotas, and entitlement caps until configured.
- Production authentication, secure sessions, server-side authorization, email delivery, shared database, cross-device synchronization, and real account deletion.
- Durable image/video hosting, local video upload/transcoding, production moderation pipeline, push/email notifications.
- Real coaching availability/calendar booking and provider integrations.
- Real Store inventory, payment processing, shipping, distributor fulfillment, wallet/ledger operations, and commercial policy.
- Full UI interaction/E2E coverage and complete accessibility/manual responsive review.

## Current architecture and data boundary

- Route files under `src/app/` select feature screens; Community is the root route.
- `app/layout.tsx` composes `DataProvider`, `DemoWorkflowProvider`, and the shared `WorkspaceShell`.
- `platform/data` supplies seeded read models and shared contracts. Feature mutations and persistence use feature-owned repositories, application workflow services, and scoped workflow contexts.
- `platform/demo` composes deterministic personas, repositories, application services, and feature contexts.
- Browser persistence is injected behind a shared `BrowserStorage` contract. Feature UI components do not directly manipulate storage keys. The pre-hydration theme bootstrap is the intentional exception.
- Browser-local data is for the current browser profile only. It is not a backend or production security boundary.

See [UI Architecture](../architecture/ui-architecture.md) and [Product Screen & Interaction Specification §16](../specifications/product-interaction-specification.md#16-current-implementation-mapping).

## Engineering constraints

- Modular application; no premature microservices.
- Domain rules do not live only in React components or demo adapters.
- External integrations use ports/adapters.
- Benefits is the single source for entitlements; Store and Coaching consume its output.
- Team membership is explicit, approved, and permission-scoped.
- Official guides are separate from community posts.
- Topics use canonical IDs and curated aliases.
- Response tracking exists only for eligible post intents.
- No automatic reputation penalties.
- Do not implement unresolved topic-governance or moderation-appeal policy by assumption.
- No backend work in the current prototype pass.
- No GitHub Actions workflow unless explicitly requested.

## Definition of done for a vertical slice

- The agreed user journey and its alternative paths are implemented.
- Domain transitions/invariants are explicit and tested.
- Feature repository behavior and error/restore states are covered.
- Loading, empty, error, validation, and permission states exist where applicable.
- The behavior is reachable through the real application shell and uses the mounted demo adapter.
- Demo/external limitations are honest and visible.
- Documentation and story-to-test traceability are updated with the implementation.
- Applicable automated tests pass and the mounted browser journey is manually verified before claiming the slice verified.

## Current verification

The implementation and documentation have been updated through GitHub. No local install, typecheck, lint, test, build, CI, or browser verification has been performed as part of this reconciliation. Authored tests are not passing evidence. The product owner will validate in the local checkout.
