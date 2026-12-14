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
- Browser storage distinguishes missing keys from inaccessible storage; storage read/write/remove failures are surfaced rather than silently converted to empty data or successful writes.
- Guide workflow, Team workflow, and Moderation workflow adapters validate persisted record structure at the infrastructure boundary. Added tests cover malformed records and failed writes; they are authored and unrun.
- Mock integrations cover identity/session, profiles, onboarding, community, discovery, guides, team governance, moderation, coaching, Store, notifications, and preferences.
- Email, payments, fulfillment, coaching availability, media hosting, and external services are simulated or explicitly unavailable.
- No production backend, shared database, cross-device persistence, secure server session, server-side authorization, or real payment/booking/shipping integration is included.
- Domain rules and application ports remain independent of mock implementations.
- The root layout explicitly injects mock data and workflow providers. The neutral data context has no implicit mock fallback, and feature workflow consumers use contracts/hooks from `src/platform/application`.
- Feature UI modules use application-facing workflow contexts and identity profile ports; feature-owned mock read providers and workflow persistence hooks live in their feature infrastructure, while `platform/mock` handles cross-feature composition.

## Product boundaries

- Community and Knowledge operational contribution are one responsibility in the current team organization; community posts and official guides remain distinct product models.
- Team membership is separate from individual capabilities. Active membership is projected into the current principal by a team application service after state hydration; only explicitly granted capabilities are carried forward.
- Benefits and reputation values remain unconfigured where policy is not approved.
- Topic-suggestion governance and moderation appeals remain unresolved.
- Arabic/RTL is implemented; English/LTR parity is deferred.

## Persistence limitations

- Browser-local persistence is scoped to one browser profile and is not a security boundary or shared database.
- The current synchronous storage contract has no transaction, compare-and-swap, or cross-tab locking guarantee. Concurrent writes may overwrite each other; production concurrent-edit workflows need an explicit server revision/ETag conflict protocol.
- Browser-local data is disposable simulation state, not a durable source of truth.

## Verification

Authored tests are not evidence that they pass. No current claim is made that the latest repository head has passed typecheck, lint, tests, production build, mounted browser journeys, accessibility review, or responsive review. Record actual commands and results before marking work verified.

## Next engineering priorities

1. Add explicit concurrency semantics to application repository ports; the current browser-local adapter is last-write-wins and does not provide conflict safety.
2. Continue decomposing high-density page components into reusable presentation components and focused feature workflow hooks.
3. Reconcile the story/route matrix with implementation whenever a journey's actual behavior changes; do not invent unresolved product policy.
4. Audit remaining browser repositories for runtime shape validation and consistent read/write failure behavior.
5. Keep new feature UI dependent on application-facing contracts rather than concrete infrastructure modules.
