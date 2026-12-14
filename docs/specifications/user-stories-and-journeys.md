# M4F User Stories & Journey Catalogue

**Status:** Accepted product baseline. For current implemented behavior and route mapping, see [Application Implementation Baseline](../delivery/application-implementation-baseline.md); implementation evidence is tracked in [Story & Journey Review Matrix](../delivery/story-journey-review-matrix.md) and [Story-to-Test Coverage](../delivery/test-coverage.md).
**Source of truth:** This catalogue + `product-interaction-specification.md` + accepted domain decisions  
**Rule:** Every implemented story must have domain/application tests, UI tests for its user-visible behavior, and a mounted mock adapter. A screen is not complete because it renders.

This document is the traceable inventory of actors, journeys, acceptance criteria, permission boundaries, and test coverage. Update it when product behavior changes. Do not silently invent policy while implementing.

## 1. Product principles and shared language

1. M4F is an MLBB social community: entertainment, player identity, gameplay sharing, highlights, memes, discussion, questions, analysis, and official learning resources all belong.
2. The feed is visual and media-first. Image/video posts are first-class; text-only posts remain supported. It should feel familiar to users of Instagram/X, not like a text-only Q&A forum.
3. **Content category** and **interaction intent** are separate dimensions:
   - Categories: Funny/Meme, Gameplay, Highlight, Guide/Tip, General. Extend only through an explicit product decision.
   - Intents: General, Question, Discussion, Analysis Request, Analysis Share.
   - Media format is a third independent dimension: text, image, video, or mixed media.
   - Example: a Gameplay post can be a Question; a Funny post can be a video; a Guide/Tip can be an image carousel.
4. Official M4F Guides are governed resources, distinct from community posts. Team membership alone does not automatically grant guide authoring, review, or publishing permission.
5. Expertise is capability/qualification, not a reward. Reputation and engagement derive from valuable contributions. Self-declared rank/skill is not approval.
6. M4F Expert Team Member is an approved organizational status, not an ordinary engagement level. Eligibility does not guarantee acceptance. Team members' benefits are capped at the highest applicable level, but permissions remain capability-scoped.
7. Community feedback is a signal, not a verdict. Disagreement, criticism, debate, controversial opinions, and downvotes alone do not justify reputation penalties. Only authorized human reviewers may issue penalties after manual review.
8. Benefits are computed by a central Benefits Engine. Store, Coaching, and other features consume entitlements; they do not independently calculate reputation discounts.
9. Do not invent numeric reputation thresholds, benefit amounts, eligibility rules, stock, prices, or commercial terms.
10. Arabic-first RTL is implemented; English/LTR parity is a deferred product goal; responsive desktop/mobile; Light/Dark/System theme.
11. The initial app is one application with a shared shell. Mock adapters simulate external systems; they must not replace domain rules with UI-only state.

## 2. Actors and authorization model

Authorization must be evaluated from the authenticated principal and explicit capabilities, never from a badge, display label, route visibility, or client-side role string alone.

| Actor | Meaning | Typical access |
|---|---|---|
| Visitor | Not authenticated | Public feed/guide reading; sign-in gates for private actions |
| Registered, unverified account | Account exists but contact verification is incomplete | Verification and limited account recovery only; no member contribution |
| Verified member | Verified account, onboarding may be incomplete | Complete onboarding; browse public content; contribution after required setup |
| Community member | Verified, active member | Publish, react, comment, answer, follow, save, report own/others' content |
| Content author | Member who owns a specific post/answer/comment | Edit/delete own content subject to lifecycle and moderation rules |
| Guide author | Explicitly granted guide-authoring capability | Create/edit guide drafts; submit for review |
| Guide reviewer | Explicitly granted guide-review capability | Review, request changes, approve/reject according to workflow |
| Guide publisher | Explicitly granted publish capability | Publish approved guide versions, unpublish/retire where authorized |
| M4F Expert Team Member | Manually approved organizational membership | Team identity/badge and applicable benefits; no automatic grant of every privileged capability |
| Reputation reviewer | Explicitly authorized reviewer | Inspect evidence and issue/reverse a reasoned reputation decision |
| Team/application reviewer | Explicitly authorized reviewer | Review team applications and record decisions |
| Platform administrator | Explicitly authorized high-privilege operator | Manage team membership, capability grants, platform configuration, and exceptional interventions |

