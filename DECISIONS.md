# Architecture and product decisions

## D-001 — Deliver the application as vertical slices
**Decision:** Implement product capabilities through connected routes, domain rules, application workflows, adapters, and tests.
**Reason:** Each user outcome must be supported by a coherent application path rather than disconnected screens.

## D-002 — Human-reviewed reputation decisions
**Decision:** Feedback is evidence for review, not an automatic penalty. Only explicitly authorized reviewers may issue or reverse reasoned reputation decisions.
**Reason:** Disagreement, criticism, controversial opinions, and debate are not inherently harmful contributions.

## D-003 — Keep expertise, reputation, progression, and team membership distinct
**Decision:** Expertise is assessed capability; reputation reflects reviewed contribution; engagement level reflects participation progression; M4F Expert Team Member is approved organizational membership with scoped authority.
**Reason:** These concepts have different meanings and must not implicitly grant one another's privileges.

## D-004 — Centralize Benefits
**Decision:** Benefits resolves platform entitlements consumed by Store, Coaching, and future features. Feature modules do not independently calculate discounts or eligibility.
**Reason:** One policy source prevents inconsistent entitlements and duplicated business rules.

## D-005 — Keep Community posts and Official Guides as distinct content models
**Decision:** Community posts support general, question, discussion, analysis-request, and analysis-share intents. Official M4F Guides are governed resources with authorship, review, revision, publication, and retirement workflows.
**Reason:** A community contribution must not be mistaken for an official, reviewed resource.

## D-006 — Use canonical topics
**Decision:** Posts and guides reference curated canonical topics; members can follow topics. Topic-suggestion governance remains unresolved and must not be assumed.
**Reason:** Stable taxonomy supports discovery without uncontrolled duplicate tags.

## D-007 — Make response tracking conditional on post intent
**Decision:** Questions use Open/Answered/Resolved with accepted-answer semantics. Analysis requests use Open/Analysis received/Concluded without accepted answers. Other post intents have no response status.
**Reason:** The lifecycle must represent the interaction the author requested.

## D-008 — Arabic/RTL is the current supported presentation
**Decision:** Arabic is the default and only currently supported application locale. Do not expose a locale selector until English/LTR parity is implemented and verified.
**Reason:** A partially translated interface must not be presented as a supported locale.

## D-009 — Next.js is the frontend build framework
**Decision:** Use Next.js and React for routes, page composition, metadata, reusable UI, and build-time HTML generation. Configure static export (`output: "export"`, `trailingSlash: true`) and deploy the generated `out/` directory to OpenLiteSpeed. The production frontend is static: it has no Next.js server, middleware, API routes, or request-time rendering.
**Reason:** OpenLiteSpeed serves the static `out/` directory directly, while the frontend remains independently deployable and can call backend APIs from the browser. Static export provides pre-rendered pages while retaining client-side interactivity.

## D-010 — Use replaceable mock adapters
**Decision:** The application composition injects deterministic mock adapters behind feature-owned ports and data contracts. Production adapters must implement those same contracts. The UI and domain/application layers must not depend on mock implementation details.
**Reason:** Replacing data and integrations must not require rewriting routes, components, domain rules, or application workflows.

## D-011 — Keep team membership separate from capabilities
**Decision:** M4F Expert Team membership is one approved organizational membership. Responsibilities such as community moderation, guide authoring/review/publication, Store operations, and coaching operations are separately assigned capabilities. Community and Knowledge contribution are one operational responsibility in the current team organization.
**Reason:** One team can distribute multiple responsibilities without creating separate account types or granting every member blanket authority.

## D-012 — Do not add automated CI workflows by default
**Decision:** Local build, test, and documentation commands are documented. Add hosted automation only when explicitly requested.
**Reason:** The current delivery workflow is based on owner-run local verification.
