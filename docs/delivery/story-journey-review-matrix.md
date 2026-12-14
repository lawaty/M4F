# M4F Story & Journey Review Matrix

**Decision status:** Accepted product baseline  
**Implementation status:** Broad application journey coverage; incomplete acceptance/verification evidence.  
**Purpose:** Use this index to inspect every agreed journey and user story against the current implementation. The [Application Implementation Baseline](application-implementation-baseline.md) records what the code currently does and where the boundaries remain.

## How to review a story

For each story:
1. Read the acceptance criteria in the [User Stories & Journey Catalogue](../specifications/user-stories-and-journeys.md).
2. Read the matching screen/interaction contract in the [Product Screen & Interaction Specification](../specifications/product-interaction-specification.md).
3. Inspect the domain invariant and application workflow.
4. Inspect the feature repository and browser adapter.
5. Exercise the journey using the [Manual Verification Checklist](manual-verification-checklist.md).
6. Record actual test/browser results. A test file existing is not evidence that it passed.

## Interpret implementation and verification separately

**Current implementation summary:**

- Most story groups have a meaningful connected application path, with domain/application workflows and browser-local persistence.
- Some paths are substantially implemented but still lack mounted UI/E2E coverage or manual review.
- Benefits remains domain/configuration-only.
- Topic-suggestion governance and moderation appeals are policy-blocked.
- English/LTR parity is deferred.
- Production identity, shared persistence, media hosting, notifications, coaching booking, payment, inventory and fulfillment remain backend/provider work.
- No story is **verified complete** until its applicable checks and journey are actually run.

**Status meanings in the table:** `Partial` means one or more applicable acceptance criteria, UI/journey tests, runtime checks, or production boundaries remain incomplete. It does not necessarily mean the primary local-mock path is missing. `Domain only` means the user-facing capability is not a complete flow. Verification remains outstanding for all stories.

## Journey index