A person may hold multiple capabilities. Team status and capabilities are separate concepts. Community and Knowledge contribution are one operational team responsibility for now: the same approved member may receive both community-content and guide/lesson contribution capabilities. These assignments do not create separate account types or memberships. The UI may hide unavailable actions for clarity, but every operation must enforce authorization in its application/domain boundary and have negative tests.

## 3. Journey map

### J01 — Discover M4F {#j01}

- **Entry:** Public feed or guide library.
- **Outcome:** Visitor understands community and value.
- **Important branches:** Signed-out gates, empty feed, locale/theme.
- **Related stories:** [US-A01](#us-a01), [US-A02](#us-a02), [US-A03](#us-a03), [US-F01](#us-f01).

### J02 — Create account {#j02}

- **Entry:** Register.
- **Outcome:** Account created, verification pending.
- **Important branches:** Validation, duplicate identity, failure.
- **Related stories:** [US-B01](#us-b01).

### J03 — Verify contact {#j03}

- **Entry:** Verify.
- **Outcome:** Account becomes active.
- **Important branches:** Wrong/expired code, resend cooldown, change email.
- **Related stories:** [US-B02](#us-b02).

### J04 — Sign in / recover {#j04}

- **Entry:** Login / Forgot password.
- **Outcome:** Authenticated session or safe recovery.
- **Important branches:** Invalid credentials, locked/rate-limited, invalid token.
- **Related stories:** [US-B03](#us-b03), [US-B04](#us-b04).

### J05 — Complete onboarding {#j05}

- **Entry:** Onboarding.
- **Outcome:** Resumable player profile and tailored discovery.
- **Important branches:** Skip optional steps, exit/resume, edit completed step.
- **Related stories:** [US-B05](#us-b05), [US-B06](#us-b06).

### J06 — Participate in community {#j06}

- **Entry:** Feed / Composer.
- **Outcome:** Publish and interact with content.
- **Important branches:** Media, text-only, category/intent combinations, signed-out.
- **Related stories:** [US-C01](#us-c01), [US-C02](#us-c02), [US-C03](#us-c03), [US-C04](#us-c04), [US-C05](#us-c05), [US-C06](#us-c06), [US-C07](#us-c07).

### J07 — Answer and discuss {#j07}

- **Entry:** Post detail.
- **Outcome:** Comment, answer, or contribute analysis.
- **Important branches:** Accepted answer, resolve/reopen, analysis lifecycle.
- **Related stories:** [US-D01](#us-d01), [US-D02](#us-d02), [US-D03](#us-d03), [US-D04](#us-d04), [US-D05](#us-d05).

### J08 — Discover topics and members {#j08}

- **Entry:** Search / Topics / Profile.
- **Outcome:** Follow topics, find useful content/players.
- **Important branches:** No results, archived topic, private data boundaries.
- **Related stories:** [US-E01](#us-e01), [US-E02](#us-e02).

### J09 — Use official guides {#j09}

- **Entry:** Guides.
- **Outcome:** Read/save guides.
- **Important branches:** Outdated guide, no guides, request a guide.
- **Related stories:** [US-F01](#us-f01), [US-F05](#us-f05), [US-E03](#us-e03).

### J10 — Author/review/publish guide {#j10}

- **Entry:** Team/Guide workspace.
- **Outcome:** Governed official guide release.
- **Important branches:** Permission denied, revision, approval, rejection, unpublish.
- **Related stories:** [US-F02](#us-f02), [US-F03](#us-f03), [US-F04](#us-f04).

### J11 — Apply to M4F Expert Team {#j11}

- **Entry:** Team application.
- **Outcome:** Application submitted and reviewed.
- **Important branches:** Ineligible, incomplete, pending, approved, rejected, withdrawn.
- **Related stories:** [US-G01](#us-g01), [US-G02](#us-g02), [US-G03](#us-g03).

### J12 — Operate team membership {#j12}

- **Entry:** Team workspace.
- **Outcome:** Member completes permitted team work.
- **Important branches:** Capability-scoped access, removal/suspension, audit.
- **Related stories:** [US-G04](#us-g04), [US-G05](#us-g05), [US-G06](#us-g06).

### J13 — Earn and use benefits {#j13}

- **Entry:** Benefits / Store / Coaching.
- **Outcome:** View entitlements and consume eligible benefits.
- **Important branches:** Locked, unavailable, expired, team cap, no configured benefit.
- **Related stories:** [US-H01](#us-h01), [US-H04](#us-h04), [US-I01](#us-i01).

### J14 — Request coaching {#j14}

- **Entry:** Coaching.
- **Outcome:** Coaching request/booking lifecycle.
- **Important branches:** No offerings, eligibility, cancellation, provider unavailable.
- **Related stories:** [US-I02](#us-i02), [US-I03](#us-i03).

### J15 — Purchase in Store {#j15}

- **Entry:** Store / Checkout.
- **Outcome:** Order reaches truthful status.
- **Important branches:** Price/stock unavailable, payment failure, fulfillment failure.
- **Related stories:** [US-I04](#us-i04), [US-I05](#us-i05).

### J16 — Notifications and preferences {#j16}

- **Entry:** Header notification popover / Profile.
- **Outcome:** Manage updates and preferences.
- **Important branches:** Empty/unread/read, theme/accent, per-kind notification preferences.
- **Related stories:** [US-A02](#us-a02), [US-J01](#us-j01), [US-J02](#us-j02).

### J17 — Report and moderate {#j17}

- **Entry:** Content menu / Review queue.
- **Outcome:** Human-reviewed moderation outcome.
- **Important branches:** Dismiss, action, appeal/reversal, no automatic penalty.
- **Related stories:** [US-H02](#us-h02), [US-H03](#us-h03), [US-H04](#us-h04).

### J18 — Manage account/profile {#j18}

- **Entry:** Profile / Settings.
- **Outcome:** Maintain identity and privacy.
- **Important branches:** Public/private fields, unsaved changes, deletion request.
- **Related stories:** [US-B07](#us-b07), [US-J03](#us-j03).

## 4. Story catalogue and acceptance criteria

Stories are grouped by capability. IDs are stable; tests should reference these IDs in test names or comments.

### EPIC A — Public discovery and application shell

#### US-A01 — Explore public community {#us-a01}
As a visitor, I want to browse public community content and official guides so I can understand M4F before registering.
- Given public content exists, when I open the feed, then I can browse visible posts and media without signing in.
- Given an interaction requires an account, when I attempt it, then I am prompted to sign in and the original destination is preserved.
- Private member data, drafts, saved items, and reviewer-only content are never exposed.
- Tests: A01 domain/query visibility; A01 visitor feed UI; A01 interaction gate.

#### US-A02 — Navigate a consistent responsive application {#us-a02}
As a visitor/member, I want one coherent application shell so I can move between features without losing context.
- Navigation points to canonical routes; active state matches the current route.
- Mobile navigation exposes primary destinations and does not hide essential actions.
- Arabic RTL direction and theme are applied consistently. English/LTR parity is deferred and no locale selector is exposed.
- Tests: route map, shell navigation, mobile layout/accessibility, theme/accent persistence. Locale switching is deferred.

#### US-A03 — Understand empty, loading, and failure states {#us-a03}
As any user, I want clear feedback when a section has no data or cannot load.
- Every list/query supports loading, populated, empty, and retryable error states.
- Empty states explain why the section is empty and offer a relevant next action.
- Permission denial is distinct from empty data and unavailable features.
- Tests: each state per feature adapter; retry success/failure; no false empty state on errors.

### EPIC B — Identity, authentication, and onboarding

#### US-B01 — Register {#us-b01}
As a visitor, I want to create an account using display name, email, and password.
- Required fields and terms acceptance are validated; email/password errors are field-specific.
- Duplicate email/name and service failure preserve input and show actionable errors.
- Successful registration creates an unverified account and routes to contact verification.
- Tests: registration use case/domain validation; duplicate adapter response; submit, error, and success UI.

#### US-B02 — Verify contact {#us-b02}
As a registered user, I want to verify my contact address to activate my account.
- Correct, incorrect, expired, and already-used codes have distinct safe outcomes.
- Resend obeys cooldown; changing email invalidates prior verification code.
- Delivery and codes are explicitly marked simulated in mock mode.
- Tests: verification state transitions, expiry/cooldown, resend, UI retry paths.

#### US-B03 — Sign in and sign out {#us-b03}
As a verified member, I want to establish and end a session safely.
- Invalid credentials do not reveal account existence.
- Rate-limit/lock state is visible without exposing security-sensitive details.
- Successful sign-in restores intended destination; sign-out clears private session state.
- Tests: authentication use case, session lifecycle, route guards, unauthorized adapter responses.

#### US-B04 — Recover account access {#us-b04}
As a member, I want to request a password reset and set a new password.
- Request response does not reveal whether an email is registered.
- Valid, expired, and invalid reset tokens are handled.
- Successful reset invalidates prior sessions where policy requires.
- Tests: neutral response, token lifecycle, password validation, UI success/error.

#### US-B05 — Complete onboarding progressively {#us-b05}
As a verified new member, I want to build my player profile step by step.
- Steps cover identity, MLBB profile, goals/interests, optional experience, and review.
- Required identity validation blocks progression; optional MLBB/experience data may be skipped.
- Player ID/rank/experience entered by the user is explicitly self-reported unless a real verification provider confirms it.
- Interests personalize discovery only; they do not grant reputation, benefits, or team status.
- Tests: step validation, optional skips, review/edit links, false-verification prevention.

#### US-B06 — Resume onboarding {#us-b06}
As a member, I want my progress saved so I can leave and continue later.
- Progress saves after valid changes/step transitions and restores at the last incomplete step.
- Exit/resume preserves data; completed steps remain editable.
- Corrupt/unavailable saved progress recovers safely without crashing.
- Tests: adapter persistence, reload/resume, partial/corrupt data, UI restoration.

#### US-B07 — Manage profile {#us-b07}
As a member, I want to view and edit my public profile and player details.
- Own profile exposes edit actions; public profile never exposes email, private settings, application evidence, or reviewer notes.
- Provider-controlled verification state is read-only.
- Empty profile tabs offer relevant next actions.
- Tests: owner vs visitor view, field visibility, edit/save/cancel, unsaved changes.

### EPIC C — Social, media-first community

#### US-C01 — Browse a visual social feed {#us-c01}
As a member, I want to see a visual feed of MLBB posts so the community is enjoyable as well as useful.
- Image/video previews are prominent and have stable aspect ratios; text-only posts remain readable.
- Cards show author identity, category, caption, media, topics, and relevant engagement actions.
- Feed supports For You, Following, Latest; ranking behavior is explainable and not falsely described as AI.
- Tests: mixed media feed, text-only fallback, tabs, ordering, broken-media fallback, responsive rendering.

#### US-C02 — Filter by content category {#us-c02}
As a member, I want to browse Funny/Memes, Gameplay, Highlights, Guides/Tips, and General separately.
- Category filter changes the feed without changing a post's interaction intent.
- Empty category result has a category-aware CTA.
- Tests: filter combinations and zero-result UI.

#### US-C03 — Create text, image, video, or mixed post {#us-c03}
As a member, I want to share moments from my games in the format that fits.
- Body-only, media-only (if product policy permits), and mixed posts follow validation rules.
- Media kind and content category are explicit; media URLs are validated in mock mode.
- Upload limits, supported formats, processing, and moderation states are explicit; no simulated upload success.
- Tests: post factory validation, image/video/mixed posts, invalid URL/type/size, upload adapter pending/failure/success.

#### US-C04 — Choose content category and interaction intent independently {#us-c04}
As a member, I want to label what I share and what kind of response I want.
- Funny, Gameplay, Highlight, Guide/Tip, General are content categories.
- General, Question, Discussion, Analysis Request, Analysis Share are intents.
- Any valid combination is supported unless a documented rule says otherwise.
- Tests: category/intent matrix and persistence/serialization round-trip.

#### US-C05 — React and comment {#us-c05}
As a member, I want to react to and comment on posts.
- A member has at most one active reaction of a given supported kind per target.
- Repeated click toggles only where toggle semantics are defined.
- Comment validation, edit/delete ownership, and deleted/hidden comment states are handled.
- Tests: duplicate reaction, toggle, comment creation, ownership, empty/error states.

#### US-C06 — Save and share content {#us-c06}
As a member, I want to save posts privately and share public links.
- Saved items are private to the member and persist across sessions.
- Share copies/opens canonical public URL; failure provides fallback.
- Tests: member isolation, persistence, copy failure, visitor gate.

#### US-C07 — Follow members and topics {#us-c07}
As a member, I want to follow creators/topics to personalize my feed.
- Follow/unfollow is idempotent and affects Following feed.
- Following feed empty state links to topic discovery.
- Tests: follow idempotency, feed query, isolation, empty state.

### EPIC D — Questions, discussions, and analysis

#### US-D01 — Publish a question {#us-d01}
As a member, I want to ask a structured question and receive answers.
- Question title and required topics are validated according to interaction specification.
- Answers are a distinct entity from comments.
- Tests: question creation, validation, question detail empty answers.

#### US-D02 — Answer a question {#us-d02}
As a member, I want to submit an answer to help another player.
- Only eligible members can answer; answer is visible in the question's answer list.
- Comments on answers, if enabled, remain distinct from answers.
- Tests: answer creation, access, empty/failed submission.

#### US-D03 — Accept an answer and resolve a question {#us-d03}
As the question author, I want to mark the most helpful answer and resolve the question.
- Only the question author or explicitly authorized moderator may accept/resolve.
- Resolve requires an accepted answer.
- Reopen returns to Open and clears accepted answer according to the accepted domain rule.
- Tests: unauthorized accept/resolve, resolve without accepted answer, accept/resolve/reopen lifecycle.

#### US-D04 — Request and contribute analysis {#us-d04}
As a player, I want to request analysis of gameplay and receive structured analysis contributions.
- Analysis request is not treated as a question and has no accepted-answer mechanic.
- Author can mark Analysis received only when a qualifying contribution exists; then Conclude.
- Author may reopen; lifecycle is Open for analysis → Analysis received → Concluded.
- Tests: lifecycle transitions, qualifying contribution, unauthorized transition, no accepted-answer control.

#### US-D05 — Discuss and share analysis {#us-d05}
As a member, I want to discuss ideas and publish my own analysis without forced Q&A controls.
- Discussion and Analysis Share use comments; no question status or accepted-answer UI is shown.
- Tests: intent-specific detail composition and action availability.

### EPIC E — Topics, search, and saved library

#### US-E01 — Discover and follow canonical topics {#us-e01}
As a member, I want to find heroes, roles, strategies, and game concepts and follow them.
- Topics are canonical records with localized names and category.
- Follow/unfollow updates state and Following feed.
- Suggesting a topic creates a reviewable suggestion, not a new public topic immediately.
- Tests: search, follow, duplicate suggestion, merge/archive behavior.

#### US-E02 — Search content and people {#us-e02}
As a user, I want to search posts, topics, guides, and members.
- Query is preserved across tabs; filters are scoped to result type.
- Empty results are distinct from search failure.
- Private profiles/data are excluded.
- Tests: query filtering, tab state, zero results, provider error.

#### US-E03 — Manage saved content {#us-e03}
As a member, I want a private library of saved posts and guides.
- Saved posts/guides are visible only to their owner.
- Remove and empty-state actions work.
- Tests: privacy isolation, save/remove persistence, empty state.

### EPIC F — Official guides and expert-team governance

#### US-F01 — Browse and read official guides {#us-f01}
As a visitor/member, I want authoritative M4F guides for improving at MLBB.
- Only published guides are public.
- Author/reviewer attribution, patch/version, and review date are displayed when configured.
- Outdated guides show a clear caution state; draft/review notes remain private.
- Tests: public visibility, outdated state, empty library, detail rendering.

#### US-F02 — Create and edit guide drafts {#us-f02}
As a member with guide-author capability, I want to create/update a guide draft.
- Capability is checked by application service; ordinary team membership alone is insufficient.
- Drafts support content, categories, topics, patch metadata, and revision history.
- Tests: authorized/unauthorized create/edit, validation, revision persistence.

#### US-F03 — Review a guide {#us-f03}
As a guide reviewer, I want to request changes, approve, or reject a submitted guide.
- Reviewer cannot approve own draft unless an explicit separation-of-duties policy permits it.
- Review decisions require reason/comments and are auditable.
- Tests: permission, self-review rule, review transitions, audit record.

#### US-F04 — Publish and retire a guide {#us-f04}
As a guide publisher, I want to publish approved guides and mark outdated/retired guides.
- Only approved revisions can be published.
- Published version and revision history remain traceable.
- Unpublish/retire does not silently erase prior publication history.
- Tests: approval prerequisite, permission, publish/retire, public visibility.

#### US-F05 — Request a guide {#us-f05}
As a member, I want to request an official guide for a topic or hero.
- Requests can be submitted, viewed by authorized team, and moved through explicit statuses.
- Duplicate/unsupported requests receive useful feedback.
- Tests: request submission, queue visibility, status transitions.

### EPIC G — M4F Expert Team membership and operations

#### US-G01 — Understand team eligibility and benefits {#us-g01}
As a member, I want to understand what team membership means and how to apply.
- Requirements are explicit and configured; no invented thresholds.
- Expertise is an eligibility/capability factor, not an automatic acceptance.
- Benefits are described separately from permissions and responsibilities.
- Tests: content visibility and no implied automatic approval.

#### US-G02 — Submit a team application {#us-g02}
As an eligible member, I want to submit evidence and relevant experience for review.
- Required fields/evidence are validated; application is private.
- One active application per member unless policy explicitly permits otherwise.
- Submit creates Pending review state and audit event.
- Tests: eligibility, validation, duplicate active application, privacy.

#### US-G03 — Review team applications {#us-g03}
As an authorized application reviewer, I want to inspect evidence and record a decision.
- Only authorized reviewers can access application evidence and notes.
- Approve/reject/request-more-information requires a reason and is audited.
- Applicant sees status and applicant-facing feedback only.
- Tests: access denial, each decision transition, audit and visibility separation.

#### US-G04 — Accept team membership and onboard member {#us-g04}
As an approved applicant, I want to understand my new responsibilities and access.
- Approval grants organizational membership and maximum applicable benefit cap.
- Capabilities are granted explicitly; no blanket access to all privileged actions.
- Onboarding checklist shows only actions permitted by assigned capabilities.
- Tests: approval, benefit cap, capability grants, unauthorized privileged operation.

#### US-G05 — Manage team membership {#us-g05}
As an authorized team administrator, I want to suspend, revoke, or change team membership/capabilities.
- Every change requires authorization, reason, and audit record.
- Removing team membership does not erase contribution history/reputation.
- Benefit recalculation follows central Benefits Engine policy.
- Tests: permission, state transition, audit, entitlement recalculation.

#### US-G06 — Work in a capability-scoped team workspace {#us-g06}
As a team member, I want a workspace that shows only tasks/actions I am authorized to perform.
- Guide author/reviewer/publisher, application reviewer, reputation reviewer, and moderator capabilities are independently checked.
- Unauthorized actions are hidden or disabled with explanation and rejected by use case.
- Empty queues explain that there is no assigned work; errors allow retry.
- Tests: capability matrix for UI and application operations; empty/error queue states.

### EPIC H — Reputation, moderation, and safety

#### US-H01 — Understand contribution progress {#us-h01}
As a member, I want to see contribution progress and engagement level when configured.
- Progress derives from accepted contribution policy, not self-declared expertise.
- No numeric threshold/score is displayed until configured.
- Team membership caps benefits but does not erase history or block contributions.
- Tests: calculation contract, unknown configuration, cap behavior.

#### US-H02 — Report content {#us-h02}
As a member, I want to report harmful or rule-breaking content with a reason.
- Report is private from the reported member; duplicate/report spam rules are applied.
- A report creates a review item, not an automatic penalty.
- Tests: report validation, deduplication/rate limit, privacy, queue creation.

#### US-H03 — Review reports and moderate content {#us-h03}
As an authorized moderator, I want to inspect reports and apply proportionate actions.
- Only authorized human reviewers decide; automated feedback/downvotes never issue reputation penalties.
- Actions require policy reason/evidence and create audit records.
- Content author receives appropriate notice and appeal path where policy supports it.
- Tests: role/capability enforcement, decision audit, no automated penalty, notice/appeal.

#### US-H04 — Review reputation decisions {#us-h04}
As an authorized reputation reviewer, I want to issue or reverse reputation penalties after manual review.
- Evidence, reason, reviewer, timestamp, and decision are recorded.
- Disagreement or negative feedback alone is insufficient grounds.
- Reversal restores the appropriate prior state and is audited.
- Tests: evidence requirement, permission, penalty/reversal, no automatic decrement.

### EPIC I — Benefits, coaching, and store

#### US-I01 — View benefits and progress {#us-i01}
As a member, I want a transparent view of current entitlements and how they are earned.
- Benefits Engine is the source of entitlements; UI does not compute discounts.
- Unconfigured/locked/available/expired states are explicit.
- Team membership receives highest applicable benefit cap without granting unrelated capabilities.
- Tests: entitlement adapter mapping, cap, empty/unconfigured state.

#### US-I02 — Discover coaching {#us-i02}
As a member, I want to explore personalized coaching options.
- Offerings and availability come from coaching provider.
- Eligibility/benefit is shown from Benefits Engine.
- Empty/unavailable state is honest; no unconfirmed booking.
- Tests: offering list, entitlement display, empty/error.

#### US-I03 — Request or book coaching {#us-i03}
As an eligible member, I want to request a session or plan.
- Request captures purpose, role/hero, availability, and relevant context.
- Booking status comes from provider; cancellation/reschedule follows explicit policy.
- mock adapter labels simulated booking and does not claim external confirmation.
- Tests: validation, eligibility, status transitions, provider failures.

#### US-I04 — Browse Store products {#us-i04}
As a member, I want to browse products and see accurate pricing/availability.
- Product details, price, stock, and discount are provider-sourced.
- Unknown values are shown as unavailable, never invented.
- Tests: catalogue, unavailable price/stock, loading/empty/error.

#### US-I05 — Place and track an order {#us-i05}
As a member, I want to place an order and track its actual status.
- Checkout validates selected product/quantity and shows final price before confirmation.
- Payment, order, and fulfillment statuses are separate.
- mock payment is explicitly simulated; failed/unknown result never appears as success.
- Tests: order lifecycle, idempotency, payment failure, fulfillment pending/failure.

### EPIC J — Notifications, preferences, and account controls

#### US-J01 — Receive and manage notifications {#us-j01}
As a member, I want relevant updates for replies, accepted answers, follows, guide updates, application decisions, and orders.
- Header notification popover shows an unread badge, All/Unread filters, persistent mark-read and mark-all-read, and navigates to the relevant destination when an item is opened.
- Empty state, skeleton loading, retryable errors, and unavailable delivery channels are explicit. In-app is the only configured channel; `/notifications` is a route alias, not a separate page.
- Tests: event-to-notification mapping, read state, member isolation.

#### US-J02 — Manage preferences {#us-j02}
As a member, I want to control language, theme, and notification preferences.
- Arabic/RTL and Light/Dark/System persist and restore. English/LTR locale switching is deferred and unavailable in this application.
- Unsupported preference is not shown as working.
- Tests: preference persistence, route preservation, layout direction, contrast/accessibility.

#### US-J03 — Manage privacy and account {#us-j03}
As a member, I want to control public profile visibility and request account closure.
- Private fields remain private regardless of route manipulation.
- Destructive actions require confirmation and explain consequences.
- Account closure behavior is explicit and auditable.
- Tests: privacy boundaries, confirmation, data access after closure.

## 5. Shared acceptance-state matrix

Every list and detail feature must cover applicable states:

| State | Expected behavior | Minimum test |
|---|---|---|
| Initial loading | Skeleton/progress; no false empty message | Adapter pending |
| Populated | Render valid data and actions | Fixture with multiple records |
| Empty first-use | Explain why empty and offer next action | Empty fixture |
| Empty filtered/following | Preserve active filter and offer reset/follow CTA | Zero-result fixture |
| Recoverable error | Explain failure and expose Retry | Adapter rejects then succeeds |
| Persistent error | Keep user input/context and explain next step | Adapter rejects repeatedly |
| Permission denied | No private data; clear access explanation | Unauthorized principal |
| Unauthenticated | Public read if allowed; gate protected action | Visitor fixture |
| Unavailable/unconfigured | No dead button or fabricated value | Capability absent |
| Pending | Show current status and next expected event | Pending workflow fixture |
| Success | Confirm actual state transition and next destination | Successful command |
| Conflict/stale state | Explain conflict and refresh/retry | Version mismatch fixture |
| Deleted/hidden/locked | Safe tombstone/denial without leaking private details | State fixture |

## 6. Mock adapter architecture

- Each bounded context owns application ports/interfaces; feature UI depends on application-facing contracts, not on mock fixture details.
- Provide deterministic mock adapters with seeded scenarios and controllable outcomes: success, empty, delayed/pending, recoverable error, permission denied, conflict, and partial data.
- Use a shared mock composition root to mount all mock adapters. UI must use the same application operations as future production adapters.
- Do not put domain decisions inside React components or mock adapters. Mock adapters persist state and simulate external boundaries; application/domain code validates and decides.
- Browser persistence is allowed for mock continuity, but wrap it behind a repository/session adapter and handle malformed storage.
- Provide test fixtures for distinct principals and data conditions: visitor, unverified member, new member, established member, content author, team member with guide-author capability only, reviewer, publisher, reputation reviewer, application reviewer, and administrator. Do not make every team member a superuser. These fixtures are test inputs, not selectable application accounts.
- Include deterministic media fixtures for image, video, mixed media, missing media, and failed media.
- Never silently switch from an adapter error to an empty list.

## 7. Story-to-test traceability

Use test naming convention `[US-XXNN] scenario`. Keep a traceability table in `docs/delivery/test-coverage.md` linking each story to:
1. Domain unit test(s), where domain invariants exist.
2. Application/use-case test(s), including authorization and adapter outcomes.
3. UI/component or route test(s), including relevant empty/loading/error states.
4. End-to-end journey test(s) for cross-screen critical paths.

A story is Done only when all applicable layers pass, the mock adapter is injected, acceptance criteria are met, and the implementation is reachable from the application shell. Do not mark stories done merely because a page exists.

## 8. Definition of Ready / Done

**Ready**
- Actor, goal, value, preconditions, main path, alternative paths, permission boundary, and acceptance criteria are documented.
- Domain terms and state transitions agree with the domain model.
- Open policy decisions are explicit; no guessed thresholds/prices/eligibility.

**Done**
- Tests are written first and fail for the expected reason.
- Domain/application behavior passes tests.
- UI implements the story and all relevant states.
- Deterministic mock adapter is mounted through composition root.
- Role/capability positive and negative cases are tested.
- Responsive Arabic RTL behavior and accessible interaction are checked. English/LTR parity is deferred, not a current Done gate.
- Story-to-test traceability is updated.
- Local typecheck, lint, test, and build are run; results are recorded honestly.


## 9. Explicitly blocked product decisions

These are intentional open decisions, not permission to invent a workflow in the application:

1. **Topic suggestions and governance (US-E01):** define who may approve, merge, rename, archive, or reject a suggestion; whether a dedicated `topic:manage` capability is required; how duplicate suggestions are consolidated; and who may submit. Until approved, do not grant topic governance to all moderators or administrators by implication.
2. **Moderation appeals (US-H02–H03):** define eligible appellants, appeal window, required evidence, independent reviewer requirements, appeal outcomes, and whether a decision is final. A reputation-decision reversal is not a substitute for a moderation appeal.
3. **English/LTR parity (US-A02, US-J02) — deferred:** do not expose a locale selector or treat English/LTR as current implementation work. When reactivated, translate all route/state copy and verify mixed-direction content, navigation, form errors, dialogs, media descriptions, and responsive behavior. The onboarding content-language preference is not an application locale switch.
4. **Benefits and reputation policy (US-H01, US-H04, US-I01):** approve contribution signals, thresholds, review cadence, caps, entitlements, discounts, and expiration before showing scores or amounts.
5. **External provider and backend contracts (US-B01–B04, US-C03, US-I02–I05, US-J01):** approve authentication/email, media storage, coaching scheduling, inventory, payment, fulfillment, and notification provider contracts. This application deliberately simulates local behavior only.

A journey may be implemented as a clearly labelled local simulation while these decisions remain open, but it must not imply production delivery, shared state, policy approval, or real-world completion.
