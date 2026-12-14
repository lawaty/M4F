# Story-to-Test Coverage

**Status:** Application implementation on `main`; verification remains outstanding. See [Application Implementation Baseline](application-implementation-baseline.md) for the reconciled implementation and route snapshot. Paths below identify tests that have been authored; none are marked passing until run in a local runtime.

`Partial` means the story has not met its complete Definition of Done and verification evidence; it does not necessarily mean its main application journey is absent. Most journeys now have meaningful local workflow coverage. Adapter composition is injectable and has a server-rendered smoke test, but browser-mounted interaction and end-to-end evidence is still incomplete.

| Story | Current domain/adapter test | UI/application coverage | Status |
|---|---|---|---|
| US-A01–A03 Public shell and shared states | `src/platform/data/mock-providers.test.ts`, `src/platform/mock/mock-principals.test.ts` | Seeded public data and provider outcome states | Partial |
| US-B01 Registration | `src/modules/identity/domain/account.test.ts` | Registration uses domain validation; no component test | Partial |
| US-B02 Verification | `src/modules/identity/domain/account.test.ts` | Randomized browser-local mock code with expiry and resend; no UI test or real email delivery | Partial |
| US-B03 Sign in/out | `src/modules/identity/domain/return-path.test.ts`, `src/modules/identity/domain/login-throttle.test.ts` (internal destination allowlist, encoded redirect rejection, malformed escape and auth-loop rejection authored; not run) | mock login, sign-out, and intended-route restoration through registration/onboarding; no secure session/route-guard tests | Partial |
| US-B04 Recovery | `src/modules/identity/domain/account.test.ts` | Neutral request response, expiring mock reset challenge, password update; no real email/token | Partial |
| US-B05–B06 Onboarding/resume | `src/modules/identity/domain/onboarding.test.ts`, `src/modules/identity/infrastructure/browser-onboarding-repository.test.ts`, `src/modules/identity/infrastructure/mock-onboarding-repository.test.ts` | Domain transitions used by wizard; restore failures now retain the screen and offer retry, local save failures are surfaced; no full journey test | Partial |
| US-B07 Profile | `src/modules/identity/domain/profile-privacy.test.ts` | Editing, public/private visibility, opt-in self-reported fields, browser-local account closure; failed settings restore now has a retry screen and blocks writes; no UI test | Partial |
| US-C01–C04 Feed and publishing | `src/modules/community/domain/social-post.test.ts`, `src/modules/community/domain/media-upload.test.ts` (supported raster formats and 2 MB boundary authored; not run) | Media-first feed, distinct intent cards and independent intent filters, separate title/body, required question title/topics and analysis-request topics, category/intent/multi-topic association, local publish with pending/error states, accessible media descriptions, local file-preparation progress/cancellation and fallback, detail route; no component tests | Partial |
| US-C05–C07 Reactions/comments/saves/follows | `src/modules/community/domain/comment.test.ts` (verified creation, author-only edit/delete authored; not run) | Local persisted interactions; comments are attributed and owners can edit/delete from detail; `src/modules/community/ui/community-post-card.test.tsx` covers visitor, unverified, and verified interaction gates; member-isolation and detail-page tests remain missing | Partial |
| US-D01–D03 Questions/answers | `src/modules/community/domain/question.test.ts` (author/moderator accept and resolve, ordinary-member denial, reopen lifecycle) | Post detail supports answers, accept/resolve/reopen; no UI/journey tests | Partial |
| US-D04–D05 Analysis | `src/modules/community/domain/analysis-request.test.ts` | Post detail supports contribution/conclude/reopen; no UI/journey tests | Partial |
| US-E01 Topics/follows | `src/modules/discovery/domain/topic.test.ts`, `src/modules/discovery/infrastructure/mock-topic-repository.test.ts` | Topic search/follow UI | Partial |
| US-E02 Search content and people | — | All/Posts/Topics/Guides/Members tabs; post intent/topic, topic category, guide hero/role/patch filters; private profiles are filtered before people results; topic detail/follow views are available, but no UI/journey tests or server-backed member index | Partial |
| US-E03 Saved library | — | Browser-local saved posts and official guides, including locally published guide revisions; saved guides deep-link into the reader; restore/removal failures are surfaced; no UI tests | Partial |
| US-F01 Official guides | — | Published guide fixtures include article bodies; library merges newly published workspace guides, creates revision drafts with stable public lineage, and opens a full reader with author/reviewer/review date, hero/role/topic/patch and revision metadata plus keyboard focus trapping/restoration. `guide-library.test.tsx` covers card metadata, reader entry, visitor save gate, and saved/unsaved member labels; `guide-reader-dialog.test.tsx` covers article/provenance/freshness and eligible save controls. | Partial |
| US-F02–F04 Guide governance | `src/modules/knowledge/domain/guide.test.ts` (draft save, permission, review, explicit rejection, metadata revision snapshots, publish cases authored; not run) | Capability-scoped multi-guide draft creation/save/submit/review/approve/reject/request-changes/publish/retire, category/topic/hero/role/patch metadata and immutable submitted revision snapshots; create-new-revision from published guides, stable public lineage, configured public patch/review metadata and outdated warnings, cross-tab conflict recovery, unsaved-draft navigation protection, author/reviewer/publisher queues and author notifications | Partial |
| US-F05 Guide requests | `src/modules/knowledge/domain/guide-request.test.ts`, `src/modules/knowledge/infrastructure/mock-guide-request-repository.test.ts` | Member request, reviewer queue, accept/decline/complete, local persistence | Partial |
| US-G01–G02 Team application | `src/modules/team/domain/application.test.ts` (submission, privacy, revision, withdrawal, reviewer notes, applicant-safe projection authored; not run) | Multi-applicant queue, applicant accounts, reviewer-only notes, decision history, applicant revision/withdrawal/onboarding; local persistence; no component test | Partial |
| US-G03–G06 Team governance/capabilities | `src/modules/team/domain/capabilities.test.ts`, `src/modules/team/domain/membership.test.ts`, `src/modules/team/application/resolve-principal-membership.test.ts`, `src/modules/team/application/project-team-applications.test.ts` (approved-member activation, capability governance, hydrated principal projection, and applicant/reviewer visibility authored; not run) | Applicant approval now leads to code-of-conduct acceptance and mock membership activation with no blanket capabilities; membership/reputation governance persists locally; multi-member roster, reason-required member addition, capability changes, and audit history are exposed; `team-roster-panel.test.tsx` covers explicit capability display, empty-reason disabled controls, reason-authorized active-member actions, and suspended-member actions; `team-reputation-panel.test.tsx` covers reason/evidence gating and reviewer-attributed reversal controls | Partial |
| US-H01 Reputation progress | — | Public profiles now expose an explicit not-configured state; no points/levels are fabricated until M4F approves policy | Partial |
| US-H02–H03 Reporting/moderation | `src/modules/community/domain/moderation.test.ts`, `src/modules/community/infrastructure/mock-moderation-repository.test.ts` (auth, multi-report, decision/audit cases authored; not run) | Verified-member report form; browser-persistent multi-report queue and human decisions; no component test/server adapter | Partial |
| US-H04 Reputation decisions | `src/modules/team/domain/reputation.test.ts` | Evidence/reason decisions and reasoned reviewer-attributed reversal history; no configured scoring policy | Partial |
| US-I01 Benefits | `src/modules/benefits/domain/entitlement.test.ts` | Benefits show unconfigured fixture states | Domain only |
| US-I02–I03 Coaching | `src/modules/coaching/domain/coaching-request.test.ts`, `src/modules/coaching/infrastructure/mock-coaching-request-repository.test.ts` (request/cancel/accept/decline/schedule/complete authored; not run) | Browser-persistent request list, provider accept/decline, explicit future appointment date/time validation with per-request schedule drafts and provider rescheduling, completion, member cancellation, provider rescheduling, request detail/history, notifications; corrupt/unavailable local history is no longer silently treated as empty and offers retry; no real booking provider or dedicated offering detail routes | Partial |
| US-I04–I05 Store/orders | `src/modules/store/domain/quote.test.ts`, `src/modules/store/domain/order.test.ts`, `src/modules/store/infrastructure/mock-store-repository.test.ts`, `src/modules/store/ui/store-order-list.test.tsx`, `src/modules/store/application/store-workflow-service.test.ts` (quote, order, payment retry, fulfillment, adapter cases authored; not run) | Browser-persistent quote → numeric recipient Player ID/Server ID with pre-quote owner correction, per-quote manager pricing drafts → accepted order → simulated payment with retry → manager fulfillment; order detail/timeline is available, corrupt/unavailable local order history is surfaced with retry instead of overwritten as empty, `store-order-list.test.tsx` covers owner order actions and restore-error versus empty history; `store-workflow-service.test.ts` covers quote request, manager quote issuance, acceptance/order creation, owner enforcement, and manager capability enforcement; real payment/fulfillment remain unavailable | Partial |
| US-J01 Notifications | `src/modules/notifications/domain/notification.test.ts`, `src/modules/notifications/domain/destination.test.ts`, `src/modules/notifications/infrastructure/mock-notification-repository.test.ts` (event creation/member isolation and safe contextual destination cases authored; not run) | Header popover with unread badge, All/Unread filters, mark-one/mark-all, event refresh, retry, direct post destinations for replies/answers, and feature fallbacks; in-app only, no push/email delivery or UI tests | Partial |
| US-J02 Preferences | `src/modules/notifications/domain/preferences.test.ts` | Dark/light/system theme and per-kind notification preferences; local notification adapter suppresses disabled kinds; English locale not implemented | Partial |
| US-J03 Privacy/account closure | `src/modules/identity/domain/profile-privacy.test.ts` | Public/private profile, opt-in game fields, explicit browser-local data closure; no backend deletion or UI test | Partial |

