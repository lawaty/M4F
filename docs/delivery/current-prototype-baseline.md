# Current Prototype Baseline

**Reconciled:** 2026-12-13  
**Repository:** `lawaty/M4F`, branch `main`  
**Scope:** Frontend prototype only. Backend work remains excluded.  
**Evidence standard:** Source inspection and committed tests are not runtime verification.

This document records what the current implementation actually provides. The accepted user stories remain the product contract; this baseline explains how those journeys are currently represented in the prototype.

## Overall state

The prototype has broad, connected local-demo coverage across identity, Community, Discovery, Guides, Team governance, moderation, Coaching, Store, notifications, and preferences. The majority of the agreed journey groups have a user-facing path or local workflow. It is more than a static wireframe.

It is **not accurate to call all 18 journeys complete or verified**:
- Most workflows use browser-local fake repositories and demo personas.
- Many domain and repository tests have been authored but have not been run.
- UI coverage is selective; several tests are server-rendered and do not invoke mounted callbacks.
- Full browser journeys, accessibility review, responsive review, typecheck, lint, build, and CI have not been recorded as passing.
- Benefits values/policy remain intentionally unconfigured.
- Topic-suggestion governance and moderation appeals remain unresolved.
- English/LTR parity is deferred; no locale selector is exposed.

Review every story using three separate questions:
1. **Product coverage:** does the prototype expose the agreed main path and relevant branches?
2. **Implementation evidence:** are domain rules, application workflows, persistence adapters, and UI states present?
3. **Verification:** have automated tests and the mounted browser journey actually passed?

A story can have substantial product coverage while remaining unverified or incomplete against its Definition of Done.

## Current application routes

These are the real Next.js route files in `src/app`, not aspirational destinations from the earlier screen specification.

| Route | Actual behavior | Owning module |
|---|---|---|
| `/` | Community feed; main application landing | Community |
| `/community` | Redirects to `/` | Route alias |
| `/explore` | Search and discovery tabs: All, Posts, Topics, Guides, Members | Discovery |
| `/saved` | Saved posts and published guides | Discovery |
| `/topics/:slug` | Canonical topic detail, follow and related content | Discovery |
| `/posts/:postId` | Post detail, comments, question/analysis responses, reporting | Community |
| `/members/:memberId` | Public member profile | Identity |
| `/register` | Local demo registration | Identity |
| `/verify` | Local demo contact verification and resend/email correction | Identity |
| `/login` | Local demo sign-in | Identity |
| `/forgot-password` | Local demo password recovery/reset flow | Identity |
| `/onboarding` | Resumable player profile and interest setup | Identity |
| `/profile` | Own profile and profile/settings controls | Identity |
| `/guides` | Published guide library, reader, requests and authorized workspace surfaces | Knowledge |
| `/benefits` | Benefits and progression; values remain unconfigured | Benefits |
| `/coaching` | Offerings and local request/session workflow | Coaching |
| `/store` | Catalogue, quote, order, simulated payment and fulfillment workflow | Store |
| `/team` | Team information, applications, applicant/reviewer and governance surfaces according to persona/capability | Team + Moderation composition |
| `/notifications` | Redirects to `/`; notifications are provided by the header popover | Route alias |

There is no independent `/search`, `/topics` directory, `/settings/*`, `/reset-password`, `/team/apply`, `/team/workspace`, `/coaching/:slug`, or `/store/orders/:id` route in the current app tree. Those names in earlier screen descriptions refer to conceptual surfaces/flows, not implemented route files. Do not link to them as if they were live routes.

## Shared application shell

- The root layout sets Arabic language and RTL direction.
- The shell exposes Community, Explore, Saved, Guides, Benefits, Coaching, Store, and Team navigation.
- Search opens Explore.
- Notifications are an in-app header popover with unread count, All/Unread filters, mark-one/mark-all, keyboard focus behavior, retry, and contextual destination navigation.
- The profile/avatar entry opens the current profile or sign-in.
- A shared demo actor switcher exposes 15 personas across routes.
- Theme preferences include Light, Dark, and System; accent presets include Lime, Ocean, Violet, and Rose.
- Navigation has an accessible progress indicator and delayed skeleton overlay; route-level loading/error/404 patterns are also present.
- Mobile navigation uses the responsive horizontal destination rail, not the earlier proposed bottom-navigation design.
- The locale selector remains unavailable. Current UI copy and root document direction are Arabic/RTL.

