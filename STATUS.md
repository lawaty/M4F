# Project status

## Current reconciled snapshot — 2026-12-13

The current implementation has broad, connected browser-local demo coverage across Identity, Community, Discovery, Guides, Team governance, Moderation, Coaching, Store, Notifications, and profile/preferences. Most of the 18 journey groups have a user-facing local workflow; this is not a claim that all acceptance criteria or production capabilities are complete. The canonical route/behavior/limitation snapshot is [Current Prototype Baseline](docs/delivery/current-prototype-baseline.md).

- The application is Arabic/RTL only in the current pass. English/LTR parity is deferred and the locale selector remains unavailable.
- Benefits/reputation values remain unconfigured. Topic-suggestion governance and moderation appeals remain unresolved.
- Demo workflows persist in browser-local repositories; no backend, shared database, secure auth, server authorization, real email, media hosting, booking, payment, inventory, or fulfillment exists.
- Test files are authored but have not been run. No local typecheck, lint, test, build, CI, or browser verification is recorded as passing.
- Treat the chronological notes below as implementation history. Where an older note conflicts with the current baseline or current source, the current baseline/source supersedes it.

**Status:** Unified M4F application on `main`; the former feature branch was fast-forwarded into main and its draft PR is superseded. A further UX and journey-completion pass has been committed: larger global type and stronger contrast, shared motion/skeleton states, an in-app notifications popover, and additional guide/team/coaching/store transitions. The application is still an unverified browser-local prototype, not a production service; no local checks have been run.

## Repository boundaries
- Active implementation: lawaty/M4F.
- Renamed original Store/mobile funnel repository: lawaty/moba-4fun-legacy (legacy/reference only).
- Product overview, interaction specification, user-story catalogue, and test-coverage matrix are the requirements source.
- Legacy M4F code/architecture are not a foundation.

## Implemented foundations on main
- Arabic/RTL-first unified application with a larger global reading scale, improved muted-text contrast, persisted Light/Dark/System theme selection, shared transition/hover motion, reduced-motion support, visible keyboard focus, forced-colors support, route-level skeletons, reusable data skeletons, and recoverable route error/404 screens.
- Media-led Community feed with Funny/Memes, Gameplay, Highlights, Guides/Tips, and General categories.
- Feed composer separates content category from interaction intent and media kind, and supports multiple canonical topic associations, displays all selected tags, and carries them through topic detail/search; demo posts use a social-post domain factory and fake repository.
- Demo feed supports category filters, main/following/latest modes, local likes/comments/saves/follows, share links, post detail, media fallback, and empty/error handling.
- Social post detail supports attributed comments with author-only edit/delete, question answers/accept/resolve/reopen, and analysis contributions/conclude/reopen, with local browser persistence. Authors can edit/delete their own locally created posts from feed and detail.
- Identity registration with local duplicate-email/display-name rejection, expiring randomized demo verification and password-reset codes, verification resend with a 30-second cooldown/email correction, and password update with local-session invalidation, onboarding resume, profile editing, public/private profile visibility, and local account-data closure; domain tests authored.
- Onboarding wizard uses domain transitions and mounted demo repository, with browser-local persistence for refresh/resume. Persisted profile fields are normalized defensively, completed progress restores to the review step, only optional game-profile/experience steps can be skipped, and selection controls expose their pressed state accessibly, and completion writes the public-profile projection with Player ID/rank hidden by default.
- Profile editing, demo sign-out, privacy controls for public visibility and self-reported game fields, explicit browser-local account-data closure, and safe internal return-path continuity through sign-in and onboarding, including encoded redirect rejection.
- Capability-based team authorization; team membership is separate from privileges.
- Root demo scenario provider includes visitor, unverified member, ordinary member, team member without special capability, guide author/reviewer/publisher, application reviewer, two applicant personas, reputation reviewer, moderator, coach, store manager, and administrator.
- Team applications support multi-applicant review queues, submit/review/request-information, applicant revision/withdrawal, per-application history, reviewer-only internal notes excluded from applicant projections, and applicant/reviewer visibility rules. Membership administration updates the governed expert persona permissions immediately and retains browser-persistent audit history; reputation review and reasoned reversals are also persisted.
- Official guide requests have member submission, reviewer queue, accept/decline/complete states, and guide revisions are preserved. Canonical topic discovery/following, saved-post library, public member profiles, and search remain demo-scoped. Explore now searches a seeded member directory as well as loaded post authors and opens canonical topic detail pages with follow and related-content views; this is sample data, not a server-backed directory.
- Coaching has member request/cancellation, provider accept/decline/schedule/complete, explicit appointment date/time capture with per-request scheduling drafts, and notifications. Store has quote request/issue/accept/decline, numeric recipient-ID validation, per-request manager price/currency drafts, simulated payment with explicit retry after failure, and manager fulfillment. Benefits intentionally remain unconfigured until policy values are agreed.
- Approved team applicants now have a conduct-acceptance onboarding step before demo membership activation; activation grants no blanket capabilities. Guide authors can create and manage multiple independent local drafts; reviewers cannot self-review, revisions are snapshotted, publishers can publish approved versions, guide changes notify authors, and cross-tab edits trigger a conflict-resolution choice instead of silent overwrite; unsaved drafts are protected by navigation confirmation and a before-unload warning. The published reader displays populated article bodies and attribution.
- Notifications are now a header popover with unread badge, All/Unread filters, mark-one/mark-all, event-driven refresh, retry, destination navigation, and keyboard focus management; `/notifications` redirects to the feed rather than rendering a separate page.
- Latest feed mode sorts relative publication timestamps rather than reusing the default order.
- Product interaction spec, full user-story/journey catalogue, TDD plan, and story-to-test matrix documented.
- Superseded text-only discussion/post UI and duplicate domain/repository files were removed; social-post is the canonical community model.

