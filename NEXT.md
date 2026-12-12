# Next task

Implement against the agreed product flows in docs/specifications/product-interaction-specification.md. Do not improvise additional screens or product behavior without updating the specification.

## Current UI foundation
- Replaced the monolithic `/prototype` mock screen with one modular application mounted at `/`. Community is the root screen; other feature routes are `/guides`, `/benefits`, `/coaching`, `/store`, `/team`, and `/profile`.
- Shared shell: `src/platform/ui/workspace-shell.tsx`; provider contracts/injection: `src/platform/data`; feature screens: `src/modules/*/ui`; root composition: `src/app/layout.tsx`.
- Read-oriented demo providers currently supply Identity, Community, Guides, Benefits, Coaching, Store, and Team data.
- Architecture details: `docs/architecture/ui-architecture.md`.
- This is a starting UI architecture, not completed product behavior. Mutations, authentication, authorization, error states, and real adapters remain future vertical slices.
- No local install, typecheck, lint, test, build, or browser verification has been performed.

## Immediate sequence
1. In the local checkout, run npm install, typecheck, lint, tests, and build; fix existing issues before expanding. Resolve integration issues in the unified root application before adding more screens.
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
- Screen/interaction contract: docs/specifications/product-interaction-specification.md.
- Do not migrate Store before Identity and Benefits contracts are defined.
- Do not invent numeric benefit/reputation thresholds or commercial policy.
- No GitHub Actions workflow unless explicitly requested.
- Do not claim local verification unless checks have actually run.