## Journey implementation snapshot

| Journey group | Current prototype coverage | Important boundary / gap |
|---|---|---|
| J01 Public discovery | Community, Explore, public member profiles, published Guides | Demo fixtures; no server-backed content directory |
| J02–J05 Identity and onboarding | Registration, duplicate checks, verification code/resend/email correction, login throttle, password recovery, resumable onboarding, profile | Codes and sessions are browser-local demo behavior; no email or secure auth |
| J06–J07 Community and responses | Media-first feed, categories and separate intents, topics, local reactions/comments/saves/follows, author edits, Q&A and analysis lifecycles | Local data; limited UI/E2E verification; no server media or moderation pipeline |
| J08 Discovery | All/Posts/Topics/Guides/Members tabs, contextual filters, topic/member follows, public profile visibility filtering | Search is over loaded demo fixtures/projections, not a production index |
| J09–J10 Guides | Published reader, saved guides, guide requests, multiple drafts, revision snapshots, reviewer changes/approval/rejection, publisher publication, retirement, author notifications | Local workflow state; no shared governance service |
| J11–J12 Team | Multi-applicant application queue, applicant revision/withdrawal, reviewer notes/history, conduct acceptance, membership, scoped capabilities, roster, reasons and audit | Demo personas/storage; no server-side authorization |
| J13 Benefits/reputation | Evidence-backed human reputation decisions/reversals; explicit unconfigured Benefits state | No scoring formula, levels, discounts, amounts, or entitlement values configured |
| J14 Coaching | Request/cancel, provider accept/decline, schedule/reschedule/complete, detail/history and notifications | Inquiry simulation, not confirmed booking or real provider availability |
| J15 Store | Quote request, numeric Player ID/Server ID, owner correction before quote, manager quote, accept/decline, simulated payment/retry, fulfillment timeline | No real payment, inventory, shipping, or distributor integration |
| J16 Notifications/preferences | Header popover, contextual destinations, unread actions, per-kind notification preferences, theme/accent preferences | In-app/browser-local only; no push/email delivery |
| J17 Moderation | Verified-member reports, multiple report queue, human decisions with reasons, hidden content handling | Browser-local; appeals policy unresolved |
| J18 Profile/privacy | Profile editing, public/private visibility, optional game-field visibility, local account-data closure | Closure clears M4F browser-local data only |

## Detailed behavior changes that must remain reflected in the docs

### Identity and onboarding
- Registration and email correction share email validation. Duplicate local email/display-name checks are simulated.
- Verification and password-reset codes are shown in the UI; no email is sent. Verification resend has a cooldown and email correction invalidates the earlier code.
- Login uses a neutral credential failure and a browser-persisted demo throttle (five failed attempts / one minute); this is not a security boundary.
- Safe internal return destinations survive sign-in, verification, and onboarding.
- Onboarding is resumable by member identity. Only optional game-profile/experience steps may be skipped; completion restores to review and persists the profile projection.
- Profile controls include public/private visibility, Player ID/rank field visibility, theme/accent, notification preferences, and explicit local data closure.

### Community and Discovery
- Content category and interaction intent are independent. Categories: Funny/Memes, Gameplay, Highlights, Guides/Tips, General. Intents: general, question, discussion, analysis request, analysis share.
- Questions require a distinct title and at least one topic. Analysis Requests require at least one topic. Discussion and Analysis Share remain comment-based; only Question and Analysis Request use dedicated response lifecycles.
- Local media supports raster image selection up to 2 MB plus remote image/video URLs. There is no local video upload/transcoding pipeline.
- Comments are attributed; authors can edit/delete their own comments and posts. Seeded posts are read-only. Post caption edits preserve the separate title.
- Question authors and principals with `content:moderate` may accept answers/resolve; reopening is author-only. Analysis has no accepted-answer state.
- Explore's All tab is useful before a query is entered. Search tabs are All, Posts, Topics, Guides, Members; filters are contextual. Member results exclude private profiles.
- Saved Library contains posts and published guides, including locally published guide revisions. Saved guide links open the reader from `/guides?guide=<id>`.

