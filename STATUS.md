# Project status

**Status:** Unified M4F application on `main`; the former feature branch was fast-forwarded into main and its draft PR is superseded. Broad user-story implementation is in progress. Several domain rules and demo UI workflows have been added, but the product backlog is not complete and no local checks have been run.

## Repository boundaries
- Active implementation: lawaty/M4F.
- Renamed original Store/mobile funnel repository: lawaty/moba-4fun-legacy (legacy/reference only).
- Product overview, interaction specification, user-story catalogue, and test-coverage matrix are the requirements source.
- Legacy M4F code/architecture are not a foundation.

## Implemented foundations on main
- Arabic/RTL-first unified application with larger typography and persisted Light/Dark/System theme selection.
- Media-led Community feed with Funny/Memes, Gameplay, Highlights, Guides/Tips, and General categories.
- Feed composer separates content category from interaction intent and media kind; demo posts use a social-post domain factory and fake repository.
- Demo feed supports category filters, main/following/latest modes, local likes/comments/saves/follows, share links, post detail, media fallback, and empty/error handling.
- Social post detail supports comments, question answers/accept/resolve/reopen, and analysis contributions/conclude/reopen, with local browser persistence.
- Identity domain rules for registration validation, activation, password-reset response, onboarding progress, and safe restoration; domain and adapter tests authored.
- Onboarding wizard uses tested domain transitions and mounted demo repository, with browser-local persistence for refresh/resume.
- Profile editing and demo sign-out; password recovery entry with neutral response. No real reset email/token.
- Capability-based team authorization; team membership is separate from privileges.
- Root demo scenario provider includes visitor, unverified member, ordinary member, team member without special capability, guide author/reviewer/publisher, application reviewer, reputation reviewer, moderator, and administrator.
- Team application submit/review UI, capability-scoped guide draft/review/publish UI, membership administration, moderation, and evidence-based reputation review use domain policies.
- Canonical topic discovery/following, saved-post library, notifications read/unread, search across feed posts/topics/authors, and public member profiles now have initial demo UI and adapters/domain tests.
- Benefits entitlement, coaching request, Store order, and guide/question/analysis/moderation/team domain policies have tests authored.
- Product interaction spec, full user-story/journey catalogue, TDD plan, and story-to-test matrix documented.
- Superseded text-only discussion/post UI and duplicate domain/repository files were removed; social-post is the canonical community model.

## Important limitations
- No local typecheck, lint, test, build, or browser verification has been run for main. Some integration/type errors may remain.
- Demo principal selector is a development simulation, not authentication or production authorization. Server-side authorization is not implemented.
- Registration, verification, session, password recovery, and profile persistence are browser-local demo behavior. Email delivery, real reset tokens, secure sessions, account recovery, route guards, and production security are not implemented.
- Community supports browser-local raster image uploads up to 2MB and remote image/video URLs. Server upload/storage, video file upload/transcoding, moderation pipeline, and production CDN are not implemented.
- Feed interactions are demo/local-browser behavior, not isolated by real authenticated server identities. UI and journey tests are still missing.
- Question and analysis workflows are now exposed on the post detail UI, but their UI/authorization journey tests and durable adapters are missing.
- Search currently covers only the loaded demo feed, its authors, and seeded topics; it is not a full index or member directory. Saved guides, guide requests, notification event generation/delivery, and robust permission/error journeys remain incomplete.
- Team application evidence is now hidden from unrelated members by a domain visibility policy and Team UI guard; reviewer/applicant component tests are still missing. Team application, guide, moderation, and membership workflows use in-memory demo state; durable repositories and comprehensive audit persistence are not implemented.
- Community post reporting is reachable from post detail for verified members, with domain checks for authentication, verification, and self-report prevention. Moderators can review multiple reports in a demo queue; decision records are kept in memory. Moderation now uses a multi-report in-memory fake repository with decision records; it is not durable across reloads or shared across moderators.
- Reputation UI records evidence and reason but no numerical penalty/threshold policy has been invented or configured.
- Benefits remain unconfigured; coaching requests are local simulations; Store checkout is disabled without verified prices and payment/fulfillment adapters.
- English locale parity, full privacy controls, account closure, accessibility review, and comprehensive empty/loading/error/permission UI tests remain incomplete.

## Current next priority
Run local checks from `main` and fix integration failures. Then continue missing journeys and add UI/E2E tests according to `NEXT.md` and `docs/delivery/test-coverage.md`. Do not mark stories complete without passing evidence.
