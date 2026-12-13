# Remaining prototype work

Current branch: `main`. The product owner will validate locally. Do not run application builds, lint, typecheck, tests, or browser checks unless explicitly requested. Documentation is built locally with the commands in `docs/README.md`; no GitHub Actions workflow is used. Source changes remain unverified until the owner runs the relevant checks.

## Remaining product and delivery work

The prototype now has broad connected local-demo coverage across the 18 journey groups. Do not restart broad feature implementation merely because test evidence is incomplete. Prioritize review, targeted gaps, and verification:

1. **Product-owner review of the 18 journeys:** use `docs/delivery/current-prototype-baseline.md`, the story matrix, and the manual checklist. Record any product mismatch as a requirement/decision change before changing code.
2. **Mounted UI and E2E coverage:** add interaction tests for Community comments/Q&A/analysis, identity/onboarding, applicant/reviewer privacy, guide governance, coaching, Store quote/order, notification destinations/preferences, and cross-route persistence. Existing SSR tests do not invoke callbacks.
3. **Accessibility and responsive review:** manually review keyboard/screen-reader flows, focus management, reduced motion, forced colors, contrast, and small screens. Current presentation is Arabic/RTL only; English/LTR remains deferred.
4. **Resolve explicit product decisions:** topic-suggestion governance and moderation appeals. Keep Benefits/reputation values unconfigured.
5. **Targeted UX/maintainability:** split remaining dense Team, Guide, and Community presentation regions where it improves reviewability without changing accepted journeys.
6. **Backend/provider work remains out of scope for this prototype:** real authentication/email, shared persistence, server authorization, media hosting, notification delivery, coaching availability/booking, Store inventory/payment/fulfillment/shipping.

Do not claim any journey verified until the product owner has run the applicable local checks and browser walkthrough. Authored tests are not passing evidence.

## Architecture work completed in the latest pass

- Removed the aggregate workflow React context/provider. The composite `useDemoWorkflows()` helper remains exported for compatibility/composition, but all 17 feature UI TSX files now consume feature-scoped contexts; the team screen obtains moderation separately from team governance.
- The demo composition no longer creates a runtime aggregate workflow object. It constructs each feature context directly from its owning state and action services. The root remains a composition point for scenario/principal and provider wiring, but it is substantially smaller.
- Moved Community content visibility, member follows, authored posts, comments, Q&A/analysis workflows, likes, saves, and following interactions behind Community-owned application ports and browser adapters.
- Moved guide authoring drafts, cross-tab conflict notifications, and saved guide IDs behind a Knowledge-owned workspace repository.
- Moved Team roster and reputation persistence behind a Team-owned governance repository and extracted its React persistence hook.
- Moved discovery topic-follow preferences behind a Discovery-owned repository.
- Removed Community content visibility, authored-post, and member-follow responsibilities from the Identity profile repository. Identity now owns public profile and privacy concerns.
- Injected one shared `BrowserStorage` adapter into onboarding, guide requests/workflows/workspace, coaching requests, Store workflows, team workflows/governance, moderation workflows, community interactions/visibility/follows, profile/auth/session, notification preferences, and appearance adapters. Demo display-name resolution also uses the injected storage contract. The root layout's pre-hydration theme bootstrap remains intentional.
- Extracted Guide workspace state and Team governance persistence into feature hooks. Coaching data/actions and public-member-profile orchestration were already separated.

## Remaining architecture work

1. Finish splitting the large inline composer/feed/detail markup into smaller presentation components. Most Community loading, persistence, and action orchestration is now in focused hooks; keep domain transitions in domain/application modules.
2. Decompose the remaining large Guide and Team governance views into focused presentation components. Guide workspace state, authoring transitions, and guide-request lifecycle orchestration now live in dedicated hooks; the screen still owns substantial view markup. Team contribution-path loading, roster/reputation persistence, and roster/reputation actions are now extracted, but the governance view and applicant/reviewer journeys still need focused presentation components.
3. Continue simplifying the demo composition root's action-service wiring where it improves clarity. Feature state and context contracts are already split; do not reintroduce a universal context.
4. Continue reviewing the demo composition root and non-UI hooks for ownership clarity; source review now shows feature workflow persistence is routed through injected infrastructure adapters. Keep the generic `BrowserStorage` provider as a low-level adapter, not a feature-facing persistence API.
5. Complete focused presentation decomposition for the remaining Guide and Team views without changing their accepted journeys. No source change in this pass is build-verified.

## Product decisions and non-production boundaries

