# Project status

**Status:** Unified Next.js application with a demo Identity/onboarding flow and a media-led Community feed. Product stories and journeys are now catalogued; implementation is incomplete and not yet TDD-complete. Local verification remains pending.

## Repository boundaries
- Active implementation: lawaty/M4F.
- Renamed original Store/mobile funnel repository: lawaty/moba-4fun-legacy (legacy/reference only).
- The current product docs and story catalogue are the requirements source.
- Legacy M4F code/architecture are not a foundation.

## Established
- Fresh Next.js/TypeScript foundation with Arabic/RTL-first application shell.
- Root Community feed has demo image-led content and category filters for Funny/Memes, Gameplay, Highlights, Guides/Tips, and General.
- Community contract separates content category from interaction intent; media format is separately represented.
- Browser-local demo registration, contact-verification simulation, sign-in, and five-step resumable onboarding UI exist.
- Product overview, domain model, interaction specification, user-story/journey catalogue, TDD delivery plan, and test-coverage matrix are documented.
- Stories cover visitors, unverified/new/established members, content authors, capability-scoped team members, guide authors/reviewers/publishers, application/reputation reviewers, moderators, and administrators.
- M4F Expert Team Member is an approved organizational status; membership does not automatically grant every privileged capability.
- Official Guides are governed resources, separate from community posts.

## Known limitations
- No local typecheck, lint, test, build, or browser verification has been run for the current repository state.
- Existing onboarding is a browser-local page implementation, not yet extracted into tested domain/application use cases.
- Existing community feed is a demo read model with session-only composer/reaction state. It is not a complete social product.
- Media is URL-based; managed upload, media processing, moderation, and storage are not implemented.
- Root feature providers are read-oriented fixtures; mutation ports and production adapters are incomplete.
- Password recovery, secure sessions, server-side identity, route protection, and production security are not implemented.
- Topic following, saved content, full search, answer/comment distinction, and question/analysis lifecycle are incomplete.
- Official guide author/review/publish operations and team application/review/capability management are incomplete.
- Benefits, coaching, commerce, notifications, preferences, moderation, and audit workflows are not fully implemented.
- Existing older discussion-specific files need review against the new story/domain contracts.

## Current next priority
Follow `docs/delivery/tdd-delivery-plan.md`. First complete Identity US-B01–US-B07 as a tested vertical slice with deterministic fake adapters. Then implement Community US-C01–US-C07 and US-D01–US-D05. Use `docs/delivery/test-coverage.md` to track proof, not visual progress.
