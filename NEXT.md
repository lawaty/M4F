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
1. Run local typecheck, lint, tests, and build; GitHub edits have not been verified in a local runtime.
2. Complete Identity: password recovery, profile editing, session handling, route protection, and backend persistence. Registration, contact-verification simulation, sign-in, and resumable onboarding are browser-local demo flows.
3. Complete Community: persist posts, support managed image/video uploads, proper intent filters, post detail, comments, answers, reactions, saves, canonical topics, and follows. Current composer and reactions are session-only.
4. Implement question and analysis-request lifecycles with domain tests and authorization.
5. Complete Official Guides and permission-scoped team author/review/publish workflows.
6. Implement Benefits and team application/approval/onboarding flows.
7. Implement Coaching, Store, notifications, and settings vertical slices.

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