- The shared workspace visual system now has refined responsive navigation, consistent cards/forms/empty states, animated entrance and hover treatments, accessible focus styles, reduced-motion support, and a mobile horizontal destination rail. Guide cards open a full reading view backed by populated official-guide fixtures, including structured sections, author/reviewer attribution, and revision metadata; coaching offerings link directly into a prefilled request flow and requests have dedicated detail views.\n- Coaching now reads entitlement/eligibility information from the Benefits provider and explicitly distinguishes configured benefits from unconfigured/error states; demo requests are labeled as inquiries, not confirmed bookings, while policy is unconfigured.
- Store quote requests capture the MLBB recipient Player ID and Server ID, allow the owner to correct them before quote issuance, carry them into the accepted order, and expose them in quote/order detail views. Checkout shows the verified quoted unit price and calculated order total before acceptance; order history includes a dedicated detail panel and progress timeline. The calculation validates quantity/price and has a domain test authored; execution remains unverified.\n- Profile settings include per-kind notification preferences (replies, accepted answers, guide updates, team applications, Store updates, and system messages); the local notification adapter honors disabled kinds.\n- Team administration supports a local multi-member roster, independent membership status/capability changes, reason-required additions, and a consolidated audit history. Team roster changes remain demo-local and do not create real identity/team records.

- Team application review now has multiple seeded applicant records, reviewer-only queue visibility, per-application decisions/history, reviewer-only internal notes excluded from applicant projections, applicant personas for resubmission/withdrawal/onboarding, and notifications. Data remains local to this browser.
- Community post authors can edit or delete their own locally created posts from feed and detail views. Comment authors are attributed; they can edit/delete their own comments from post detail. Legacy string comments are migrated as non-editable legacy entries. Seeded posts remain read-only.

- Team application demo scenarios include two sample applicants; reviewer notes are not included in applicant-facing application projections. Store recipients can be corrected by the owner until a quote is issued. Coaching scheduling passes the selected appointment into the domain transition and rejects invalid/past times.