- Active repository: `lawaty/M4F`. Legacy reference only: `lawaty/moba-4fun-legacy`.
- Team membership is not blanket authorization. Every privileged operation must enforce a capability.
- No automated reputation penalties. Human decisions require evidence and a reason.
- Team, guide, moderation, coaching, Store, and notification data are browser-local demo state, not shared across accounts/devices.
- Search remains limited to loaded demo content. A real search index/member directory is future backend work.
- GitHub Actions workflows are not part of this repository's current delivery process. Keep documentation compilation local unless the product owner explicitly changes this decision.


## Latest screen decomposition

- Community feed state/persistence → `use-community-feed-state`.
- Post detail state/persistence → `use-social-post-detail-data`.
- Guide workspace state → `use-guide-workspace-state`.
- Team governance state/persistence → `use-team-governance-data`.
- Profile settings orchestration → `use-profile-settings`.
- Store catalogue/workflow orchestration → `use-store-workflow`.

The remaining UI debt is mostly presentation decomposition and further splitting of the internal demo composition coordinator. Community and post-detail pages still contain some event handlers; Guides and Team still contain substantial inline view markup. Do not mark these screens fully decomposed.


- The demo composition coordinator was further reduced: Team, Guide, and Moderation state are owned by separate composition hooks; scoped context contracts/providers/hooks live in `demo-workflow-contexts.ts`. The root still composes scenario/principal and application actions and can be simplified further.

- Completed the previously listed Identity profile/authentication and Notifications preferences persistence extraction: UI hooks now call feature repositories, and the workspace shell uses the AppearancePreferencesRepository. A latest scan of all 17 feature UI TSX files found no direct BrowserStorage key access, direct browser storage APIs, or aggregate workflow hook imports.


## Latest Community presentation/action split

Community composer/media upload, feed actions, post-card rendering, post-detail data loading, and post-detail actions have been separated into focused hooks/components. Remaining UI work is now primarily polishing and splitting the large inline composer/feed sections and post-detail sections into smaller presentation components, plus doing the same for Guide and Team governance views. Do not mark the pages fully decomposed yet.


## Guide workflow extraction — 2026-12-13

- Guide authoring transitions (create, save, submit, review, publish, retire) now live in `use-guide-authoring-actions`; the hook delegates state transitions to the Guide domain and uses the centralized capability policy.
- Guide request loading, duplicate prevention, submission, review, completion, cancellation, persistence, and notification side effects now live in `use-guide-request-workflow`.
- GuidesPage now composes these hooks and renders the workflow. Its large inline authoring, request, and library markup remains a presentation-decomposition task.
- No build, lint, typecheck, tests, CI, or browser verification was run.


- Team governance mutations now live in `use-team-governance-actions`, covering roster membership/capability changes, adding members, and human-reviewed reputation decisions/reversals. Contribution-path loading/retry is handled by `use-team-contribution-paths`.

- Extracted the published `GuideLibrary` and the Team `TeamRosterPanel` as presentation components. Both receive data and callbacks; workflow rules remain in feature hooks/domain policies.

- Reputation domain transitions now call the shared `requireCapability` policy, so an unverified or non-team principal cannot issue or reverse a decision merely by carrying a capability string. The domain test fixture was updated and negative cases were authored; tests were not run.
- The latest source-only scan covered 17 feature UI TSX files and found no direct browser-storage API/key access, aggregate workflow hook imports, or inline color literals. This is not a build or typecheck.


## 2026-12-13 — onboarding and persistence alignment

- Onboarding now loads/saves/completes through its Identity repository and the scoped Identity workflow context; its page no longer reads or writes browser-storage keys directly.
- The shared workspace shell no longer imports the removed aggregate workflow hook.
- Guide-request, coaching-request, Store, team, guide-governance, moderation, and display-name adapters use injected BrowserStorage. Existing isolated repository tests retain no-argument/default construction compatibility; Store test construction remains source-compatible.
- Topic detail respects moderated hidden-content state. Profile settings binding and Explore memo dependencies were corrected.
- This is an implementation/source-review update only. No builds, lint, typechecks, tests, CI, or browser checks were run, as requested.

- Completed the final stale aggregate-context migrations found during the route/hook source review: the shared shell and onboarding now use Identity context, and Coaching now receives its request repository through the scoped Coaching context. The discovered `useDemoWorkflows` consumers were removed from these paths.
- All demo read providers and workflow repositories now share the same `demoBrowserStorage` instance; display-name lookup uses that same injected adapter. The community composer was updated to the storage-first helper contract.


