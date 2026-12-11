# Next task

Verify the current foundation locally, then implement the first persistent data adapter for community discussions.

## Verification
- Install dependencies.
- Run `npm run typecheck`, `npm run lint`, `npm test`, and `npm run build`.
- Fix failures before expanding the feature set.
- Manually verify create/list/detail behavior and mobile layout.

## Follow-up
- Choose the initial database and persistence approach from the current architecture documentation.
- Replace the browser-local demo repository with a server-side adapter without moving domain rules into UI.
- Add server-side validation and authenticated identity before treating discussion creation as a real user operation.

## Constraints
- Product requirements: https://m4f.drolez-apps.cloud/docs
- Do not inherit old M4F source architecture.
- Do not begin Store migration before identity and Benefits contracts are defined.
- Keep this a coherent working prototype, not a disconnected screen collection.