## Latest source-review fixes
- Community discussion now displays profile names for comments, answers, and analysis contributions; Explore and topic feeds resolve the current display name instead of exposing internal member IDs.\n- Comment/reply/analysis/accepted-answer notifications deep-link to the originating post. A centralized notification destination policy rejects external/protocol-relative targets; focused domain tests were authored but not run.\n- Added `docs/delivery/manual-verification-checklist.md` for the product owner's local browser walkthrough.\n- Fixed a malformed duplicate `async` keyword in the Community publish handler discovered during static source review. This was not followed by a build or typecheck.
- Saved profile display names now refresh the shared workspace identity and the author's visible local community posts; the composer uses the current display-name initial.
- The media description entered during composition is now preserved as the media alternative text on the created post.

## Important limitations
- No local typecheck, lint, test, build, or browser verification has been run on the current main head. Recent identity/onboarding changes are committed but remain unverified; some integration/type errors may remain, and authored tests are not passing evidence.
- Demo principal selector is a development simulation, not authentication or production authorization. Server-side authorization is not implemented.
- Registration, verification, password reset, sessions, and profile persistence are browser-local demo behavior. Verification/reset codes are browser-local demo values, not email-delivered secrets. Secure sessions, server-side route guards, production authentication, and server authorization are not implemented.
- Community supports browser-local raster image uploads up to 2MB and remote image/video URLs. Server upload/storage, video file upload/transcoding, moderation pipeline, and production CDN are not implemented.
- Feed interactions are demo/local-browser behavior, not isolated by real authenticated server identities. UI and journey tests are still missing.
- Question, analysis, comment, and report flows are exposed on post detail and persist in the browser only. Their UI/authorization journey tests and server adapters are missing.
- Search covers the loaded demo feed, its authors, seeded topics, and published guide fixtures; it is not a full index/member directory. Saved library supports posts and published guides. Guide requests and event-triggered notifications now work in the local demo, but are not cross-device or server-delivered. Official guide reading is populated with sample article bodies; the local authoring workspace supports multiple drafts, revision snapshots, review, publication, retirement, and author notifications.
- Team application, guide, moderation, membership, and reputation state now persist in browser storage for demo continuity. This is not a durable shared backend, and component/E2E tests are still missing.
- Community reporting is reachable from post detail for verified members. Moderators can review multiple reports; report/decision state persists in the current browser only, not across users/devices.
- Reputation UI records evidence and reason but no numerical penalty/threshold policy has been invented or configured.
- Benefits remain unconfigured by design. Coaching and Store lifecycle states are simulated locally; Store quotes are manually entered by the demo store-manager persona, and payment is never real.
- English locale parity and language switching, full accessibility review, systematic UI/E2E tests, backend adapters, real email/payment/coaching integrations, multi-applicant/community UI journey tests, and cross-user durable persistence remain incomplete. Account closure only clears M4F-prefixed browser storage.

## Current next priority
The product owner will run typecheck, lint, tests, build, and browser verification locally; no such checks have been run by this implementation pass. Current source priorities: real Arabic/English parity, comment ownership journeys, separate reviewer-only notes, coaching/provider and Store/manager workspace depth, accessibility, and UI/E2E coverage. Do not mark stories as verified without passing evidence.


## Latest theme and navigation work
- Workspace colors now consume semantic theme roles rather than per-component literals; root/global styles are aligned with the same Light/Dark palette tokens. Profile settings include persisted Lime, Ocean, Violet, and Rose accent presets.
- The shared shell now detects internal link navigation, shows an immediate accessible progress indicator, and adds a skeleton overlay if navigation takes longer than a short delay. The progress indicator has a minimum display duration for fast/prefetched routes. Route-level loading UI remains in place.
- This is source implementation only. No local checks, screenshots, or browser verification were run; please review all accent palettes in both themes and navigation on the local machine.

