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
- Mock integrations cover identity/session, profiles, onboarding, community, discovery, guides, team governance, moderation, coaching, Store, notifications, and preferences.
- Email, payments, fulfillment, coaching availability, media hosting, and external services are simulated or explicitly unavailable.
- No production backend, shared database, cross-device persistence, secure server session, server-side authorization, or real payment/booking/shipping integration is included.
- Domain rules and application ports remain independent of mock implementations.
- The root layout explicitly injects mock data and workflow providers. The neutral data context has no implicit mock fallback, and feature workflow consumers use contracts/hooks from `src/platform/application`.
- Feature UI modules use application-facing workflow contexts and identity profile ports; feature-owned mock read providers and workflow persistence hooks live in feature infrastructure, while `platform/mock` handles cross-feature composition.

## Product boundaries

- Community and Knowledge operational contribution are one responsibility in the current team organization; community posts and official guides remain distinct product models.
- Team membership is separate from individual capabilities. Active membership is projected into the current principal by a team application service after state hydration; only explicitly granted capabilities are carried forward.
- Benefits and reputation values remain unconfigured where policy is not approved.
- Topic-suggestion governance and moderation appeals remain unresolved.
- Arabic/RTL is implemented; English/LTR parity is deferred.

## Verification

Authored tests are not evidence that they pass. No current claim is made that the latest repository head has passed typecheck, lint, tests, production build, mounted browser journeys, accessibility review, or responsive review. Record actual commands and results before marking work verified.

## Next engineering priorities

1. Keep the mock composition root limited to adapter selection, state hydration, and scoped context composition. Feature-owned principal resolution, application privacy projection, read fixtures, and mock workflow persistence now live in their owning modules.
2. Strengthen adapter contracts for persistence, failures, empty results, conflicts, authorization, and concurrent updates so production API adapters replace mocks without page/domain rewrites.
3. Continue decomposing high-density page components into reusable presentation components and focused feature workflow hooks.
4. Reconcile the story/route matrix with implementation whenever a journey's actual behavior changes; do not invent unresolved product policy.
5. Keep new feature UI dependent on application-facing contracts rather than concrete infrastructure modules.
