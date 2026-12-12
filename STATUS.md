# Project status

**Status:** Unified application with a media-led Community feed foundation and a first Identity slice: demo registration, contact verification, sign-in, and resumable five-step onboarding. Product interaction specification remains the scope contract. Local verification remains pending.

## Repository boundaries
- Active implementation: lawaty/M4F.
- Renamed original Store/mobile funnel repository: lawaty/moba-4fun-legacy (legacy/reference only).
- Current product documentation is the requirements source.
- Legacy M4F code/architecture are not a foundation.
- Store capabilities may be selectively referenced; Store UI and journeys are to be rebuilt.

## Established
- Fresh Next.js/TypeScript foundation and Arabic/RTL-first responsive home page.
- Community feed now distinguishes content type from interaction intent and presents image-led social posts with filters for funny, gameplay, highlights, guides, and general content.\n- Identity demo flow now includes registration, six-digit contact-verification simulation, sign-in on the same browser, and a five-step onboarding wizard with browser-local resume.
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
- Community composer and reactions are currently local UI state; posts do not survive a refresh and actions such as comments/share are not yet implemented. Media uses URLs only; no managed upload or real video playback pipeline exists.\n- Authentication and onboarding are browser-local demo flows only. Email delivery, password recovery, sessions, server-side identity, route protection, and production security are not implemented. Onboarding saves a profile snapshot locally, not to a backend.\n- The feed still needs proper post detail, canonical topics/follows, separate answers, response lifecycle, and authorization.
- Existing older discussion-specific prototype files remain and need review before removal.

## Current next priority
Treat `docs/specifications/product-interaction-specification.md` as the screen/flow contract and `docs/architecture/ui-architecture.md` as the UI dependency contract. First run local checks and fix integration issues. Then complete the Identity vertical slice (registration, verification simulation, sign-in, onboarding persistence, and profile) and finish the Community vertical slice (persistent composer, media handling, post detail, topics, comments/answers, and lifecycle rules).
