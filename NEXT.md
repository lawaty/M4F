# Next task

Continue the full user-story backlog in `docs/specifications/user-stories-and-journeys.md`. Current branch: `main`. The former feature branch has been fast-forwarded into main.

## Immediate sequence

1. Pull `main` into a local checkout and run `npm install`, `npm run typecheck`, `npm run lint`, and `npm test`. Fix all failures before claiming the current implementation works. GitHub-only edits have not been locally verified.
2. Complete Identity US-B01–US-B07: verification expiry/resend, session/route guards, reset-token simulation, browser persistence adapter contracts, profile privacy, and end-to-end registration → verification → onboarding → feed tests.
3. Complete Community US-C01–US-C07 and US-D01–US-D05: post detail route, persistent comments/reactions/saves/follows, distinct answers, question lifecycle UI, analysis lifecycle UI, and tests.
4. Complete Discovery US-E01–US-E03: canonical topics, follows, search, saved library, privacy isolation, and empty/error states.
5. Complete Official Guides US-F01–US-F05: guide requests, revision history, persistent fake repository, and author/reviewer/publisher journey tests.
6. Complete Team US-G01–US-G06: durable application adapter, applicant/reviewer privacy, capability administration, membership suspension/removal, and audit tests.
7. Complete Reputation/Moderation US-H01–US-H04: report queue, appeals/reversal UI, contribution policy configuration, and audit persistence. Do not invent numeric scoring thresholds.
8. Complete Benefits/Coaching/Store US-I01–US-I05: configured entitlement fixtures, coaching request adapter/statuses, verified price quotes, order/payment/fulfillment fake adapters, and error/conflict journeys. Do not invent prices or eligibility policy.
9. Complete Notifications/Preferences/Privacy US-J01–US-J03: event-driven demo notifications, locale/theme persistence, privacy settings, and account-closure journey.
10. Add UI and end-to-end tests for every story; update `docs/delivery/test-coverage.md` only with actual passing results.

## Product and architecture constraints

- Active repository: lawaty/M4F. Legacy reference only: lawaty/moba-4fun-legacy.
- Product overview: `docs/product/product-overview.md`.
- Domain model: `docs/domain/domain-model.md`.
- Screen/interaction contract: `docs/specifications/product-interaction-specification.md`.
- User stories/journeys: `docs/specifications/user-stories-and-journeys.md`.
- TDD process: `docs/delivery/tdd-delivery-plan.md`.
- Test traceability: `docs/delivery/test-coverage.md`.
- Keep Community media-first. Content category, interaction intent, and media format are separate dimensions.
- Team membership is not blanket authorization. Every privileged operation needs server/application enforcement and negative tests.
- No automated reputation penalties. Human review requires evidence and reason.
- Do not invent numeric reputation thresholds, benefit amounts, eligibility rules, prices, or availability.
- No GitHub Actions workflow unless explicitly requested.
- Record actual local verification results; never imply GitHub edits were built or tested.