## 2026-12-13 — focused presentation decomposition

- Extracted the published-guide reader into `GuideReaderDialog`. It owns dialog semantics, Escape handling, keyboard focus trapping, and the reader presentation; the Guides page owns selected-guide state and restores focus to the invoking control after close.
- Extracted the team application reviewer queue into `TeamApplicationReviewQueue`. It owns reviewer-only queue presentation, internal-note editing, application history display, and review action controls; the Team page supplies capability-gated visibility and action callbacks.
- These are presentation-boundary changes only. They preserve existing domain/application workflows and browser-local demo semantics.
- No build, lint, typecheck, tests, CI, or browser verification was run. Product-owner local verification remains pending.


## 2026-12-13 — UI journey hardening and fake adapter controls

- Added injectable deterministic read-provider outcomes through `createDemoProviders`: seeded success (default), empty, partial, delayed, error, and access-denied. This reuses the existing `DataProvider` injection seam; no runtime backend or API integration was added.
- Added provider-outcome tests covering the shared empty/loading/error/denied/partial states and the intentionally unconfigured Benefits policy.
- Hardened onboarding restore: failed progress reads no longer silently start a blank wizard; the user gets a retry path. Local autosave failures are visible without discarding the in-memory form.
- Hardened Coaching and Store workflow restore: malformed or unavailable local history no longer becomes a false empty state or triggers an empty overwrite. Both journeys expose retry; new submissions are gated while restore is unavailable.
- Added repository tests for corrupt and unavailable Coaching/Store persistence.
- No backend work. No build, lint, typecheck, test, CI, or browser verification was run; all new tests remain unverified until the product owner runs them locally.


- Consolidated demo actor selection into the shared application header. Every route can now switch among visitor, unverified, member, applicant, capability-specific team actors, and administrator; removed the duplicate page-local persona selectors from Team, Guides, Coaching, and Store.
- Added a demo actor-matrix test that guards against accidental capability inheritance (especially team membership without capabilities).

- Added server-rendered UI tests for visitor/unverified/verified Community feed action gates and the shared 15-persona actor switcher; Vitest now includes `.test.tsx` files. These tests are not run.
- Corrected protected interaction entry points: feed like/comment/save/follow, post-detail comments/answers/analysis, topic follows, public-member follows, and the Expert Team application entry now guide visitors/unverified users into the appropriate authentication or verification journey.

- Completed missing guide-governance branches: reviewers can now reject a submitted guide as a final decision (distinct from requesting changes), and authors/reviewers can work with category, topics, and optional patch metadata preserved in immutable revision snapshots. Public guide readers display configured freshness/version metadata and flag explicitly outdated guides.

- Corrected the question lifecycle authorization branch: the question author or an explicitly authorized `content:moderate` actor may accept an answer and resolve the question; ordinary members remain denied. Reopen remains author-owned.

- Hardened the demo sign-in journey: unknown-account and wrong-password responses are indistinguishable, and five consecutive failed attempts trigger a persisted one-minute local demo lockout. This is a prototype behavior, not production rate limiting.
- Added route-preserving verification links and stored their safe return destination so verified users resume the original Community, discovery, guide, Team, Coaching, or Store journey after onboarding.

- Completed additional acceptance gaps in this pass: explicit guide rejection and metadata snapshots; provider session rescheduling; question moderation by explicit moderator capability; private-profile filtering in member search; protected-action auth gates and safe return destinations; neutral login errors and demo lockout.

- Tightened the actual browser onboarding adapter (not just the UI): progress persists across repository instances, structurally incomplete records normalize safely, and malformed/inaccessible storage now rejects so the retry screen appears instead of silently resetting to a blank wizard. Added repository-level tests.
- Added an optional strict storage-availability seam and used it in Onboarding, Store, and Coaching restore paths.

- Completed the remaining Community intent interaction gaps: the composer now uses distinct intent cards (General, Question, Discussion, Analysis Request, Analysis Share), separate optional/required title input, required topics for Questions and Analysis Requests, and independent intent filter chips alongside content-category filters. Domain validation enforces the same rules.

- Discovery now has the agreed All / Posts / Topics / Guides / Members tabs. Contextual filters are separate: post intent/topic; topic category; guide hero/role/patch. Official guide drafts/public metadata now include optional hero and role fields alongside category/topics/patch.