- Saved theme and accent preferences are now bootstrapped before the first paint, reducing the initial dark-to-light flash when System mode resolves to a light device preference.


## Architecture refactor — 2026-12-12

- Added `docs/architecture/coding-standards.md` and expanded the UI architecture document with explicit dependency direction, layer responsibilities, current implementation, and remaining debt.
- Added application repository ports and demo infrastructure adapters for member profiles and team workflow persistence. Demo session lookup is also behind an adapter.
- Centralized demo adapter construction and persona definitions in `platform/demo/demo-repositories.ts` and `demo-scenarios.ts`.
- Removed direct browser-storage reads/writes from the public member profile screen and the central demo workflow provider for the migrated profile, session, moderation visibility, and team workflow paths. The browser adapters own those storage keys and compatibility behavior.
- Public member profile orchestration is now in `use-public-member-profile.ts`; its screen focuses on rendering. Benefits loading/retry is in `use-benefits.ts`; its screen focuses on presentation.
- The UI-to-infrastructure import scan from the prior source review found no direct imports in feature UI files. This is not a full architecture compliance claim.
- **Still incomplete:** `demo-workflows.tsx` remains a large cross-feature state coordinator; several other screens still mix UI state, orchestration, and presentation; remaining storage access has not been exhaustively audited. Continue by extracting feature-scoped application services/providers and migrating remaining screens gradually.
- **Validation:** no build, lint, typecheck, tests, CI, or browser checks were run. The user will validate locally. Source changes are not verified as compiling or behaving correctly.


## Architecture refactor — continued

- Split workflow persistence contracts by owning feature: Team, Knowledge/Guides, and Community/Moderation now have separate application ports and browser adapters. The prior combined `m4f:team-workflows:v1` data is read for migration; each feature writes to its own new key so the old shared snapshot is not overwritten before all feature adapters can read it.
- Split hydration/persistence into three focused hooks: `use-team-workflow-persistence`, `use-guide-workflow-persistence`, and `use-moderation-workflow-persistence`. The central demo provider no longer contains the cross-feature persistence implementation.
- Coaching now separates data loading/request persistence (`use-coaching-data`) from request creation and transitions (`use-coaching-actions`). The page delegates these responsibilities to the hooks.
- Added a platform browser-storage contract and browser adapter, injected through `M4FDataProviders`. Migrated all 17 feature UI TSX files in the current tree away from direct `localStorage` / `sessionStorage` access. A source scan after migration found no such references in those UI files.
- The inline theme bootstrap in `app/layout.tsx` remains an intentional pre-hydration script so theme/accent can be applied before first paint. Browser event/DOM APIs used for focus management, navigation, and interaction are not storage access.
- **Still incomplete:** `demo-workflows.tsx` remains a cross-feature state/action coordinator and should be split into narrower contexts/application services. Several feature screens remain overly dense and need presentation-component extraction and formatting. Browser storage is now injected, but some UI workflows still own their data mapping and orchestration.
- **Validation:** no build, lint, typecheck, tests, CI, or browser checks were run. All changes remain unverified until local validation.


- Extracted team application/membership, guide governance, and moderation mutations from the aggregate provider into feature-owned application workflow services. The provider now composes these services rather than containing those action implementations.
- The provider no longer imports feature UI hooks. Workflow action orchestration lives in feature application modules; persistence hooks remain thin React adapters in the demo composition layer.
- Current architecture still has an aggregate compatibility context, so consumers can remain coupled to unrelated features until they migrate to narrower contexts.


## Feature-scoped workflow contexts

- Added separately memoized Team, Guide, and Moderation workflow contexts alongside the legacy aggregate context.
- Migrated TeamPage and GuidesPage to their respective scoped contexts; SocialPostDetail now consumes the moderation context.
- TeamPage still receives a small set of moderation operations because the current team console includes moderation/reputation review surfaces. This is an explicit cross-feature composition debt, not a claim that the screen is fully decomposed.
- The aggregate context remains for other consumers, notably the community feed and several screens that need multiple repositories. Further migrations should be done feature-by-feature.
- No build, lint, typecheck, test, CI, or browser validation was run.


