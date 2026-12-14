# Decisions

## D-001 — Fresh implementation
**Decision:** Build the platform in lawaty/M4F without inheriting the old M4F implementation or architecture.
**Reason:** Current product documentation is the source of truth; legacy implementation is not a reliable design basis.

## D-002 — Legacy Store boundary
**Decision:** The former Store/mobile funnel repository is lawaty/moba-4fun-legacy. Treat it as a selective reference for proven backend capabilities only. Rebuild Store UI and customer journeys.
**Reason:** Old identity, pricing, UI, and architecture assumptions do not define the new platform.

## D-003 — Vertical slices
**Decision:** Implement end-to-end product capabilities with real domain behavior and testable rules.
**Reason:** The application is the working foundation, not a disconnected screen demo.

## D-004 — Human-reviewed reputation penalties
**Decision:** Feedback is an input for review, not an automatic penalty. Only authorized reviewers may issue penalties after manual review.
**Reason:** Disagreement, criticism, controversial opinions, and debate are not inherently harmful contributions.

## D-005 — Separate expertise, reputation, progression, and team membership
**Decision:** Expertise is a capability/eligibility assessment; reputation reflects contribution; engagement level reflects progression; M4F Expert Team Member is an approved organizational role with scoped authority.
**Reason:** These concepts represent different things. Expertise alone does not grant team membership or benefits.

## D-006 — Centralized Benefits
**Decision:** Benefits resolves platform-wide entitlements consumed by Store, Coaching, and future capabilities. Approved team members receive maximum applicable benefits.
**Reason:** Avoid duplicated entitlement and pricing rules.

## D-007 — Community content and official guides are distinct
**Decision:** Community posts support general, question, discussion, analysis request, and analysis share intents. Official M4F guides are separate governed resources created/reviewed/published under team permissions.
**Reason:** Official knowledge needs authorship, review, patch relevance, and revision history that ordinary posts do not provide.

## D-008 — Canonical topics
**Decision:** Posts and guides reference curated canonical topics; members can follow topics. Topic-suggestion submission and governance remain unresolved and must not be implemented with guessed permissions.
**Reason:** Structured topic relationships enable reliable discovery and future recommendation without uncontrolled duplicate hashtags.

## D-009 — Conditional response tracking
**Decision:** Questions use Open/Answered/Resolved with accepted-answer semantics. Analysis requests use Open for analysis/Analysis received/Concluded without accepted answers. Other posts have no response status.
**Reason:** The lifecycle must reflect the kind of response the author is seeking.

## D-010 — Defer English/LTR parity
**Decision:** The current application remains Arabic/RTL. Do not expose a locale selector or spend the current application pass on English/LTR parity unless the product owner explicitly reactivates it.
**Reason:** Keep the current review scope focused on the agreed Arabic-first application journeys and avoid presenting a partial translation as a supported locale.

## D-011 — Next.js is the frontend build framework and the application is statically exported

**Decision:** Use Next.js and React for frontend routes, page composition, components, metadata, and build-time HTML generation. Configure `output: "export"` and `trailingSlash: true`; deploy the generated `out/` directory to a static web server. Production does not require a Next.js server.

**Reason:** The frontend is independently deployable and communicates with backend services through browser-side API adapters. Static export provides pre-rendered public pages while preserving client-side interactivity and API communication. Features requiring request-time server execution must be implemented by the backend or trigger a separately reviewed rendering decision.

## D-012 — The application uses replaceable mock adapters

**Decision:** Build the actual M4F routes, pages, reusable components, domain workflows, application services, and data contracts. The current composition injects deterministic mock adapters for identity, read models, persistence, and external integrations. Production adapters implement the same ports/contracts. Mock identities are configuration and test fixtures, not product roles or a user-facing selector.

**Reason:** The frontend is a durable application foundation. Replacing infrastructure must not require rebuilding the UI or rewriting domain behavior. Product journeys remain normal application flows; tests exercise alternate principals and adapter outcomes without a user-facing persona selector.
