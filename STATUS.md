# Project status

**Status:** Unified M4F application on feature branch `feature/m4f-user-journeys`. Broad user-story implementation is in progress. Several domain rules and demo UI workflows have been added, but the product backlog is not complete and no local checks have been run.

## Repository boundaries
- Active implementation: lawaty/M4F.
- Renamed original Store/mobile funnel repository: lawaty/moba-4fun-legacy (legacy/reference only).
- Product overview, interaction specification, user-story catalogue, and test-coverage matrix are the requirements source.
- Legacy M4F code/architecture are not a foundation.

## Implemented foundations on this branch
- Arabic/RTL-first unified application and larger typography.
- Media-led Community feed with Funny/Memes, Gameplay, Highlights, Guides/Tips, and General categories.
- Feed composer separates content category from interaction intent and media kind; demo posts use a social-post domain factory and fake repository.
- Demo feed includes media cards, category filters, For You/Following/Latest modes, local follows, likes, comments, saves, and share action. Some interaction state is still browser/session-local.
- Identity domain rules for registration validation, activation, password-reset response, onboarding progress, and safe restoration; domain and adapter tests authored.
- Onboarding wizard now uses tested domain transitions and mounted demo repository, with browser-local persistence for refresh/resume.
- Profile editing and demo sign-out; password recovery entry with neutral response. No real reset email/token.
- Question and analysis-request lifecycle domain rules and tests.
- Capability-based team authorization; membership is explicitly separate from privileges.
- Demo scenario provider mounted at root with visitor, unverified member, ordinary member, team member without special capability, guide author/reviewer/publisher, application reviewer, reputation reviewer, moderator, and administrator.
- Team application submit/review UI and guide draft/review/publish UI use domain policies.
- Human moderation and reputation review demo panels require explicit capabilities, evidence, and reason.
- Benefits entitlement, coaching request, and Store order lifecycle domain rules and tests.
- Product interaction spec, full user-story/journey catalogue, TDD plan, and story-to-test matrix documented.

## Important limitations
- No local typecheck, lint, test, build, or browser verification has been run for this branch. Some integration/type errors may remain.
- The demo principal selector is a development simulation, not authentication or production authorization. Server-side authorization is not implemented.
- Registration, verification, session, password recovery, and profile persistence are browser-local demo behavior. Email delivery, real reset tokens, secure sessions, account recovery, route guards, and production security are not implemented.
- Media is URL-based; upload/storage, moderation pipeline, image processing, video transcoding, and production CDN are not implemented.
- Feed interactions such as likes, comments, saves, and follows are not all persisted through repository ports or isolated per authenticated account. The current social feed is not a production social network.
- Question and analysis lifecycle rules have domain tests but are not yet integrated into a complete post-detail/answer UI.
- Topics, robust search, saved library, guide requests, and notification workflows remain incomplete.
- Team application and guide workflow UI use mounted in-memory demo state; they are not yet durable, fully audited application services.
- Reputation decision UI records evidence and reason but no numerical penalty/threshold policy has been invented or configured.
- Benefits remain unconfigured; coaching requests are local simulations; Store checkout is not enabled without verified prices and payment/fulfillment adapters.
- Theme/locale preferences, privacy controls, account closure, accessibility review, and comprehensive empty/loading/error/permission UI tests remain incomplete.
- Older discussion-specific components still exist and need reconciliation with the social-post model.

## Current next priority
Continue completing the story catalogue in vertical slices, not by adding disconnected screens. First reconcile and run the current branch locally; then finish Identity end-to-end tests and durable fake adapters, complete Community post detail/answer/comment persistence, and implement topic/search/saved-content journeys. Update `docs/delivery/test-coverage.md` only with evidence actually verified.