- Added a separately memoized Community workflow context and migrated CommunityPage. Community feed consumers now request only the social-post, topic, principal, and notification dependencies they use.
- Completed the Community context provider wiring after source review; the aggregate compatibility context remains in place for screens not yet migrated.


- Added a Discovery context and migrated Explore, Saved, and Topic detail screens. Discovery screens now consume only principal and topic-repository dependencies.
- A source-only scan of all 17 feature UI TSX files shows the aggregate hook remains in Coaching, Identity/Profile, Notifications, and Store screens; the migrated Community, Discovery, Guides, and Team screens use scoped contexts. This is a source scan, not a typecheck.


- Added scoped Coaching, Identity, Notifications, and Store contexts and migrated their remaining feature screens. A source-only scan of all 17 feature UI TSX files found no remaining `useDemoWorkflows` imports. The aggregate context remains temporarily available in the composition root but has no feature-screen consumers.


## Architecture refactor — latest continuation

- Removed the feature-facing aggregate workflow React context and `useDemoWorkflows` hook. A source scan of all 17 feature UI TSX files found no remaining aggregate-hook consumers and no direct `localStorage` / `sessionStorage` references.
- TeamPage now consumes Team and Moderation contexts independently. Moderation actions are no longer part of the Team context contract.
- Added Community-owned repositories for content visibility, member follows, and browser-persisted community interactions (authored posts, comments, question/analysis workflows, likes, saves, and following). Community feed, post detail, Explore, Saved, Topic detail, and public-member-profile orchestration now consume those repositories.
- Removed authored-post, content-visibility, and member-follow responsibilities from the Identity profile repository. Identity profile data and privacy remain in Identity; social relationships and content state now belong to Community.
- Added a Knowledge guide-workspace repository for multiple authoring drafts, cross-tab change notifications, and saved guide IDs. GuidesPage delegates workspace persistence/state to a feature hook.
- Added Team governance repository for roster/audit and reputation-decision persistence. TeamPage delegates hydration and persistence to a feature hook.
- Added Discovery preferences repository for followed topics.
- Injected the shared BrowserStorage adapter into member-profile, demo-session, and notification infrastructure adapters. The root layout pre-hydration theme bootstrap remains the only intentional direct browser-storage exception.
- Extracted feature hooks for Team governance and Guide workspace state. The large page components are not yet fully decomposed into presentation components; this remains outstanding.
- The central demo provider no longer exposes an aggregate context or constructs a runtime aggregate workflow object. It builds each feature context directly. The remaining composition root is focused on scenario/principal resolution, repository wiring, and action-service composition.
- **Validation:** no build, lint, typecheck, tests, CI, or browser checks were run. Changes are committed but remain unverified. The product owner will validate locally.


- Continued screen orchestration separation: Community feed loading/member-interaction hydration and persistence now live in `use-community-feed-state`; post-detail loading, Q&A/analysis/comment hydration and persistence live in `use-social-post-detail-data`.
- Guide workspace state, external-draft conflict subscription, and saved-guide preferences now live in `use-guide-workspace-state`; Team roster/reputation hydration and persistence live in `use-team-governance-data`.
- Profile settings orchestration (profile/preferences/privacy loading and updates, sign-out, local account-data closure) now lives in `use-profile-settings`.
- Store catalogue loading, quote/order state, and quote/payment/fulfillment transitions now live in `use-store-workflow`. StorePage is now primarily a screen composition/presentation layer.
- A fresh source scan still found no aggregate workflow hook imports or direct browser storage API calls in the 17 feature UI TSX files. This is a source scan only, not a build/typecheck.


