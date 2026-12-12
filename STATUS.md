# Project status

**Status:** Unified M4F application on `main`; the former feature branch was fast-forwarded into main and its draft PR is superseded. A further UX and journey-completion pass has been committed: larger global type and stronger contrast, shared motion/skeleton states, an in-app notifications popover, and additional guide/team/coaching/store transitions. The application is still an unverified browser-local prototype, not a production service; no local checks have been run.

## Repository boundaries
- Active implementation: lawaty/M4F.
- Renamed original Store/mobile funnel repository: lawaty/moba-4fun-legacy (legacy/reference only).
- Product overview, interaction specification, user-story catalogue, and test-coverage matrix are the requirements source.
- Legacy M4F code/architecture are not a foundation.

## Implemented foundations on main
- Arabic/RTL-first unified application with a larger global reading scale, improved muted-text contrast, persisted Light/Dark/System theme selection, shared transition/hover motion, reduced-motion support, route-level skeletons, reusable data skeletons, and recoverable route error/404 screens.
- Media-led Community feed with Funny/Memes, Gameplay, Highlights, Guides/Tips, and General categories.
- Feed composer separates content category from interaction intent and media kind; demo posts use a social-post domain factory and fake repository.
- Demo feed supports category filters, main/following/latest modes, local likes/comments/saves/follows, share links, post detail, media fallback, and empty/error handling.
- Social post detail supports comments, question answers/accept/resolve/reopen, and analysis contributions/conclude/reopen, with local browser persistence.
- Identity registration with local duplicate-email/display-name rejection, expiring randomized demo verification and password-reset codes, verification resend with a 30-second cooldown/email correction, and password update with local-session invalidation, onboarding resume, profile editing, public/private profile visibility, and local account-data closure; domain tests authored.
- Onboarding wizard uses domain transitions and mounted demo repository, with browser-local persistence for refresh/resume. Persisted profile fields are normalized defensively, completed progress restores to the review step, only optional game-profile/experience steps can be skipped, and selection controls expose their pressed state accessibly, and completion writes the public-profile projection with Player ID/rank hidden by default.
- Profile editing, demo sign-out, privacy controls for public visibility and self-reported game fields, and explicit browser-local account-data closure.
- Capability-based team authorization; team membership is separate from privileges.
- Root demo scenario provider includes visitor, unverified member, ordinary member, team member without special capability, guide author/reviewer/publisher, application reviewer, reputation reviewer, moderator, coach, store manager, and administrator.
- Team applications support submit, review, request-information, applicant revision, withdrawal, and applicant/reviewer visibility rules. Membership administration updates the governed expert persona permissions immediately and retains browser-persistent audit history; reputation review and reasoned reversals are also persisted.
- Official guide requests have member submission, reviewer queue, accept/decline/complete states, and guide revisions are preserved. Canonical topic discovery/following, saved-post library, public member profiles, and search remain demo-scoped.
- Coaching has member request/cancellation, provider accept/decline/schedule/complete, explicit appointment date/time capture, and notifications. Store has quote request/issue/accept/decline, simulated payment with explicit retry after failure, and manager fulfillment. Benefits intentionally remain unconfigured until policy values are agreed.
- Approved team applicants now have a conduct-acceptance onboarding step before demo membership activation; activation grants no blanket capabilities. Guide authors can save an incomplete draft before submitting a revision for review.
- Notifications are now a header popover with unread badge, All/Unread filters, mark-one/mark-all, event-driven refresh, retry, and destination navigation; `/notifications` redirects to the feed rather than rendering a separate page.
- Latest feed mode sorts relative publication timestamps rather than reusing the default order.
- Product interaction spec, full user-story/journey catalogue, TDD plan, and story-to-test matrix documented.
- Superseded text-only discussion/post UI and duplicate domain/repository files were removed; social-post is the canonical community model.

- The shared workspace visual system now has refined responsive navigation, consistent cards/forms/empty states, animated entrance and hover treatments, accessible focus styles, reduced-motion support, and a mobile horizontal destination rail. Guide cards open a full reading view backed by populated official-guide fixtures, including structured sections, author/reviewer attribution, and revision metadata; coaching offerings link directly into a prefilled request flow and requests have dedicated detail views.\n- Coaching now reads entitlement/eligibility information from the Benefits provider and explicitly distinguishes configured benefits from unconfigured/error states; demo requests are labeled as inquiries, not confirmed bookings, while policy is unconfigured.
- Store quote requests capture the MLBB recipient Player ID and Server ID, carry them into the accepted order, and expose them in quote/order detail views. Checkout shows the verified quoted unit price and calculated order total before acceptance; order history includes a dedicated detail panel and progress timeline. The calculation validates quantity/price and has a domain test authored; execution remains unverified.\n- Profile settings include per-kind notification preferences (replies, accepted answers, guide updates, team applications, Store updates, and system messages); the local notification adapter honors disabled kinds.\n- Team administration supports a local multi-member roster, independent membership status/capability changes, reason-required additions, and a consolidated audit history. Team roster changes remain demo-local and do not create real identity/team records.

## Important limitations
- No local typecheck, lint, test, build, or browser verification has been run on the current main head. Recent identity/onboarding changes are committed but remain unverified; some integration/type errors may remain, and authored tests are not passing evidence.
- Demo principal selector is a development simulation, not authentication or production authorization. Server-side authorization is not implemented.
- Registration, verification, password reset, sessions, and profile persistence are browser-local demo behavior. Verification/reset codes are fixed demo values, not email-delivered secrets. Secure sessions, server-side route guards, production authentication, and server authorization are not implemented.
- Community supports browser-local raster image uploads up to 2MB and remote image/video URLs. Server upload/storage, video file upload/transcoding, moderation pipeline, and production CDN are not implemented.
- Feed interactions are demo/local-browser behavior, not isolated by real authenticated server identities. UI and journey tests are still missing.
- Question, analysis, comment, and report flows are exposed on post detail and persist in the browser only. Their UI/authorization journey tests and server adapters are missing.
- Search covers the loaded demo feed, its authors, seeded topics, and published guide fixtures; it is not a full index/member directory. Saved library supports posts and published guides. Guide requests and event-triggered notifications now work in the local demo, but are not cross-device or server-delivered. Official guide reading is populated with sample article bodies; authoring workflow remains a single shared draft rather than a full multi-guide authoring workspace.
- Team application, guide, moderation, membership, and reputation state now persist in browser storage for demo continuity. This is not a durable shared backend, and component/E2E tests are still missing.
- Community reporting is reachable from post detail for verified members. Moderators can review multiple reports; report/decision state persists in the current browser only, not across users/devices.
- Reputation UI records evidence and reason but no numerical penalty/threshold policy has been invented or configured.
- Benefits remain unconfigured by design. Coaching and Store lifecycle states are simulated locally; Store quotes are manually entered by the demo store-manager persona, and payment is never real.
- English locale parity and language switching, full accessibility review, systematic UI/E2E tests, backend adapters, real email/payment/coaching integrations, multi-guide authoring, and cross-user durable persistence remain incomplete. Account closure only clears M4F-prefixed browser storage.

## Current next priority
The next gate is still to run typecheck, lint, tests, and build on the current `main` head, then fix all failures and add UI/E2E coverage. Major spec areas still need dedicated route/detail experiences, full settings/locale parity, multi-record governance, and complete retry/error/permission testing. Do not mark stories complete without passing evidence.
