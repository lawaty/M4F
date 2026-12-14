# M4F Domain Model

**Status:** Working domain agreement reconciled with current code ownership on 2026-12-14. These are conceptual boundaries in a modular application, not a mandate for microservices.

## Bounded contexts

| Context | Owns |
|---|---|
| Identity & Player Profile | mock account lifecycle, authentication/session concepts, player profile, game identity claims, privacy and account preferences |
| Community | Social posts, comments, reactions, answers, analysis contributions, response tracking, content visibility, reports and member follows |
| Discovery | Canonical topic catalog/aliases, topic follows, feed/search projections, related content and saved-content discovery |
| Knowledge | Official guides, guide requests, authoring drafts, immutable revisions, review/publication/retirement and saved-guide projection |
| Contribution & Progression | Contribution records, reputation decisions/reversals and engagement progression concepts |
| Benefits | Benefit definitions, eligibility, grants and effective entitlement resolution |
| Team & Governance | Applications, approval, conduct acceptance, membership, scoped permissions, roster and audit |
| Coaching | Coaching offerings, requests, tutor-learner relationships and session lifecycle |
| Store | Catalogue, quotes, orders, payment simulation boundary, fulfilment, wallet/ledger and financial audit concepts |
| Notifications | In-app notifications, safe destinations, unread state and per-kind preferences |

The current code separates Discovery topics from Knowledge guides (`modules/discovery` and `modules/knowledge`). This is an implementation-aligned ownership map; it does not prevent a future platform architecture from sharing taxonomy infrastructure.

## Roles and team status
- Visitor: unauthenticated.
- Registered/unverified account: account exists but contact verification is incomplete.
- Verified member: eligible for member journeys after onboarding requirements.
- M4F Expert Team Member: member with an approved, active team membership.
- Reviewer/Administrator: explicitly assigned review or administration capabilities.

Expertise is assessed as an eligibility criterion for team application. It is not a separate public role and does not automatically grant membership. Team application approval is manual and auditable. Team permissions are scoped; not every team member automatically receives every administrative capability. The mock identity adapter supplies the current principal. Team application logic resolves active membership into the principal only after state hydration and carries only explicitly assigned capabilities; ordinary or unhydrated accounts receive none. Tests instantiate alternate principals and capability combinations directly.

## Identity and onboarding
Conceptual lifecycle: Visitor → Registration started → Account created → Contact verification pending → Active member → optional team application → approved team member.

Registration and contact verification are distinct. The mock supports local duplicate checks, displayed verification/reset codes, resend cooldown, email correction, login throttling, safe return paths, and resumable onboarding. These are browser-local simulations; no email is delivered and no secure server session exists.

Onboarding progress is resumable by member identity. Only optional game-profile/experience steps may be skipped. Profile fields and interests can be edited later. A game account link is optional; Player ID/rank are self-reported and can be hidden from public profile.

## Community content
A CommunityPost has an author, intent, content category, content/media, canonical topic IDs, timestamps, visibility/moderation state, and optional response tracking. Intent and content category are independent: intent defines the interaction lifecycle; category describes the subject/presentation.

Content categories: Funny/Memes, Gameplay, Highlights, Guides/Tips, General.  
Intents: `general`, `question`, `discussion`, `analysis_request`, `analysis_share`.

A post may contain text, image, or remote image/video URL. The application supports local raster image selection up to 2 MB and remote media URLs; it does not upload/transcode local video. An official guide is not a CommunityPost intent.

### Response lifecycle
- Question: Open → Answered → Resolved. An accepted answer is a distinct relationship. The author or a principal with explicit `content:moderate` capability can accept an answer and resolve; reopening is author-only and clears the accepted answer.
- Analysis request: Open for analysis → Analysis received → Concluded. Contributions are distinct from ordinary reactions. There is no accepted-answer concept.
- Discussion and Analysis Share remain comment-based and do not enter question/analysis status workflows.
- Other intents have no response status.
- A comment is not an answer. Ordinary comments do not automatically transition a question to Answered. Content moderation state is separate from response state.

## Topics and discovery
Canonical topic records are owned by Discovery in the current code. Topics have stable IDs/slugs, localized labels in the domain model, category/aliases, relationships, and active state. Posts and guides reference canonical topic IDs. Members can follow topics. Search currently covers loaded mock posts, topic fixtures, published guide projections, and visible public member profiles; it is not a production search index or complete member directory.

Topic-suggestion governance is unresolved: who may submit, approve, merge, rename, archive, or reject suggestions, what capability is required, and how duplicates are handled. Do not infer these permissions from moderation or general administration.

## Official guides
An OfficialGuide has title, summary, structured article body/sections, topic/hero/role associations, author and reviewer attribution, publication state, revision history, optional patch/version metadata, review timestamp, and optional outdated flag.

The application supports multiple independent drafts, immutable submitted revision snapshots, request-changes, approval, final rejection, publication by a separate capability, new revision drafts with stable public lineage, and retirement. Authors cannot review their own guide. Members can request guides. A complete correction-suggestion governance flow is not established.

## Contribution, reputation, progression
Keep separate:
- Contribution: a content/action record that may be assessed.
- Reputation: standing derived from approved contribution/review policy.
- Engagement level: participation progression.
- Expertise: assessed capability.
- Team membership: organizational approval and authority.

Community feedback is an input to review, not an authoritative verdict. Only authorized human reviewers can issue or reverse reasoned reputation decisions. No automatic penalties from downvotes, reports, disagreement, or controversy. The application stores evidence/reasons and reviewer-attributed reversals, but does not configure a numerical scoring policy.

## Benefits
Benefits owns definitions, grants, eligibility rules, effective entitlement resolution, and configured expiry/usage limits. Grant sources may include engagement level and explicit team membership. Store and Coaching consume resolved entitlements; they do not recalculate reputation or progression. The current application intentionally returns unconfigured benefits; no amounts, thresholds, discounts, or usage caps should be fabricated.

## Team application and membership

Community and Knowledge contribution are one operational team responsibility for the current organization. The same approved member may hold the capabilities needed to review community content, report content requiring attention, author lessons, and contribute to official guides. These are scoped assignments, not separate account types or team memberships.
Applications support submission, review, request-information, applicant revision/withdrawal, decision history, reviewer-only internal notes, and approved-applicant conduct acceptance before local membership activation. Membership and capabilities are separate. Roster operations require reasons and produce local audit history. Suspension/revocation removes privileged actions; reinstatement is explicit.

## Coaching and Store
Coaching supports local member requests/cancellation and provider accept/decline/schedule/reschedule/complete transitions. A request is an inquiry, not a confirmed booking; real availability/calendar integration is absent.

Store supports quote requests, numeric Player ID/Server ID, owner correction before quote issuance, manager-set per-quote price/currency, quote accept/decline, order creation from accepted quotes, simulated payment failure/retry, and local fulfillment timeline. No real payment, inventory, shipping, or distributor fulfillment exists.

## Notifications and preferences
Notifications are in-app records surfaced through the shared header popover. The application supports unread count, All/Unread filters, mark-one/mark-all, event-triggered refresh, retry, safe internal destinations, and per-kind notification preferences. Delivery is browser-local; no push/email delivery exists.

## Persistence and security boundary
Feature-owned browser repositories persist mock state behind an injected BrowserStorage abstraction. This provides continuity within the current browser profile only. It is not a shared database, secure authentication, server-side authorization, or cross-device synchronization. The mock identity adapter is not production authentication or authorization.