- Further reduced the demo composition root: Team application/membership state, Guide governance state, and Moderation state/hydration now live in separate demo hooks. Feature context types, providers, and consumer hooks were moved into `demo-workflow-contexts.ts`; `demo-workflows.tsx` now focuses on assembling repositories, scenario/principal, application services, and providers.

- Identity authentication and account settings persistence now have feature-owned browser repositories: registration/verification/password-reset/session/return-path state, profile/privacy, and account closure. Notification preferences and appearance settings have separate repositories; the workspace shell consumes appearance preferences rather than storage keys.
- The 17 feature UI TSX files now have no direct browser storage API calls, no injected BrowserStorage key reads/writes, and no aggregate workflow hook imports in the latest source scan. This does not establish that every non-UI hook has been scanned or that the app compiles.


- Community composition was decomposed further: feed composer and media upload are in `use-community-composer`; feed edit/delete/comment/like/save/follow/share actions are in `use-community-feed-actions`; post-card rendering is in `community-post-card`; post-detail Q&A/analysis/comment/report actions are in `use-social-post-detail-actions`. Page components now coordinate feature hooks and presentation components rather than containing those workflows.


## 2026-12-13 — continued UI orchestration refactor

- Guide authoring actions are delegated to `use-guide-authoring-actions`; domain transitions and capability policy remain in the domain layer.
- Guide request lifecycle orchestration is delegated to `use-guide-request-workflow`, including repository persistence and notifications.
- Team roster/capability changes and human-reviewed reputation decisions are delegated to `use-team-governance-actions`.
- Team contribution-path loading and retry are delegated to `use-team-contribution-paths`.
- Removed stale/unused screen wiring and a duplicated statement terminator found during source review.
- A source-only scan of the 17 feature UI TSX files found no aggregate workflow hook imports, direct local/session storage API calls, or direct BrowserStorage key operations.
- No build, lint, typecheck, tests, CI, or browser checks were run. All new code remains unverified until the product owner validates locally.

- Extracted `TeamRosterPanel` and `GuideLibrary` as explicit-prop presentation components; team governance and guide-library actions are delegated through callbacks.

- After adding the GuideLibrary and TeamRosterPanel presentation components, the feature UI source scan covered 17 TSX files: no aggregate workflow hook imports, direct browser storage API calls, direct BrowserStorage key operations, or inline color literals were found. The shared application stylesheet also contains no literal color declarations; palette literals remain centralized in global theme tokens.

## 2026-12-13 — journey and fake-adapter wiring continuation

- Fixed the onboarding route to use the feature-scoped Identity workflow context and injected auth/profile repositories; removed its direct browser-storage key access and its stale aggregate-workflow import.
- Added a browser-persistent onboarding adapter so onboarding progress is restored by member identity through the repository port, while preserving compatibility with the earlier local demo progress key.
- Onboarding completion now persists the completed profile through the onboarding, auth, and public-profile repository contracts, preserves safe internal return-to navigation, and shows a recoverable save error instead of leaving the user on an indefinite loading state.
- Fixed the shared workspace shell to consume the feature-scoped Identity context rather than the removed aggregate workflow hook.
- Corrected a duplicate profile-settings binding and discovery memo dependencies; topic detail now excludes content hidden by moderation.
- Migrated guide-request, coaching-request, Store, team-workflow, guide-workflow, and moderation-workflow demo adapters to the shared injected BrowserStorage abstraction. Their standalone adapter defaults remain available for isolated use; the Store repository constructor remains compatible with its existing test fixtures.
- Moved demo display-name lookup behind injected BrowserStorage and updated the shell, feed, post card/detail, Explore, and topic screens to use it.
- Source inspection found no remaining direct local/session storage access in the migrated feature UI and workflow adapter paths. This is a source review only, not a build, typecheck, lint, test, CI, or browser validation.
- No backend was introduced. All workflows remain deterministic/local demo behavior and are not production authentication, authorization, delivery, payment, booking, or fulfillment.