## Recording rules

- The existence of a test file is not proof that it passes. Record the actual command and result after running it.
- UI/component and end-to-end journey tests are still missing across the majority of stories.
- Add stable story IDs to test names, for example `[US-B06] restores the last incomplete step`.
- A story is complete only when domain/application, adapter, UI, and journey tests applicable to that story pass and the behavior is reachable through the application shell.
- Do not claim the whole story range is complete because one domain test or screen exists.


## Community comments
- `src/modules/community/domain/comment.test.ts` covers verified creation, author-only editing, non-empty body validation, and author-only deletion. UI uses structured comments and migrates previously stored string values as non-editable records.

## Team applications
- Application domain tests cover reviewer-only notes and applicant-safe projections; multi-applicant queue UI remains unverified.\n\n## Contextual notifications\n- `src/modules/notifications/domain/destination.test.ts` covers direct internal destinations, rejection of external/protocol-relative paths, and feature defaults for stored notifications. Reply, comment, analysis, and accepted-answer notifications include their originating post path. Tests are authored but not run.\n

## Mock adapter outcome coverage
- `src/platform/data/mock-providers.ts` exports `createMockProviders(outcomes)`; the default application mounts seeded success fixtures, while tests can inject per-provider `empty`, `partial`, `delayed`, `error`, and `denied` read outcomes. The shared `DataProvider` already accepts an injected `M4FDataProviders` instance.
- `src/platform/data/mock-providers.test.ts` documents the supported outcomes. These tests are authored, not run.
- Store and Coaching local workflow repositories now fail visibly on malformed/unavailable persisted data. Their screens offer retry and do not silently save an empty replacement after a failed restore.
- Onboarding restore failures now have an explicit retry screen; save failures remain visible while preserving the current form state.


