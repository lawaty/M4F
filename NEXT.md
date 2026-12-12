# Next task

The user-story catalogue is now the backlog contract. Do not start broad UI work until the story slice has tests and explicit fake-adapter scenarios.

## Immediate slice: Identity onboarding (US-B01–US-B07)

1. Inspect and run the existing local checks in the user's checkout; do not claim success from GitHub-only edits.
2. Extract onboarding state transitions and validation from `src/app/onboarding/page.tsx` into Identity domain/application code.
3. Define Identity-owned ports for account, verification, session, and onboarding/profile persistence.
4. Mount deterministic fake adapters through the root composition. Include visitor, unverified, incomplete-onboarding, completed-member, and failure scenarios.
5. Write domain/application tests first, then UI tests for registration → verification → onboarding → feed, including skip/resume/reload, validation, empty optional fields, and errors.
6. Implement the slice and update `docs/delivery/test-coverage.md`.

## Product constraints

- Active repository: lawaty/M4F. Legacy reference only: lawaty/moba-4fun-legacy.
- Product overview: `docs/product/product-overview.md`.
- Domain model: `docs/domain/domain-model.md`.
- Screen/interaction contract: `docs/specifications/product-interaction-specification.md`.
- User stories/journeys: `docs/specifications/user-stories-and-journeys.md`.
- TDD process: `docs/delivery/tdd-delivery-plan.md`.
- Test traceability: `docs/delivery/test-coverage.md`.
- Keep Community media-first: content category, interaction intent, and media format are separate dimensions. Do not regress to a text-only knowledge feed.
- Increase readability without making the interface visually bloated; retain meaningful hierarchy and accessible metadata.
- Team membership is not blanket authorization. Privileged operations require explicit capabilities and negative tests.
- Do not invent reputation thresholds, benefit amounts, eligibility rules, prices, or availability.
- No GitHub Actions workflow unless explicitly requested.
- Record actual local verification results; never imply GitHub edits were built or tested.