- Completed the final stale aggregate-context migrations found during the route/hook source review: the shared shell and onboarding now use Identity context, and Coaching now receives its request repository through the scoped Coaching context. The discovered `useDemoWorkflows` consumers were removed from these paths.
- All demo read providers and workflow repositories now share the same `demoBrowserStorage` instance; display-name lookup uses that same injected adapter. The community composer was updated to the storage-first helper contract.


## 2026-12-13 — presentation decomposition update
- Published guide reading is now a dedicated accessible dialog component with Escape dismissal, focus trapping, and focus restoration to the launch control.
- Team application review queue is now a dedicated presentation component; reviewer actions and reviewer-only note persistence remain owned by the Team workflow composition.
- No local checks were run. This remains an unverified browser-local prototype; backend integration and production security are not implied.


## 2026-12-13 — one-batch UI journey implementation
- Added configurable fake read-provider outcomes (empty, partial, delayed, error, denied) while retaining seeded success fixtures as the default. These adapters are injectable through the existing application DataProvider composition seam.
- Added adapter tests for populated, empty, partial, delayed, failed, denied, and Benefits-not-configured states.
- Onboarding now distinguishes restore failure from a new empty wizard and offers retry; autosave failures are visible while the current form remains in memory.
- Coaching and Store now distinguish failed local-history restoration from a genuine first-use empty state, expose retry, and prevent new submissions from overwriting inaccessible history.
- Added persistence tests for malformed and unavailable local storage in Coaching and Store.
- This remains browser-local fake-adapter work only. No backend was introduced. Tests/build/lint/typecheck/browser checks were not run; source changes are unverified.

- Added a shared header actor switcher so all 15 demo personas can be selected from any route, including Community, Identity, discovery, and saved-content journeys. Removed duplicate persona selectors from individual feature pages.
- Added a scenario-matrix test asserting that ordinary team membership grants no privileged capability and each specialist persona remains scoped to its explicit capability.

- Corrected protected action entry points across Community, discovery, public member profiles, and Team applications. Visitors are sent to registration/login with a safe return destination; unverified actors are sent to verification. Feed and post-detail comment, answer, analysis, like, save, and follow actions no longer silently appear disabled.
- Added server-rendered UI coverage for Community feed actor gates and the shared actor switcher; Vitest configuration now includes TSX test files. These tests are authored but unrun.
- Topic and public-member follow persistence failures now produce visible errors instead of silently changing UI state.

- Completed guide-governance gaps: explicit final rejection is now a separate reviewed status from requesting changes; authoring supports category, canonical topic tags, and optional patch version; submitted revisions preserve this metadata; reviewer previews and public readers expose configured metadata and outdated-guide caution.
- Added domain coverage for rejection/publish guard and metadata snapshot normalization. Tests remain unrun.

- Corrected question governance: moderators with the explicit content-moderation capability can accept answers and resolve questions, while ordinary members remain denied and reopening remains owned by the question author. Added positive/negative domain coverage.

- Identity journey now uses a neutral credential error for unknown accounts and incorrect passwords, with a persisted five-failure / one-minute demo lockout. This is only a browser-local prototype throttle, not a security boundary.
- Verification links now carry safe return destinations and VerifyPage persists them, allowing onboarding completion to resume the original protected journey.

- Official guides now support explicit final rejection, category/topic/patch metadata in authoring and immutable revision snapshots, plus optional public freshness metadata and outdated warnings.
- Coaching now supports provider rescheduling of an already scheduled session, with future-date validation preserved.
- Member search excludes private profiles; saved library requires a verified member; Community, discovery, guide, Team, Coaching, and Store protected actions link into login/verification with safe return destinations.
- Question authors and explicitly authorized moderators can accept answers and resolve questions; ordinary members remain denied.

- Verified the mounted browser onboarding adapter now survives repository remount/reload and surfaces malformed or inaccessible storage; structurally incomplete fields still recover safely. Store and Coaching restore paths also check actual browser storage availability before accepting an empty result.

