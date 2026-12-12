# Remaining prototype work

Current branch: `main`. The product owner will run and verify the source locally. Do not spend implementation time on local builds, lint, typecheck, browser verification, or CI. Focus on closing product journeys and delivering coherent source code.

## Remaining product work

1. **Language parity:** implement a real Arabic/English locale switch, route-preserving direction changes, and complete English copy across the shared shell and feature journeys. A language selector without translated screens is not completion.
2. **Multi-guide authoring:** replace the single shared demo draft with a multi-record authoring workspace. Support creating and selecting drafts, per-guide revisions, review history, approval, publishing, retirement, and author/reviewer/publisher permission boundaries.
3. **Team applications:** replace the single seeded application with a multi-applicant review queue and per-applicant detail/history, while keeping applicant-only evidence and reviewer-only notes private.
4. **Identity and settings:** complete account settings and preference journeys, improve session/destination continuity, and make the demo boundaries explicit. Do not imply that browser-local identity is secure authentication.
5. **Community completeness:** add edit/delete ownership journeys for posts/comments, stronger member/topic discovery, and a clearer media composition/upload lifecycle with honest unsupported states.
6. **Coaching and Store:** continue from the new detail views toward provider/manager workspaces, scheduling/recipient details, and order history. Do not invent prices, availability, benefits, or payment/shipping outcomes.
7. **UI states and accessibility:** ensure all feature screens have useful loading, empty, error/retry, permission-denied, and success states; improve keyboard, focus, screen-reader, and small-screen behavior.

## Product decisions and non-production boundaries

- Do not invent reputation thresholds, benefits amounts, eligibility, product prices, stock, coaching availability, or commercial terms. Benefits remain unconfigured until policy is approved.
- Real authentication, email verification/reset delivery, secure sessions, server-side authorization, database persistence, media storage, payment, fulfillment, and coaching provider integrations require backend/provider decisions.
- Search is limited to loaded demo content; a real search index/member directory is future backend work.
- Team, guide, moderation, coaching, Store, and notification data are browser-local demo state; they are not shared across accounts/devices.
- UI/E2E tests have not been implemented as a complete journey suite. Authored domain/adapter tests are not passing evidence because the product owner has asked that local validation be left to their machine.

## Architecture constraints

- Active repository: `lawaty/M4F`. Legacy reference only: `lawaty/moba-4fun-legacy`.
- Requirements: `docs/product/product-overview.md`, `docs/domain/domain-model.md`, `docs/specifications/product-interaction-specification.md`, and `docs/specifications/user-stories-and-journeys.md`.
- Keep Community media-first. Category, intent, and media format are independent.
- Team membership is not blanket authorization. Every privileged operation must enforce a capability.
- No automated reputation penalties. Human decisions require evidence and reason.
- No CI workflow unless explicitly requested.