## UI journey tests added in this pass
- `src/modules/community/ui/community-post-card.test.tsx` server-renders the feed card for visitor, unverified, and verified actors and asserts that protected actions route into sign-in/verification rather than silently doing nothing.
- `- Vitest now includes `.test.tsx` files. These UI tests are authored but not executed.


## Official guide metadata and governance
- Guide drafts support category, comma-separated topic tags, and optional patch version. Domain submission normalizes topic tags and freezes the metadata into each revision snapshot.
- Review decisions distinguish approval, request-changes, and final rejection. Rejected guides cannot be published; authors can create a new draft instead of reopening a final rejection.
- Public guide readers show patch/review metadata when configured and display a caution only when the adapter explicitly marks a guide outdated. No patch number or freshness date is invented.


## Question moderation authorization
- Question acceptance and resolution now accept a Principal and allow either the question author or a principal with the explicit `content:moderate` capability. Reopening remains author-only. The detail UI exposes moderation controls to the same authorized actors.
- `src/modules/community/domain/question.test.ts` covers moderator success and ordinary-member denial. Tests are authored, not run.


## Identity login and return-path coverage
- Login no longer distinguishes an unknown local account from an incorrect password. A browser-persisted mock throttle locks after five failed attempts for one minute; this is explicitly not production authentication or server-side rate limiting.
- Verification links preserve the safe destination through verification and onboarding. Existing return-path tests cover unsafe destinations; throttle tests cover threshold, expiry, and locked attempts. Tests are authored, not run.


## Additional journey acceptance fixes
- Guide governance: final rejection is separate from requesting changes; category, topic tags, and optional patch version are saved into immutable revisions. Public readers show only configured review/freshness metadata and explicitly flagged outdated warnings.
- Question lifecycle: moderator capability now authorizes answer acceptance and resolution in both domain and UI; ordinary members remain denied; reopening remains question-author-only.
- Coaching lifecycle: provider can reschedule an already scheduled session; a new future time is required.
- Identity gates: private profiles are excluded from people search; protected Community, topic/member follow, guide save/request, Team application, Coaching, and Store actions route to sign-in/verification while preserving the destination through onboarding.


## Browser persistence verification
- Onboarding uses the browser repository mounted by the mock composition root; progress now survives repository remount/reload, distinguishes missing records from corrupt or inaccessible storage, and safely normalizes structurally incomplete fields.
- Added `browser-onboarding-repository.test.ts` for cross-instance persistence, member isolation, structural normalization, malformed JSON, and unavailable storage.
- Store and Coaching repositories now call the strict storage availability seam before restoring saved history, so the default browser adapter no longer disguises a blocked localStorage read as a first-use empty state.


## Community intent and composer completeness
- The composer exposes separate content-category and intent controls. Question requires a distinct title and at least one topic; Analysis Request requires at least one topic; other intents keep title optional.
- The feed exposes intent filters independently from content-category filters. Discussion and Analysis Share remain comment-based; only Question and Analysis Request enter their dedicated lifecycles.
- Domain tests cover required title/topics, discussion lifecycle separation, title length, and category/intent independence. Tests are authored, not run.


## Discovery and guide metadata completion
- Explore has All/Posts/Topics/Guides/Members tabs. Posts filter by intent/topic, Topics by category, and Guides by hero/role/patch version; member search is limited to visible public profiles.
- Official guide draft and immutable revision metadata now include optional hero and role in addition to category, topics, and patch version. Public guide library/detail display configured values.
- No dedicated Explore component test yet; guide metadata domain snapshot test covers hero/role. Tests are authored, not run.


## Published guide delivery and revision lineage
- Published authoring drafts are projected into the public guide library/detail reader using the browser-local workspace repository. A new revision uses a separate draft ID and a stable public lineage ID; the old published version stays visible until replacement publication. Retiring the lineage removes it from the public library.
- `createGuideRevisionDraft` is covered by domain tests; publication projection is wired in GuidesPage but has no component integration test yet. Tests are authored, not run.


## Guide workspace persistence and discovery projection
- `BrowserGuideWorkspaceRepository` now rejects malformed/unavailable draft and saved-guide storage instead of normalizing it to empty arrays. `useGuideWorkspaceState` offers retry and does not persist an empty replacement after restore failure.
- `projectPublishedGuides` is shared by Guides and Explore; it projects published workspace revisions into public results, keeps the prior version until replacement publication, and handles retirement by lineage.
- Added repository and projection tests. Tests are authored, not run.


## Team governance and per-record workflow safety
- Added browser repository tests for team workflow, roster/reputation governance, and moderation persistence; restore failures now block default-state writes and surface retry in the Team workspace.
- Added per-application review queue SSR test. Reviewer reasons and internal notes are keyed by application; guide request responses, moderation reasons, and reputation reversal reasons are keyed per record.
- Member profile privacy repository tests verify private settings restore and fail closed on corrupt/unavailable storage.
- Tests are authored, not run.


## Final persistence pass
- Added tests for browser moderation workflow persistence and guide request persistence/error recovery. Team governance and team workflow repositories have corruption/unavailable-storage tests; Team workspace blocks actions when restore fails.
- Per-record reviewer text state is now isolated for guide requests, applications, moderation reports, and reputation decisions. Tests are authored, not run.


## 2026-12-13 — additional UI journey hardening

- Added `src/modules/team/ui/team-moderation-queue.test.tsx`: verifies separate report reason fields, completed-report read-only behavior, and the empty moderation queue ([US-H02, US-H03]).
- Added `src/modules/knowledge/ui/guide-reader-dialog.test.tsx`: verifies public article content, author/reviewer/version metadata, outdated caution, visitor save gate, and eligible-member save/remove action ([US-F01, US-E03]).
- Shared email validation is now used by both registration and email correction; `account.test.ts` adds malformed/whitespace address cases ([US-B01, US-B02]).
- Saved Library now consumes the shared published-guide projection, including guides authored in the local workspace; it surfaces restore failures and commits remove actions only after local persistence succeeds ([US-E03]).
- Notifications roll back optimistic read state if local persistence fails ([US-J01]).
- Profile settings no longer report failed privacy/theme/notification preference writes as successful state changes; failed account-setting restores are surfaced ([US-B07, US-J02, US-J03]).
- Explore's All tab now presents browseable loaded results before a search query is entered ([US-E02]).
- Community caption edits preserve the separate post title in both feed and detail flows ([US-C03]).
- These tests are authored only. No test/build/typecheck/lint/browser command has been run. All story groups remain Partial until applicable checks and journey verification pass.


## 2026-12-13 — focused Guide Library and Team roster UI coverage
- Added `src/modules/knowledge/ui/guide-library.test.tsx` for published guide cards, configured metadata/freshness, reader entry, visitor save gating, and saved-state controls ([US-F01, US-E03]).
- Added `src/modules/team/ui/team-roster-panel.test.tsx` for explicit capability display, reason-required mutation controls, and suspended-member actions ([US-G03, US-G04]). Added `src/modules/team/application/resolve-principal-membership.test.ts` for hydration gating, active/suspended/revoked membership, and capability projection ([US-G04, US-G06]); added `src/modules/team/application/project-team-applications.test.ts` for applicant/reviewer visibility and reviewer-note privacy ([US-G02, US-G03]). Both are authored but not executed.
- These are server-rendered component tests. They do not exercise click handlers, mounted state, repository persistence, authorization enforcement, or full route journeys. Tests are authored and unrun; all story groups remain Partial.

- Follow-up assertions also distinguish saved versus unsaved eligible-member guide controls and confirm that an active roster member's privileged controls become available only after a non-empty reason is supplied. These SSR tests still do not invoke the callbacks.


## Persistence contract hardening — 2026-12-14
- `LocalBrowserStorage` now propagates browser storage read, write, remove, and key-enumeration failures instead of returning a false empty result or swallowing an error.
- `BrowserGuideWorkflowRepository` validates the persisted guide shape/status and surfaces load/save failures; `browser-guide-workflow-repository.test.ts` covers first-use absence, malformed and structurally invalid records, cross-instance persistence, and write failures.
- `BrowserTeamWorkflowRepository` validates application and membership records before load/save; its tests cover invalid domain shapes and failed writes.
- `BrowserModerationWorkflowRepository` validates report/decision records before load/save; its tests cover invalid record fields and failed writes.
- These tests are authored only and have not been run. Browser localStorage still has no atomic compare-and-swap or cross-tab lock; this is a documented limitation, not a claimed concurrency guarantee.
- The Guides page now delegates the guide request form and request/review queue to `guide-request-workspace.tsx`, keeping the page focused on composition and authoring orchestration.


## Browser persistence audit — 2026-12-14
- Identity auth validates account, pending-account, throttle, verification, and password-reset state; Profile settings validates account/profile and privacy fields; Session storage failures are surfaced.
- Community interaction, content visibility, member follows, and Discovery topic follows distinguish absent keys from malformed records and unavailable storage. Legacy string comments remain readable as non-editable comment records.
- Notification preferences and Appearance preferences use defaults only for absent keys and reject malformed or unsupported saved values.
- Guide workspace validates draft records and saved-guide IDs; Team governance validates member, audit, and reputation records.
- Coaching validates each persisted request; Store validates each quote and order before restoring or accepting writes.
- Added tests: `browser-identity-settings-repositories.test.ts`, `browser-community-preferences-repositories.test.ts`, `browser-discovery-preferences-repository.test.ts`, `browser-notification-preferences-repository.test.ts`, `browser-appearance-preferences.test.ts`, plus expanded Guide workspace, Team governance, Coaching, and Store repository tests.
- UI decomposition: `team-application-panel.tsx`, `store-catalogue.tsx`, and the existing `guide-request-workspace.tsx` separate focused presentation from page orchestration.
- Fixed the Community composer avatar to use the Identity member-profile repository port instead of a removed mock-only helper.
- All tests listed here are authored only and have not been run. No typecheck, lint, build, or browser verification was performed.


## Expanded adapter validation and presentation coverage — 2026-12-14
- Community persisted feed items and question/analysis workflow snapshots now receive structural validation; legacy string comments remain supported.
- Profile settings reject malformed nested profile records before saving, and notification preference records reject non-boolean values.
- Coaching and Store repositories validate individual records as well as collection envelopes; Store returns deep copies of nested recipient values.
- Added `team-application-panel.test.tsx` and `store-catalogue.test.tsx` for the extracted presentation components.
- Added `platform/application/versioned-repository.ts` as the production conditional-write port: opaque revisions, expected-revision saves/deletes, and explicit conflict results. No browser-local mock adapter implements it because localStorage cannot provide atomic compare-and-swap.
- All new tests are authored only and remain unexecuted.

- Identity auth page code was split into `register-page.tsx`, `verify-page.tsx`, `login-page.tsx`, `forgot-password-page.tsx`, and `auth-shared.tsx`; existing route imports remain stable through `auth-pages.tsx`. This is a structural refactor without claimed behavioral verification.


## Injectable application composition
- `src/platform/mock/mock-application-harness.test.tsx` verifies that `MockApplicationHarness` composes injected `M4FDataProviders` and workflow repositories and exposes them through the feature data/workflow hooks.
- `createMockProviders(outcomes, storage)` supplies deterministic success/empty/partial/delayed/error/denied read behavior over injected storage. `createMockRepositories(storage)` supplies isolated mock workflow repositories over the same storage contract.
- `DataProvider` and `ApplicationWorkflowProvider` are adapter-neutral mount points. The app root mounts the mock composition through `MockApplicationHarness`, which can be replaced when production adapters exist.
- The current test is a server-rendered composition smoke test, not a DOM mount. Vitest is configured with `environment: node`; browser-mounted interactions and full route journeys remain outstanding. No test has been executed as part of this change.