- Closed the published-guide delivery gap: authoring-published guides now flow into the public library/detail reader through the browser-local workspace adapter. Published edits create a separate revision draft; the old public revision remains live until the new revision is approved and published, then the stable public guide identity is retained. Retirement removes the lineage from the public library.

- Wired published authoring guides into Explore as well as the Guides library using a shared projection. Guide workspace corruption/unavailable storage now has a retry path and cannot silently overwrite drafts or saved-guide IDs with empty arrays; added repository tests.

- Hardened team governance persistence: applications/membership, roster/reputation, and moderation workflow restore failures now surface a retry screen and do not overwrite saved records with defaults. Save failures are visible. Private-profile storage now fails closed rather than assuming public visibility.
- Isolated reviewer response/reason state per guide request, team application, moderation report, and reputation decision so editing one record cannot leak text into another.

- Final persistence pass: moderation report/decision storage and team governance roster/reputation storage now fail visibly and retry without writing fallback empties. Guide request storage also fails visibly; reviewer responses are per request. Added repository tests for these paths. Moderation/application/reputation reviewer reasons are isolated per record.


## 2026-12-13 — Guide journey source-review fixes

- Corrected the Guides page React hook import for its published-guide memoized projection.
- Corrected the accepted guide-request completion note to read/write the response draft keyed by that request ID, matching the request workflow API and preventing cross-request/shared-state errors.
- Stabilized the Guide Reader close callback so its keyboard listener/focus initialization effect is not needlessly torn down and re-run on every parent render.
- These are source-review fixes only. No build, lint, typecheck, tests, CI, or browser verification was run; the product owner still needs to validate locally.


## 2026-12-13 — extended journey pass

- Added a focused Team moderation queue presentation component and SSR coverage for open/closed/empty report states.
- Added official Guide Reader SSR coverage for public article/provenance/freshness and save authorization gates.
- Hardened identity email correction by reusing registration's shared email validator; corrected the login throttle import in the login page. Domain coverage now includes whitespace/malformed email cases.
- Hardened local notification read updates: a failed save restores the previous unread state rather than leaving an unpersisted optimistic success.
- Hardened profile settings restore and writes: privacy, theme, accent, notification preferences, sign-out, and local account closure now surface storage failures and do not update displayed preferences before successful persistence.
- Saved Library now includes locally authored published guide revisions through the shared publication projection; local restore errors are explicit, and removing a post only updates the view after persistence succeeds.
- Explore All now shows loaded browseable results before a query is entered.
- Community caption edits no longer overwrite the independent post title; detail edits update the view only after repository persistence succeeds.
- No backend work. No builds, lint, typecheck, tests, CI, or browser checks were run.

### Remaining product decisions and implementation boundaries

1. Complete English copy and RTL/LTR parity before exposing a locale selector. This still requires a comprehensive route/component copy pass and manual direction/accessibility review.
2. Topic suggestions need an approved governance decision: which capability can approve/merge/archive suggestions, how duplicates are handled, and whether suggestions can be submitted by unverified users. The current capability model has no topic-governance capability; do not silently reuse moderation or team-management rights.
3. Moderation appeals need an approved policy: who may appeal, time window, reviewer independence, evidence, and finality. Do not invent an appeal workflow or treat reputation reversal as a moderation appeal.
4. UI/E2E coverage remains incomplete for most journeys. The new SSR tests do not prove mounted interaction, persistence, cross-route behavior, or accessibility.
5. Benefits/reputation thresholds, coaching availability, Store inventory/pricing/payment, production identity/email, media hosting, shared persistence, and server authorization remain policy/provider/backend dependencies. Keep explicit demo boundaries and no invented values.
6. Complete focused Guide/Team/Community presentation decomposition only where it improves maintainability; do not replace user-journey work with cosmetic refactoring.


- Profile settings now expose a retry screen when preference/profile restore fails and block settings writes until restore succeeds; local account data is not silently replaced by defaults.
- Saved published guides now deep-link directly into the Guide Reader via `/guides?guide=<id>`, including locally published workspace revisions.
- The manual verification checklist now references the single shared header actor switcher rather than removed page-local selectors.


## 2026-12-13 — focused UI coverage pass
- Added server-rendered tests for the published Guide Library and Team roster governance panel, covering public guide metadata/save gates and explicit member capability/reason-required governance states.
- English/LTR translation and direction parity are explicitly deferred by the product owner. The locale selector remains unavailable; do not treat this as active work in the current prototype pass.
- The remaining test gap is not closed by SSR coverage: mounted interactions, persistence, cross-route journeys, accessibility, and local verification remain outstanding.
