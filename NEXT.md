# Next task

Implement against the agreed product flows in docs/specifications/prototype-wireframe.md. Do not improvise additional screens or product behavior without updating the specification.

## Current UI design progress
- Added `/prototype`, an interactive high-fidelity RTL workspace with responsive desktop/mobile shell and first-pass screens for Community, Official Guides, Benefits, Coaching, Store, Team, and Profile.
- This is a visual foundation, not completion of the documented journeys. Next: replace illustrative values with domain-backed demo data, implement actual route-specific screens and interactions, and add registration/sign-in/onboarding plus team application/review flows.
- Run install, typecheck, lint, tests, and build in the local checkout before treating the implementation as verified.

## Immediate sequence
1. In the local checkout, run npm install, typecheck, lint, tests, and build; fix existing issues before expanding.
2. Reconcile Community domain/UI with the documented intents: general, question, discussion, analysis_request, analysis_share. Remove official guide as a community post type if present.
3. Add canonical topic associations and topic follows.
4. Separate question answers from comments; implement accepted answer, resolve, and reopen transitions.
5. Implement analysis-request lifecycle without accepted-answer semantics.
6. Build registration, sign-in, verification simulation, resumable onboarding, and shared profile.
7. Continue with official guide library and permission-scoped team author/review/publish workflow.
8. Add Benefits and team application/approval/onboarding flows, then Coaching and Store vertical slices.

## Constraints
- Active repository: lawaty/M4F.
- Legacy reference only: lawaty/moba-4fun-legacy.
- Product source: docs/product/product-overview.md.
- Domain source: docs/domain/domain-model.md.
- Screen/interaction contract: docs/specifications/prototype-wireframe.md.
- Do not migrate Store before Identity and Benefits contracts are defined.
- Do not invent numeric benefit/reputation thresholds or commercial policy.
- No GitHub Actions workflow unless explicitly requested.
- Do not claim local verification unless checks have actually run.
