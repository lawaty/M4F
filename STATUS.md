# Project status

**Status:** Initial foundation and first interactive community slice committed. Local verification still pending.

## Established
- Fresh implementation in `lawaty/M4F`; current product documentation is the requirements source.
- Legacy M4F code and architecture are not a foundation.
- Old Store is a selective reference for proven capabilities, not a UI, contract, or architecture template.
- Arabic/RTL-first responsive home page.
- Community discussions: domain validation, create use case, repository port, browser-local demo adapter, list/create/detail UI, and focused domain tests.

## Not yet verified
- Dependencies have not been installed in a local project environment; build, lint, typecheck, tests, and browser behavior remain unverified.
- GitHub Actions CI workflow is configured, but the first runs are failing immediately before any step details are exposed. The connector cannot retrieve the job logs, so the cause is still unknown.
- Demo discussions are stored in browser localStorage only. This is not production persistence, authentication, or multi-user behavior.
- Discussion author is a demo identity. Replies, reactions, reporting, moderation, and reputation effects are not implemented.
- Light/dark/system theme and English locale switching are not implemented yet.

## Current slice
The community prototype can list seeded discussions, create a discussion, and open its detail page. The next step is local verification, then replacing the browser-only demo adapter with the chosen persistence approach.
