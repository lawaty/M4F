# Project status

**Status:** Fresh Next.js foundation, earlier community slice, and initial modular UI workspace committed; product flows, interaction specification and UI architecture documented. Local verification remains pending.

## Repository boundaries
- Active implementation: lawaty/M4F.
- Renamed original Store/mobile funnel repository: lawaty/moba-4fun-legacy (legacy/reference only).
- Current product documentation is the requirements source.
- Legacy M4F code/architecture are not a foundation.
- Store capabilities may be selectively referenced; Store UI and journeys are to be rebuilt.

## Established
- Fresh Next.js/TypeScript foundation and Arabic/RTL-first responsive home page.
- Community feed with post intent, optional image URL, reactions, comments, local demo repository, and domain tests.
- Product overview, domain model, product interaction specification, and delivery scope documents added under docs/.
- Product flows now specify registration, verification, resumable onboarding, profile, feed, questions/analysis lifecycle, official guides, Benefits, team application/approval/onboarding, Coaching, Store, notifications, and settings.
- M4F Expert Team Member is the approved team role; no separate Verified Expert role.
- Official guides are separate governed content, not a community post type.

## Known limitations
- Build, lint, typecheck, tests, and browser behavior have not been run locally; do not treat existing commits as verified.
- The earlier `/community` implementation used browser localStorage; `/community` redirects to the canonical root Community route. The obsolete `/workspace` route tree has been removed. The workspace feed currently uses provider fixtures, not that repository.
- Demo identity is shared within a browser profile.
- Media is currently URL-based; managed upload/storage is not implemented.
- The unified application at `/` uses read-oriented demo providers injected through the root `DataProvider`; it is not connected to real APIs/application services. Feature routes share one application shell.
- Light/dark/system theme and English locale switching are not yet implemented in the UI.
- Current feed model still needs alignment with the documented post intents, canonical topics, separate answers, and conditional response tracking.
- Existing older discussion-specific prototype files remain and need review before removal.

## Current next priority
Treat `docs/specifications/product-interaction-specification.md` as the screen/flow contract and `docs/architecture/ui-architecture.md` as the UI dependency contract. First run local checks and fix workspace integration issues. Then implement one vertical slice at a time, beginning with Identity registration, verification simulation, resumable onboarding, and profile; extend provider contracts with explicit operations as each slice needs them.
