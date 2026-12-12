# Next task

Current branch: `main`. The deliverable is a complete, coherent, locally runnable prototype source that the product owner will tune and verify on their machine. Do not spend implementation time running local validation or browser verification; focus on completing workflows and polished UX.

## Release gate

1. Pull the latest `main`.
2. Run `npm ci`, `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build`.
3. Fix every failure before accepting the prototype as runnable.
4. Add UI/component and browser journey tests for the critical paths: register (including duplicate email) → verify (wrong/expired/resend/change email) → onboarding (skip/resume/review/edit) → feed; publish → comment/answer → notification; guide request → review → publish; team application → request information → resubmit → decision; coaching request → provider schedule → completion; store quote → accepted order → simulated payment → fulfillment; report → moderation decision.
5. Review Arabic RTL, responsive layouts, keyboard access, privacy boundaries, and every loading/empty/error/permission state.
6. Complete the remaining product-spec gaps: English/LTR parity and language switching; notification preferences; full team application detail and multi-member membership administration; guide library detail and multi-guide authoring; coaching offering detail and member request history; Store recipient/checkout/order history/detail flows; search and public profile completeness.
7. Add deterministic fake-adapter outcomes for delayed, empty, recoverable-error, permission-denied, conflict, and partial-data cases, then cover those states in UI/journey tests.

## Remaining product decisions / non-production boundaries

- Do not invent reputation thresholds, benefits amounts, eligibility, product prices, or commercial terms. Benefits remain visibly unconfigured until these are approved.
- Real authentication, email verification/reset delivery, secure sessions, server-side authorization, database persistence, media storage, payment, fulfillment, and coaching provider integrations require backend/provider decisions. Browser storage and demo codes are not substitutes.
- English LTR parity and full accessibility verification remain unfinished.
- Search is limited to loaded demo content; a real index/member directory is future backend work.
- Moderation, team, guide, coaching, Store, and notification data are browser-local demo state; they are not shared across accounts/devices.
- UI/E2E tests are not yet implemented. Domain/adapter test files have been authored but have not been executed. Recent onboarding recovery/skip rules and duplicate-registration validation have added unit coverage; randomized verification codes and email correction are implemented in the demo UI but still need browser verification.

## Architecture constraints

- Active repository: lawaty/M4F. Legacy reference only: lawaty/moba-4fun-legacy.
- Requirements: `docs/product/product-overview.md`, `docs/domain/domain-model.md`, `docs/specifications/product-interaction-specification.md`, and `docs/specifications/user-stories-and-journeys.md`.
- Keep Community media-first. Category, intent, and media format are independent.
- Team membership is not blanket authorization. Every privileged operation must enforce a capability.
- No automated reputation penalties. Human decisions require evidence and reason.
- No CI workflow unless explicitly requested.
- Record actual command output in `STATUS.md`; authored tests are not passing tests.