- Community composer now separates title from body, requires a title for Questions, requires at least one topic for Questions and Analysis Requests, and supports the five distinct intent cards. Added separate intent filter chips alongside Funny/Memes, Gameplay, Highlights, Guides/Tips, and General content filters. Discussion remains comment-based and does not enter question/analysis status workflows.

- Discovery search now exposes All, Posts, Topics, Guides, and Members tabs with contextual filters: post intent/topic, topic category, and guide hero/role/patch. Member search excludes private profiles.
- Official guide authoring and revision snapshots now include optional hero and role metadata; library/reader surfaces those values when configured.

- Closed the guide publishing adapter gap: newly published authoring-workspace guides now appear in the public library and reader. Authors can create a separate draft from a published guide; the old version remains public until the replacement is approved/published. Revision lineage keeps the public guide ID stable for saved-guide references; retiring the current lineage removes it from the public library.
- Guide review decisions now record review timestamps, which are exposed by the public reader when available.

- Published authoring guides now appear in both the Guides library and Explore search through a shared projection helper with stable revision lineage.
- Guide workspace and saved-guide persistence now distinguish missing records from malformed/unavailable storage. The workspace hook blocks destructive empty saves and exposes retry; added repository tests.

- Team applications, membership governance, reputation decisions, and moderation queues now surface corrupt/unavailable browser storage and block destructive default-state writes; Team workspace offers retry and visible save-error states.
- Member-profile privacy lookup now fails closed on corrupt or unavailable storage, preventing member search from assuming a private profile is public.
- Reviewer input state is isolated per record across team applications, guide requests, moderation reports, and reputation reversals.

- Final pass also hardened moderation report/decision persistence and guide-request persistence against corrupt or blocked browser storage. Team governance and moderation restore errors now route through the Team workspace retry screen; save errors remain visible.
- Guide-request responses and team moderation/reputation review reasons are isolated per individual record.


## Extended journey pass — 2026-12-13

- Fixed identity email-validation consistency and restored the missing login-throttle imports in the login page.
- Added focused SSR coverage for the Team moderation queue and official Guide Reader.
- Corrected notification optimistic-read rollback on persistence failure.
- Hardened Profile settings persistence/restore so failed local writes do not present unpersisted preference state as saved.
- Reworked Saved Library to include locally published guide revisions, surface saved-workspace restore errors, and handle removal failures without falsely changing the displayed list.
- Made Explore All useful before a query is entered.
- Fixed post caption edits so titles remain independent in feed and detail.
- All source and tests remain unverified. No local test/build/typecheck/lint/browser command has been run. Backend remains excluded.
- Remaining policy blockers: topic-suggestion governance and moderation appeals need explicit product decisions; English/LTR parity is incomplete and the locale selector remains intentionally unavailable. The remaining UI/E2E journey suite is not complete.


- Latest pass also adds profile restore failure/retry protection and direct Saved → Guide Reader navigation for published guide revisions. The manual walkthrough now matches the shared header actor switcher. These source changes remain unverified.


## 2026-12-13 — Guide Library and Team roster UI coverage
- Added SSR component coverage for the published Guide Library: card metadata, outdated marker, reader entry, visitor save gate, and member save affordance.
- Added SSR component coverage for Team roster governance: explicit per-member capabilities, required reason controls, and suspended membership action availability.
- English/LTR translation and direction parity are deferred by product-owner direction; no locale selector is exposed. Do not count this as an implementation regression or active task in this pass.
- Tests are authored only. No test/build/typecheck/lint/CI/browser command was run. Backend remains excluded.

- Expanded the Guide Library SSR cases to distinguish visitor gating from an eligible member's saved/unsaved labels. Expanded Team roster SSR cases to cover reason-supplied active-member controls in addition to empty-reason and suspended states. No runtime verification was performed.
