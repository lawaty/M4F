# Decisions

## D-001 — Fresh implementation
**Decision:** Build the platform in lawaty/M4F without inheriting the old M4F implementation or architecture.
**Reason:** Current product documentation is the source of truth; legacy implementation is not a reliable design basis.

## D-002 — Legacy Store boundary
**Decision:** The former Store/mobile funnel repository is lawaty/moba-4fun-legacy. Treat it as a selective reference for proven backend capabilities only. Rebuild Store UI and customer journeys.
**Reason:** Old identity, pricing, UI, and architecture assumptions do not define the new platform.

## D-003 — Vertical slices
**Decision:** Implement end-to-end product capabilities with real domain behavior and testable rules.
**Reason:** The prototype is the working foundation, not a disconnected screen demo.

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
**Decision:** The current prototype remains Arabic/RTL. Do not expose a locale selector or spend the current prototype pass on English/LTR parity unless the product owner explicitly reactivates it.
**Reason:** Keep the current review scope focused on the agreed Arabic-first prototype journeys and avoid presenting a partial translation as a supported locale.

## D-011 — Next.js is UI-only and the app ships as a static export

**Decision:** Use Next.js only as the front-end UI framework. `next build` runs with `output: "export"` and `trailingSlash: true` and writes the deployable site to `out/`; the deployment static host (OpenLiteSpeed) serves those files directly. The delivered application has no Next.js Node server, no `next start`, no middleware, no API routes, and no request-time rendering. The three dynamic routes are enumerated at build time with `generateStaticParams` from the demo data.

**Reason:** The prototype is browser-local (demo repositories over `localStorage`) and needs no shared persistence, server authorization, or server-side rendering. Static hosting behind the deployment static host (OpenLiteSpeed) is simpler, matches the intended deployment model, and keeps the front end independent of a Next.js server process. Server-backed features remain out of scope until explicitly introduced.
