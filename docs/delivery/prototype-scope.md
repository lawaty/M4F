# Prototype Delivery Scope

**Objective:** The prototype is the concrete initial product foundation/reference implementation, not an investor demo or disposable mockup. It must establish real interactions, domain behavior, state transitions, component boundaries, and testable rules.

## Included
- Fresh Next.js implementation.
- Arabic RTL and English LTR; Light/Dark/System theme.
- Visitor/member experiences.
- Registration, sign-in, contact-verification simulation, resumable onboarding, shared profile.
- Community feed, canonical topics, topic follows, post detail.
- Question answers/acceptance/resolution and analysis-request lifecycle.
- Separate official guide library with team author/review/publish workflow.
- Benefits overview and configured demo entitlement resolution.
- Team application, manual approval simulation, team onboarding, scoped permissions.
- Coaching discovery/request.
- Store catalogue/order using Identity and Benefits contracts.
- Simulated external integrations behind replaceable interfaces.
- Tests for important invariants and state transitions.

## Not required initially
Production auth/email delivery, real MLBB verification, real payment/distributor/fulfilment, real notification delivery, advanced recommendation ranking, automated moderation penalties, microservices/complex infrastructure, or final numeric reputation/benefit/commercial policies.

## Current UI foundation
The initial UI is one application mounted at `/`, organized by product module rather than a separate prototype/workspace mode:
- Next.js route files under `src/app/` select feature screens; Community is the root route.
- The root layout composes the shared shell from `src/platform/ui/` for the entire application.
- UI-facing provider contracts and dependency injection live in `src/platform/data/`.
- Demo providers currently supply read models for Identity, Community, Knowledge/Guides, Benefits, Coaching, Store, and Team.
- Feature screens live under `src/modules/*/ui/`.

This establishes presentation and data-provider boundaries only. The current screens are not complete implementations of the included flows. See `docs/architecture/ui-architecture.md`.

## Engineering constraints
- Modular application; no premature microservices.
- Domain rules do not live only in React components.
- External integrations use ports/adapters.
- Benefits is the single source for entitlements; Store and Coaching consume its output.
- Team membership is explicit, approved, and permission-scoped.
- Official guides are separate from community posts.
- Topics use canonical IDs and curated aliases.
- Response tracking exists only for eligible post intents.
- No automatic reputation penalties.
- Do not migrate Store before Identity and Benefits contracts are stable.
- No GitHub Actions workflow unless explicitly requested.

## Definition of done for a vertical slice
- End-to-end user flow works.
- Domain transitions/invariants are explicit and tested.
- Loading, empty, error, validation, and permission states exist.
- Behavior is not UI-only fake state.
- Demo/external limitations are honest and visible.
- Documentation changes with product/domain decisions.
- Developer runs local typecheck, lint, tests, build, and browser checks before claiming verification.

## Current verification
GitHub files were edited through the GitHub integration. No local install, typecheck, lint, test, build, or browser verification has been performed by the assistant. Run checks in the local checkout before treating existing UI as stable.
