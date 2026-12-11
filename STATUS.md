# Project status

**Status:** Fresh foundation plus first interactive community slice committed; product flows and wireframe baseline documented. Local verification remains pending.

## Repository boundaries
- Active implementation: lawaty/M4F.
- Renamed original Store/mobile funnel repository: lawaty/moba-4fun-legacy (legacy/reference only).
- Current product documentation is the requirements source.
- Legacy M4F code/architecture are not a foundation.
- Store capabilities may be selectively referenced; Store UI and journeys are to be rebuilt.

## Established
- Fresh Next.js/TypeScript foundation and Arabic/RTL-first responsive home page.
- Community feed with post intent, optional image URL, reactions, comments, local demo repository, and domain tests.
- Product overview, domain model, prototype wireframe, and delivery scope documents added under docs/.
- Product flows now specify registration, verification, resumable onboarding, profile, feed, questions/analysis lifecycle, official guides, Benefits, team application/approval/onboarding, Coaching, Store, notifications, and settings.
- M4F Expert Team Member is the approved team role; no separate Verified Expert role.
- Official guides are separate governed content, not a community post type.

## Known limitations
- Build, lint, typecheck, tests, and browser behavior have not been run locally; do not treat existing commits as verified.
- Feed data uses browser localStorage; it is not server persistence, authentication, or multi-user behavior.
- Demo identity is shared within a browser profile.
- Media is currently URL-based; managed upload/storage is not implemented.
- Homepage sample feed is illustrative, not connected to live feed data.
- Light/dark/system theme and English locale switching are not yet implemented in the UI.
- Current feed model still needs alignment with the documented post intents, canonical topics, separate answers, and conditional response tracking.
- Existing older discussion-specific prototype files remain and need review before removal.

## Current next priority
Treat docs/specifications/prototype-wireframe.md as the UI/flow contract. Before expanding the current feed, reconcile its implementation with the documented content intents, topic associations, answer-vs-comment distinction, and response lifecycles. Then build the next vertical slice: registration, verification simulation, onboarding, and profile.