| Journey | User outcome | Stories | Application entry points | Manual review |
|---|---|---|---|---|
| [J01 — Discover M4F](../specifications/user-stories-and-journeys.md#j01) | Understand the community and browse public content before joining. | US-A01–A03, US-F01 | `/`, `/explore`, `/guides`, shared application shell | Checklist §1 |
| [J02 — Create account](../specifications/user-stories-and-journeys.md#j02) | Register with validated account details. | [US-B01](../specifications/user-stories-and-journeys.md#us-b01) | `/register` | Checklist §1 |
| [J03 — Verify contact](../specifications/user-stories-and-journeys.md#j03) | Activate the account using the mock verification flow. | [US-B02](../specifications/user-stories-and-journeys.md#us-b02) | `/verify` | Checklist §1 |
| [J04 — Sign in / recover](../specifications/user-stories-and-journeys.md#j04) | Sign in, sign out, or recover access without leaking account existence. | US-B03–B04 | `/login`, `/forgot-password` | Checklist §1 |
| [J05 — Complete onboarding](../specifications/user-stories-and-journeys.md#j05) | Complete or resume player profile setup and discovery preferences. | US-B05–B06 | `/onboarding` | Checklist §1 |
| [J06 — Participate in community](../specifications/user-stories-and-journeys.md#j06) | Browse, publish, react, comment, save, share, and follow. | US-C01–C07 | `/`, `/posts/:postId` (`/community` redirects to `/`) | Checklist §3 |
| [J07 — Answer and discuss](../specifications/user-stories-and-journeys.md#j07) | Ask questions, answer, accept/resolve/reopen, and contribute analysis. | US-D01–D05 | `/posts/:postId` | Checklist §4 |
| [J08 — Discover topics and members](../specifications/user-stories-and-journeys.md#j08) | Search across content and follow canonical topics or members. | US-E01–E02 | `/explore`, `/topics/:slug`, `/members/:memberId` | Checklist §5 |
| [J09 — Use official guides](../specifications/user-stories-and-journeys.md#j09) | Browse, read, save, and request published guides; a governed correction-suggestion flow is not established. | US-F01, US-F05, US-E03 | `/guides`, `/saved` | Checklist §§5–6 |
| [J10 — Author, review, and publish a guide](../specifications/user-stories-and-journeys.md#j10) | Create revisions and run capability-scoped guide governance. | US-F02–F04 | `/guides`, `/team` | Checklist §6 |
| [J11 — Apply to the M4F Expert Team](../specifications/user-stories-and-journeys.md#j11) | Understand eligibility, submit an application, and receive a decision. | US-G01–G03 | `/team` | Checklist §7 |
| [J12 — Operate team membership](../specifications/user-stories-and-journeys.md#j12) | Activate membership and perform only explicitly granted team capabilities. | US-G04–G06 | `/team` | Checklist §7 |
| [J13 — Earn and use benefits](../specifications/user-stories-and-journeys.md#j13) | Understand progression and centrally resolved entitlements. | US-H01, US-H04, US-I01 | `/benefits`, Team governance | Checklist §7; configuration-dependent |
| [J14 — Request coaching](../specifications/user-stories-and-journeys.md#j14) | Discover coaching and progress a coaching request/session. | US-I02–I03 | `/coaching` | Checklist §9 |
| [J15 — Purchase in Store](../specifications/user-stories-and-journeys.md#j15) | Request a quote, accept it, simulate payment, and inspect order/fulfilment state. | US-I04–I05 | `/store` | Checklist §9 |
| [J16 — Notifications and preferences](../specifications/user-stories-and-journeys.md#j16) | Read notifications and manage theme and notification preferences. | US-A02, US-J01–J02 | Header notification popover, `/profile` preferences (`/notifications` redirects to `/`) | Checklist §§2, 10 |
| [J17 — Report and moderate](../specifications/user-stories-and-journeys.md#j17) | Report content and inspect reasoned, human-reviewed moderation decisions. | US-H02–H03 | Community post actions, `/team` | Checklist §8 |
| [J18 — Manage account and profile](../specifications/user-stories-and-journeys.md#j18) | Maintain profile, privacy, preferences, and local account data. | US-B07, US-J03 | `/profile` | Checklist §2 |

## Current implementation reading guide

The application now contains substantial local workflow paths across the 18 journey groups. See [Application Implementation Baseline](application-implementation-baseline.md) for concrete behavior in Identity, Community, Discovery, Guides, Team, Moderation, Coaching, Store, and Notifications. Do not equate broad coverage with completed production delivery or verified acceptance.

## Story-to-code review matrix

The code references below are starting points, not an assertion that the story is complete. Follow dependencies into domain policies, adapters, and tests. Story acceptance criteria remain authoritative.

| Story | Story | Journey | Primary code to inspect | Current evidence |
|---|---|---|---|---|
| [US-A01](../specifications/user-stories-and-journeys.md#us-a01) | Explore public community | J01 | `src/modules/community/ui/community-page.tsx`, `src/platform/data/mock-providers.ts` | Partial |
| [US-A02](../specifications/user-stories-and-journeys.md#us-a02) | Navigate a consistent responsive application | J01, J16 | `src/app/layout.tsx`, `src/app/application.css`, shared shell | Partial |
| [US-A03](../specifications/user-stories-and-journeys.md#us-a03) | Understand empty, loading, and failure states | All | `src/platform/data/mock-providers.ts`, feature page state hooks | Partial |
| [US-B01](../specifications/user-stories-and-journeys.md#us-b01) | Register | J02 | `src/modules/identity/domain/account.ts`, `src/modules/identity/ui/register-page.tsx`, `verify-page.tsx`, `login-page.tsx`, `forgot-password-page.tsx` | Partial |
| [US-B02](../specifications/user-stories-and-journeys.md#us-b02) | Verify contact | J03 | `src/modules/identity/domain/account.ts`, `src/modules/identity/ui/register-page.tsx`, `verify-page.tsx`, `login-page.tsx`, `forgot-password-page.tsx` | Partial |
| [US-B03](../specifications/user-stories-and-journeys.md#us-b03) | Sign in and sign out | J04 | `src/modules/identity/domain/account.ts`, `src/modules/identity/domain/login-throttle.ts`, `src/modules/identity/ui/register-page.tsx`, `verify-page.tsx`, `login-page.tsx`, `forgot-password-page.tsx` | Partial |
| [US-B04](../specifications/user-stories-and-journeys.md#us-b04) | Recover account access | J04 | `src/modules/identity/domain/account.ts`, `src/modules/identity/ui/register-page.tsx`, `verify-page.tsx`, `login-page.tsx`, `forgot-password-page.tsx` | Partial |
| [US-B05](../specifications/user-stories-and-journeys.md#us-b05) | Complete onboarding progressively | J05 | `src/modules/identity/domain/onboarding.ts`, `src/app/onboarding/page.tsx` | Partial |
| [US-B06](../specifications/user-stories-and-journeys.md#us-b06) | Resume onboarding | J05 | `src/modules/identity/infrastructure/browser-onboarding-repository.ts`, onboarding workflow | Partial |
| [US-B07](../specifications/user-stories-and-journeys.md#us-b07) | Manage profile | J18 | `src/modules/identity/domain/profile-privacy.ts`, `src/modules/identity/ui/profile-page.tsx`, `use-profile-settings.ts` | Partial |
| [US-C01](../specifications/user-stories-and-journeys.md#us-c01) | Browse a visual social feed | J06 | `community-page.tsx`, `community-composer.tsx`, `community-feed-controls.tsx`, `community-feed.tsx`, `community-post-card.tsx` | Partial |
| [US-C02](../specifications/user-stories-and-journeys.md#us-c02) | Filter by content category | J06 | `src/modules/community/ui/community-page.tsx`, `community-options.ts` | Partial |
| [US-C03](../specifications/user-stories-and-journeys.md#us-c03) | Create text, image, video, or mixed post | J06 | `src/modules/community/domain/social-post.ts`, `media-upload.ts`, `use-community-composer.ts` | Partial |
| [US-C04](../specifications/user-stories-and-journeys.md#us-c04) | Choose content category and interaction intent independently | J06 | `social-post.ts`, `use-community-composer.ts`, `community-options.ts` | Partial |
| [US-C05](../specifications/user-stories-and-journeys.md#us-c05) | React and comment | J06 | `src/modules/community/domain/comment.ts`, feed/detail action hooks | Partial |
| [US-C06](../specifications/user-stories-and-journeys.md#us-c06) | Save and share content | J06, J09 | Community actions, `src/modules/discovery/ui/saved-page.tsx` | Partial |
| [US-C07](../specifications/user-stories-and-journeys.md#us-c07) | Follow members and topics | J06, J08 | Community actions, `src/modules/discovery/domain/topic.ts` | Partial |
| [US-D01](../specifications/user-stories-and-journeys.md#us-d01) | Publish a question | J07 | `src/modules/community/domain/question.ts`, composer | Partial |
| [US-D02](../specifications/user-stories-and-journeys.md#us-d02) | Answer a question | J07 | `question.ts`, `social-post-detail.tsx` | Partial |
| [US-D03](../specifications/user-stories-and-journeys.md#us-d03) | Accept an answer and resolve a question | J07 | `question.ts`, post-detail action hook | Partial |
| [US-D04](../specifications/user-stories-and-journeys.md#us-d04) | Request and contribute analysis | J07 | `src/modules/community/domain/analysis-request.ts`, post detail | Partial |
| [US-D05](../specifications/user-stories-and-journeys.md#us-d05) | Discuss and share analysis | J07 | `social-post-detail.tsx`, comment/action hooks | Partial |
| [US-E01](../specifications/user-stories-and-journeys.md#us-e01) | Discover and follow canonical topics | J08 | `src/modules/discovery/domain/topic.ts`, `explore-page.tsx`, `topic-detail-page.tsx` | Partial |
| [US-E02](../specifications/user-stories-and-journeys.md#us-e02) | Search content and people | J08 | `src/modules/discovery/ui/explore-page.tsx`, `explore-filters.tsx`, `explore-results.tsx`, `use-explore-search.ts`, `use-explore-filter-state.ts`, public-member projection | Partial |
| [US-E03](../specifications/user-stories-and-journeys.md#us-e03) | Manage saved content | J09 | `src/modules/discovery/ui/saved-page.tsx`, saved repositories | Partial |
| [US-F01](../specifications/user-stories-and-journeys.md#us-f01) | Browse and read official guides | J01, J09 | `src/modules/knowledge/domain/guide.ts`, `guide-library.tsx`, `guide-reader-dialog.tsx` | Partial |
| [US-F02](../specifications/user-stories-and-journeys.md#us-f02) | Create and edit guide drafts | J10 | `guide.ts`, `use-guide-authoring-actions.ts`, `use-guide-workspace-state.ts` | Partial |
| [US-F03](../specifications/user-stories-and-journeys.md#us-f03) | Review a guide | J10 | `guide.ts`, guide authoring actions/workspace | Partial |
| [US-F04](../specifications/user-stories-and-journeys.md#us-f04) | Publish and retire a guide | J10 | `guide.ts`, `use-guide-authoring-actions.ts`, guide library | Partial |
| [US-F05](../specifications/user-stories-and-journeys.md#us-f05) | Request a guide | J09 | `src/modules/knowledge/domain/guide-request.ts`, `use-guide-request-workflow.ts` | Partial |
| [US-G01](../specifications/user-stories-and-journeys.md#us-g01) | Understand team eligibility and benefits | J11, J13 | `src/modules/team/domain/application.ts`, `src/modules/benefits/domain/entitlement.ts` | Partial |
| [US-G02](../specifications/user-stories-and-journeys.md#us-g02) | Submit a team application | J11 | `src/modules/team/domain/application.ts`, team application workflow | Partial |
| [US-G03](../specifications/user-stories-and-journeys.md#us-g03) | Review team applications | J11 | `application.ts`, `team-application-panel.tsx`, `team-application-review-queue.tsx`, `team-reputation-panel.tsx` | Partial |
| [US-G04](../specifications/user-stories-and-journeys.md#us-g04) | Accept team membership and onboard member | J12 | `src/modules/team/domain/membership.ts`, `team-page.tsx`, `team-application-panel.tsx`, `team-onboarding-panel.tsx` | Partial |
| [US-G05](../specifications/user-stories-and-journeys.md#us-g05) | Manage team membership | J12 | `membership.ts`, `capabilities.ts`, `use-team-governance-actions.ts`, `use-team-application-actions.ts`, `use-team-moderation-actions.ts` | Partial |
| [US-G06](../specifications/user-stories-and-journeys.md#us-g06) | Work in a capability-scoped team workspace | J12 | `capabilities.ts`, `team-page.tsx`, governance panels | Partial |
| [US-H01](../specifications/user-stories-and-journeys.md#us-h01) | Understand contribution progress | J13 | `src/modules/team/domain/reputation.ts`, `src/modules/benefits/domain/entitlement.ts` | Partial |
| [US-H02](../specifications/user-stories-and-journeys.md#us-h02) | Report content | J17 | `src/modules/community/domain/moderation.ts`, community report actions | Partial |
| [US-H03](../specifications/user-stories-and-journeys.md#us-h03) | Review reports and moderate content | J17 | `moderation.ts`, `team-moderation-queue.tsx`, moderation workflow | Partial |
| [US-H04](../specifications/user-stories-and-journeys.md#us-h04) | Review reputation decisions | J13, J17 | `src/modules/team/domain/reputation.ts`, governance actions | Partial |
| [US-I01](../specifications/user-stories-and-journeys.md#us-i01) | View benefits and progress | J13 | `src/modules/benefits/domain/entitlement.ts`, `benefits-page.tsx` | Domain only / unconfigured |
| [US-I02](../specifications/user-stories-and-journeys.md#us-i02) | Discover coaching | J14 | `src/modules/coaching/ui/coaching-page.tsx` | Partial |
| [US-I03](../specifications/user-stories-and-journeys.md#us-i03) | Request or book coaching | J14 | `src/modules/coaching/domain/coaching-request.ts`, coaching workflow hooks | Partial |
| [US-I04](../specifications/user-stories-and-journeys.md#us-i04) | Browse Store products | J15 | `src/modules/store/domain/quote.ts`, `store-page.tsx`, `store-catalogue.tsx` | Partial |
| [US-I05](../specifications/user-stories-and-journeys.md#us-i05) | Place and track an order | J15 | `src/modules/store/domain/order.ts`, `use-store-workflow.ts`, `store-page.tsx` | Partial |
| [US-J01](../specifications/user-stories-and-journeys.md#us-j01) | Receive and manage notifications | J16 | `src/modules/notifications/domain/notification.ts`, `notifications-popover.tsx` | Partial |
| [US-J02](../specifications/user-stories-and-journeys.md#us-j02) | Manage preferences | J16 | `src/modules/notifications/domain/preferences.ts`, Identity profile settings | Partial |
| [US-J03](../specifications/user-stories-and-journeys.md#us-j03) | Manage privacy and account | J18 | `src/modules/identity/domain/profile-privacy.ts`, profile settings | Partial |

## Important implementation boundaries

- This is a frontend application. mock repositories and browser-local persistence do not provide shared accounts, cross-device synchronization, production authentication, server authorization, email delivery, media hosting, real payments, real fulfilment, or provider-backed coaching availability.
- English/LTR parity is deferred by the product owner. The locale selector remains unavailable; do not count this as active implementation work.
- Topic-suggestion governance and moderation-appeal policy remain unresolved. Do not invent permissions, appeal windows, reviewer independence, or finality.
- Benefits/reputation thresholds and commercial values remain unconfigured. A not-configured state is correct; invented numbers are not.
- A screen, route, domain test, or SSR test alone does not complete a story. Mounted interaction, persistence, cross-route journey, accessibility, and local verification still matter.

## Owning documents

- [User Stories & Journey Catalogue](../specifications/user-stories-and-journeys.md) — actors, all 18 journeys, 48 stories, acceptance criteria.
- [Product Screen & Interaction Specification](../specifications/product-interaction-specification.md) — screen-by-screen behavior and interaction states.
- [Story-to-Test Coverage](test-coverage.md) — exact tests and implementation evidence.
- [Manual Verification Checklist](manual-verification-checklist.md) — browser walkthrough.
- [Application Scope](application-scope.md) — mock/backend boundaries.
- [Current Status](https://github.com/lawaty/M4F/blob/main/STATUS.md) and [Next Work](https://github.com/lawaty/M4F/blob/main/NEXT.md) — delivery state and remaining tasks.