### Guides and Team
- Guide workspace supports multiple independent drafts, immutable submitted revision snapshots, request-changes, approval, final rejection, publishing, new revision drafts, stable public lineage, and retirement.
- Guide author cannot review their own guide. Author/reviewer/publisher capabilities are separate. Public readers show article content and configured author/reviewer/revision/patch/freshness metadata; no metadata is fabricated.
- Cross-tab draft changes require conflict resolution. Unsaved changes are protected by navigation confirmation and before-unload warning.
- Team application queue supports multiple applicants, reviewer-only internal notes, per-application history, applicant revision/withdrawal, and approved-applicant conduct acceptance before demo membership activation.
- Membership does not grant blanket permissions. Roster additions and capability/status changes require reasons and create local audit history. Suspended members lose privileged actions until explicitly reinstated.
- Team moderation/reputation panels compose separate Team and Moderation capabilities; moderation is not a Team domain.

### Coaching, Store, notifications
- Coaching requests are inquiries; provider personas can accept/decline, schedule/reschedule future appointments, complete, and members can cancel within the allowed lifecycle.
- Store quote requests capture numeric Player ID and Server ID. Owner can correct them before quote issuance. Managers set per-quote price/currency; only accepted quotes create orders. Payment is simulated and supports failure/retry. Fulfillment is a local state timeline.
- Notification read state rolls back if persistence fails. Destinations are constrained to safe internal paths; replies/answers deep-link to the originating post.
- Notification preferences are per kind and the local adapter suppresses disabled kinds.

## Architecture and persistence reality

See [UI Architecture](../architecture/ui-architecture.md). The current design uses feature-owned domain/application/infrastructure layers, feature-scoped workflow contexts, application workflow services, and browser repositories behind injected `BrowserStorage`. Feature UI components do not directly read/write browser storage. The root pre-hydration theme bootstrap is the intentional exception.

All workflow state remains in the current browser profile. A successful local save is not a shared account update and must not be described as production persistence.

## Verification state

As of this reconciliation:
- Test files have been authored across domain, repository, provider, and selected UI components.
- Focused SSR tests exist for the Community post card, demo actor switcher, Team application review queue, Team moderation queue, Guide Library, Guide Reader, and Team roster panel.
- SSR tests do not invoke mounted event handlers or prove browser persistence and complete journeys.
- No local typecheck, lint, test, build, CI, or browser verification has been recorded as passing.
- All 48 stories should remain unverified until their applicable acceptance criteria and journey checks are actually exercised.

## Product decisions still open or deferred

1. Topic-suggestion governance: approver/merge/archive/reject authority, capability, duplicate handling, and submitter eligibility.
2. Moderation appeals: eligibility, time window, evidence, reviewer independence, outcomes, and finality.
3. Benefits/reputation policy: scoring inputs, thresholds, levels, caps, entitlement amounts, discounts, and expiry.
4. External service contracts: production identity/email, media storage, coaching availability/booking, Store inventory/payment/fulfillment, shared persistence, and notification delivery.
5. English/LTR parity: explicitly deferred by product-owner direction. Keep locale selection unavailable until reactivated.

## Documentation ownership

- Product requirements and acceptance criteria: [User Stories & Journey Catalogue](../specifications/user-stories-and-journeys.md).
- Screen-level behavior and actual route mapping: [Product Screen & Interaction Specification](../specifications/product-interaction-specification.md).
- Story-to-code review entry points: [Story & Journey Review Matrix](story-journey-review-matrix.md).
- Test evidence: [Story-to-Test Coverage](test-coverage.md).
- Manual browser review: [Manual Verification Checklist](manual-verification-checklist.md).
- Architecture and persistence: [UI Architecture](../architecture/ui-architecture.md).
