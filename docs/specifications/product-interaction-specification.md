# M4F Product Screen & Interaction Specification

**Status:** Accepted product interaction specification  
**Audience:** Product builder, designer, frontend implementer  
**Purpose:** Define required product journeys, screen responsibilities, available actions, states, and permission rules. This document is a functional product specification, not a low-fidelity UI implementation or a visual design. The running application is the modular implementation under `src/app` and `src/modules`; do not recreate a separate wireframe/prototype mode.

This document supersedes the earlier route-and-feature checklist. It describes layouts in text so they can be translated directly into components. Use the named regions and order as the default composition. Responsive behavior is specified per screen. If a state or value is not configured, show an explicit unavailable/coming-soon state; do not invent product policy or numeric benefits.

## 1. Global design and application frame

### 1.1 Direction, language, and visual system
- Arabic is the implemented default locale and uses RTL throughout the current application.
- English/LTR remains a product goal but is explicitly deferred by the product owner. There is no locale selector; do not add one or count English parity as current implementation.
- Theme control offers Light, Dark, and System. Accent presets are Lime, Ocean, Violet, and Rose. Preferences persist in the current browser profile.
- The shared visual system uses semantic theme roles, larger reading typography, stronger muted-text contrast, visible focus, reduced-motion support, forced-colors support, and shared loading/skeleton states.
- Use semantic status labels/icons in addition to color. Do not assign meaning through color alone.
- Provide accessible labels, validation messages, keyboard focus, and adequate touch targets. Runtime accessibility has not yet been fully audited.


### 1.2 Desktop shell
The current shell is a unified workspace for visitor and demo-member personas:
1. Header: M4F mark, Explore search entry, shared demo actor switcher, notification popover, and profile/sign-in entry.
2. Main navigation: Community, Explore, Saved, Guides, Benefits, Coaching, Store, and Team.
3. Main content region with route-level loading/error states and a navigation progress/skeleton overlay.
4. Contextual right-side information rail on wide layouts.
5. Skip-to-content link and keyboard-accessible shared navigation.

There is no separate public/authenticated shell. Protected actions are gated within feature journeys. The actor switcher is a development simulation, not authentication.

**Responsive behavior:** the workspace uses a responsive horizontal destination rail on smaller screens. The earlier proposed mobile bottom-navigation layout is not the current implementation.


### 1.3 Shared page patterns
- **Page header:** title, one-line purpose, optional breadcrumbs, primary CTA.
- **Tabs:** horizontally scrollable on narrow screens; selected state is explicit.
- **Filter row:** search/filter controls above results; active filters appear as removable chips; provide Clear all.
- **List state:** loading skeleton, populated list, empty state with a useful next action, recoverable error with Retry.
- **Form:** grouped sections, persistent values after validation failure, inline field errors, clear required/optional labels, submit progress, success destination.
- **Destructive confirmation:** explain what will be affected; Cancel and explicit confirm.
- **Permission denied:** explain that the current account lacks access; do not expose private content or controls.
- **Unavailable feature:** clearly label as unavailable; do not show a dead interactive control.
- **Demo simulation:** identify simulated email delivery, game verification, booking, payment, fulfilment, or notifications in the UI.

### 1.4 Shared reusable components
ApplicationHeader, MobileBottomNav, PageHeader, Breadcrumbs, Tabs, SearchInput, FilterBar, TopicChip, TopicPicker, HeroChip, RoleChip, MemberIdentity, TeamMemberBadge, Avatar, PostCard, GuideCard, BenefitCard, ProgressSummary, StatusBadge, EmptyState, ErrorState, LoadingSkeleton, FormField, PasswordField, VerificationCodeInput, FileOrLinkEvidenceInput, ConfirmationDialog, Toast/InlineNotice, Pagination/LoadMore, ReportDialog, and ActivityTimeline.

### 1.5 Shared content rules
- Team badge appears only for active approved M4F Expert Team Members. A badge never implies every team permission.
- Show expertise claims as self-described unless a configured review process has explicitly approved them. Do not invent a separate public “Verified Expert” role.
- Community posts and official guides are visually distinct. Only published Official Guides carry the official guide treatment.
- Topics are canonical selectable entities, not arbitrary free-form hashtags. Display localized topic names.
- Community feedback is a signal, never an automatic reputation verdict.
- Store and Coaching display entitlements/prices returned by their owning service. The UI does not calculate discounts from reputation.
- Never display made-up rank, player verification, benefit amount, reputation score, coaching availability, stock, payment status, or order completion.

## 2. Public entry, authentication, and account lifecycle

### 2.1 Registration — `/register`
- Public shell; centered narrow form panel.
- Title and short explanation.
- Fields in order: display name, email, password, confirm password, terms/privacy acceptance checkbox.
- Optional referral code appears only when referral program is enabled.
- Primary Create account button; secondary Sign in link.
- Password requirements shown before submission, not only after error.
- Inline validation for required fields, invalid email, password mismatch/weakness, unavailable display name/email, and terms not accepted.
- Submit state disables duplicate submission.
- Success routes to /verify and shows masked email.
- Do not request MLBB ID, rank, heroes, or team application details here.

### 2.2 Contact verification — `/verify`
- Public shell with progress indicator “Account setup”.
- Message: verification code sent to masked email; explicitly label delivery as simulated in the initial implementation.
- Six-digit code input (or one accessible code field), Verify button, resend action with visible cooldown, Change email link.
- Invalid/expired code remains on page with explanation and retry.
- Resend shows confirmation and restarts cooldown.
- Successful verification activates account and routes to /onboarding.
- “Use demo code” may appear only in clearly marked development/demo mode.

### 2.3 Sign in — `/login`
- Centered form panel: email, password, show/hide password, remember-me only if supported, Sign in.
- Links: Forgot password, Create account.
- Inline invalid credentials; generic account/security response where account existence must not be revealed; rate-limited/temporarily locked state; loading state.
- Success routes to originally requested destination or Feed.
- Do not show social login buttons unless implemented.

### 2.4 Forgot password — `/forgot-password`
- Single email field, Send reset link, Back to sign in.
- Confirmation is neutral and does not reveal whether an account exists.
- Prototype explicitly labels email sending as simulated.

### 2.5 Reset password — part of `/forgot-password` (no separate route)
- New password and confirmation fields; password rules; Reset password.
- Invalid/expired token state with CTA to request another link.
- Success confirmation and Go to sign in.

## 3. First-run onboarding and profile

### 3.1 Onboarding frame — `/onboarding`
- Authenticated, full-width focused setup layout without the full content navigation competing for attention.
- Top: M4F mark, “Set up your player profile”, step count/progress, Exit and resume-later action.
- Main: one step card; Back and Continue at bottom; Save progress automatically after each successful step.
- Side panel on desktop: preview of profile completeness and explanation that optional answers can be changed later.
- Mobile: single column; sticky bottom Back/Continue controls.
- Re-entry resumes at the last incomplete step. Completed steps can be revisited.

**Step 1 — Player identity**
- Display name (pre-filled from registration), avatar picker (optional), short bio (optional), preferred language.
- Visibility helper explains what appears on public profile.
- Continue validates display name.

**Step 2 — MLBB player profile**
- Player ID and server/zone fields; main roles multi-select; main heroes multi-select; current rank optional.
- Link status shown as Not linked / Linked / Verification pending / Verified only when provider state exists.
- If the initial implementation only captures text, label it “Self-reported — not verified”.
- Skip is allowed unless a later feature explicitly requires game linkage.

**Step 3 — Goals and interests**
- Select goals: improve mechanics, learn heroes, drafting, macro/rotation, team play, find coaching, share knowledge.
- Select topics, roles, and heroes to follow. Searchable grouped picker.
- Show selected chips and selection count; allow clear/remove.
- Explain these choices tune initial discovery and do not affect reputation or benefits.

**Step 4 — Experience (optional)**
- Self-described experience/rank, preferred roles, confidence areas.
- Explicit notice: self-reported experience is not official expertise approval and does not grant team membership or special benefits.
- Skip allowed.

**Step 5 — Review**
- Summary cards for identity, game profile, goals/follows, experience.
- Edit link on each card returns to that step.
- Finish setup → Feed.
- If optional details were skipped, show them as “Not added”, not as errors.

### 3.2 Welcome panel — first visit to Feed
- Non-blocking welcome card at top of feed with greeting and three suggested next actions: Follow topics, Explore official guides, Create a post.
- Dismiss action; dismissal persists.
- Never force a post, purchase, coaching request, or team application.

### 3.3 Own profile — `/profile`
- Profile header: avatar, display name, optional bio, team badge if active, edit profile action.
- Player identity row: game ID/server and linkage/verification state only if available; roles/heroes.
- Progress summary: engagement level and progress to next level only if configured; contribution/reputation summary only if policy defines display.
- Benefits summary card with View benefits.
- Tabs: Posts; Answers & contributions; Saved guides; Activity.
- Empty states per tab with relevant CTA.
- Team application status card appears only when an application exists.
- Mobile: header and summary stacked; tabs horizontally scroll.

### 3.4 Public member profile — `/members/:memberId`
- Same public header and public identity details.
- No Edit button; no private account details, email, application evidence, or reviewer notes.
- Tabs show public posts/contributions and public activity only.
- Message/contact action only if a real messaging feature is implemented; otherwise omit.

### 3.5 Edit profile — `/profile` surface
- Form grouped into Profile (name/avatar/bio), MLBB profile (ID/server/link status), Roles & heroes, Interests & followed topics.
- Save and Cancel actions; unsaved-change confirmation on navigation.
- Show verification state read-only if provider-controlled.
- Explain changes to interests affect discovery, not historical reputation.

## 4. Community and topic discovery

### 4.1 Community feed — `/` (legacy `/community` redirects)
**Desktop**
- Page header “Community” and Create post primary CTA.
- Main column: tabs For You / Following / Latest.
- Filter chips: All, Funny/Memes, Gameplay, Highlights, Guides & Tips, General. Intent filters (Questions, Discussions, Analysis requests, Analysis shares) are additional filters, not replacements for content categories.\n- The feed is a gaming social network, not a text-only knowledge forum. Visual media is a first-class part of the feed; show image/video previews prominently with creator identity, caption, reactions, comments, and topic context.\n- A post has two independent classifications: **intent** (general, question, discussion, analysis request, analysis share) and **content type** (funny/meme, gameplay, highlight, guide/tip, general). A gameplay post may be a question; a funny post may contain an image or video. Do not conflate these fields.
- Post composer teaser at top (“Share something with the community…”).
- Feed list of PostCards.
- Right rail: followed topics, suggested topics, popular/recent official guides.

**Mobile**
- Page header and compact Create post action.
- Tabs horizontally scroll; filters in horizontal chips or filter sheet.
- Composer teaser, then feed. Right-rail content moves to a “Discover” section, not lost.

**PostCard anatomy**
1. Author avatar/name/team badge and timestamp; overflow menu.
2. Intent label (Question, Discussion, Analysis request, etc.).
3. Title where applicable, body excerpt/full text according to card design.
4. Media preview with safe aspect ratio; media can be an image or video and should be visually prominent rather than hidden behind a text-first card.
5. Canonical topic chips.
6. Conditional response status and counts only for eligible posts.
7. Actions: React, Comment/Answers count, Save, Share.
8. If content is edited, show edited marker.

**Feed tabs**
- For You: explainable initial ranking from onboarding interests/followed topics and recency.
- Following: content from followed topics/members, with clear empty state and Follow topics CTA.
- Latest: chronological.
- No “AI-powered” claim until such ranking exists.

**States:** first-use empty feed; no followed content; no filter results; loading; retryable error; signed-out visitor preview with interaction gates.

### 4.2 Create post — composer within `/`
- Page header “Create a post”; Back to feed.
- Form panel:
  1. Intent selector cards: General post, Question, Discussion, Request analysis, Share analysis. Each includes one-line explanation.
  2. Title field appears and is required for Question; optional title for other intents.
  3. Body rich-text/plain-text editor with character guidance.
  4. Add media control for images and videos. Initial implementation may accept media URLs only and must label that limitation; do not imply managed uploads or video processing exist.
  5. Topic picker with searchable categories (Heroes, Roles, Game concepts, Strategies); selected topics as removable chips.
  6. Visibility control only if more than public visibility is implemented; otherwise display Public label.
  7. Conditional response explanation: Question supports answers and accepted answer; Request analysis invites analysis contributions but has no accepted-answer mechanic. Other intents show no response-status control.
- Right help panel on desktop: posting guidance, topic selection explanation, community rules.
- Actions: Publish post (primary), Cancel (secondary).
- Validation: body or valid media required; title required for Question; at least one topic required for Question and Request analysis. Preserve entered data after errors.
- Success routes to post detail and displays confirmation.

### 4.3 Post detail — `/posts/:postId`
- Breadcrumb Community / Post.
- Main column begins with full PostCard content (no truncation), author, topics, media, timestamp, edit marker, overflow actions.
- Context panel shows related topics and related published guides.
- Response section depends on intent:

**Question detail**
- Status banner: Open / Answered / Resolved.
- Answer composer for signed-in members.
- Answers listed separately from comments; each answer has author, body, timestamp, reactions, and comments if supported.
- Question author sees “Accept answer” on each answer; accepted answer is visually highlighted.
- Author/moderator status controls: Resolve and Reopen. Resolve requires an accepted answer. Reopen clears accepted answer in prototype and returns to Open.
- Other members cannot accept or resolve.

**Analysis request detail**
- Status banner: Open for analysis / Analysis received / Concluded.
- Analysis contribution composer/list (may use structured contribution cards; do not label ordinary comments as accepted answers).
- Author can mark Analysis received only when at least one qualifying analysis contribution exists; then Conclude. Author can Reopen.
- No accepted-answer control.

**General/discussion/analysis-share detail**
- Comments thread and comment composer only. No response-status banner or answer acceptance.
- Reactions and reply counts.

**Shared controls**
- React/unreact, save/unsave, copy link/share, report with reason, edit/delete own content.
- Delete uses confirmation; moderation status is separate from response status.
- Empty answer/comment states explain how to contribute.
- Deleted, hidden, locked, or inaccessible content has explicit state.

### 4.4 Topic directory — Topics tab within `/explore`
- Page header “Explore topics”; search field.
- Category cards/sections: Heroes, Roles, Game concepts, Strategies.
- Each topic item shows localized name, brief description, content count only if available, Follow/Following button.
- Suggested topics section based on onboarding interests.
- Suggest a topic CTA opens request dialog/form.
- Empty search state with clear search.

### 4.5 Topic detail — `/topics/:slug`
- Topic header: localized name, category, description, Follow/Following.
- Related topics row.
- Tabs: Posts, Questions, Official guides.
- Filters: Latest; Unanswered available only in Questions; Analysis requested available where relevant.
- Feed cards reuse PostCard and GuideCard.
- Topic suggestion/correction action if allowed.
- If topic is archived/merged, show destination topic notice.

### 4.6 Search — tabs within `/explore`
- Global search field with query preserved.
- Tabs All, Posts, Topics, Guides, Members.
- Filter panel changes by tab: intent/topic for posts; hero/role/patch for guides; category for topics.
- Results grouped in All view with “See all” per group.
- Search result cards show enough context to identify relevance.
- Empty state suggests alternate terms and topic browsing.
- No results should not fabricate recommendations.

### 4.7 Saved content
- Accessible from profile menu/profile tab at `/profile/saved`.
- Tabs Posts and Guides.
- Remove saved item action; empty states link to Feed or Guides.
- Saving is private; do not expose a member’s saved list publicly.

## 5. Official M4F Guides

### 5.1 Guide library — `/guides`
- Page header “Official M4F Guides” with short description that guides are maintained by the M4F Expert Team.
- Search field.
- Featured/recommended guides row only when configured.
- Filter row: Category, Hero, Role, Patch/version, Review status (public users see current/outdated only).
- Category navigation: Heroes, Roles, Drafting, Strategies, Fundamentals.
- Guide cards show title, summary, hero/topic chips, patch compatibility, author attribution, reviewer attribution where appropriate, last-reviewed date, and outdated/review-needed notice.
- Public visitor can read published guides; Save prompts sign-in.
- Empty state offers topic browse and Request a guide.

### 5.2 Guide detail — reader dialog within `/guides`
- Breadcrumb Guides / Category.
- Header: title, summary, topic/hero/role chips, author and reviewer attribution, patch/version, published/last-reviewed date.
- If outdated/review-needed: visible caution banner explaining that game balance may have changed; do not imply guide is false.
- Main article body: table of contents on desktop; structured sections with headings, text, images/media, build/draft examples, and references.
- Side rail: related guides, related topics, relevant community questions/discussions.
- Actions: Save guide, Share, Report issue, Suggest correction.
- Revision history expandable section; show current published revision by default.
- Visitors may read; gated actions route to authentication.
- Archived/unpublished guide route shows unavailable message, not draft content.

### 5.3 Request a guide — request surface within `/guides`
- Form: topic/hero/role, what the player wants explained, optional context and evidence/reference link.
- Submit request; confirmation includes request reference/status if supported.
- User can view own requests from profile activity.
- Request does not grant authoring permissions.

### 5.4 Suggest guide correction — governed flow not yet established
- Accessible from Guide detail.
- Dialog/form: section affected, correction/suggestion, optional evidence link.
- Submit and confirmation.
- User cannot directly edit published guide.

### 5.5 Team guide workspace — authorized surface within `/guides`
- Permission-gated Team shell with side navigation: Overview, Guide drafts, Review queue (review permission), Community review (moderation permission), Applications (application-review permission), Members/settings (admin permission).
- Main page tabs: My drafts, In review, Published, Review needed, Archived.
- Table/list rows: title, author, status, patch, updated date, assigned reviewer, row actions.
- Primary action “New guide” only for guide-author permission.
- Unauthorized user sees Permission denied.

### 5.6 Guide editor — authorized workspace surface within `/guides`
- Header: New guide/Edit guide, status, Save draft.
- Form sections:
  1. Title and summary.
  2. Category.
  3. Hero/role/topic associations using canonical pickers.
  4. Patch/version compatibility and review date.
  5. Structured content builder: reorderable sections, heading, body, media/reference fields.
  6. References and supporting links.
  7. Preview.
- Sticky footer: Save draft; Submit for review. Published guide edits create a new revision, not silent overwrite.
- Validation highlights missing title/category/topics/required sections.
- Editor autosave status only if autosave actually exists.

### 5.7 Guide review screen — authorized workspace surface within `/guides`
- Two-column desktop: guide preview/content on left; review panel on right.
- Review panel: metadata, revision summary, author, patch, checklist, reviewer comments.
- Actions: Request changes (requires comment), Approve & publish (confirmation), Reject (requires reason).
- Review decision and actor/time are recorded.
- Author sees requested changes and can submit a revised draft.
- Only users with guide-review permission see decision controls.

## 6. Benefits and progression

### 6.1 Benefits overview — `/benefits`
- Page header “Your benefits”; explanation that benefits are resolved centrally across M4F.
- Top summary card: current source(s) of eligibility (engagement level, team membership), current level, progress to next level if configured.
- Benefits grouped into cards/sections: Store, Coaching, Community/Platform, Tools (only show categories actually configured).
- Each benefit card shows: benefit name, plain-language description, current value/limit if configured, eligibility state, expiry/usage if applicable, and “Why you have this” explanation.
- Team members see “M4F Expert Team Member benefits” as a grant source and maximum applicable entitlements. Do not imply additional progression raises benefits beyond cap.
- Unconfigured categories are omitted or shown as “Not available yet”; no invented discounts, allowances, or quotas.
- CTA links to relevant service (Store/Coaching) only when available.

### 6.2 Progression detail — Benefits page surface
- Progress summary and next configured milestone.
- Explanation of contribution-based progression; list eligible contribution history only if policy supports it.
- Separate labels for Expertise, Reputation, Engagement level, and Team membership.
- Clear note: expertise alone does not increase contribution reputation; popularity/negative feedback do not automatically change reputation.
- If a manual moderation decision affected reputation, show decision summary and reason only to the affected member; appeal control only if appeal process is configured.
- No public leaderboard unless explicitly approved as a product feature.

### 6.3 Benefit usage detail
- From a benefit card, show usage/expiry/eligibility details and where it can be redeemed.
- If no usage data exists, state “Usage tracking is simulated/not connected” rather than showing fabricated history.

## 7. Coaching

### 7.1 Coaching discovery — `/coaching`
- Page header: “Personal coaching” and concise explanation that this is personalized tutoring, not a generic course catalogue.
- Intro banner describing available coaching formats only when configured.
- Filter row: role, hero, topic, language, coach/provider, availability.
- Offering cards show coach/team identity, focus areas, format, duration, availability summary, price only when configured, and applicable benefit label if returned by Benefits.
- CTA View details.
- Empty state: no current offerings; link to request interest/notify only if that feature exists.

### 7.2 Coaching offering detail — Coaching page surface
- Header: offering title, coach/provider identity, focus tags.
- Main column: learning objective, who it suits, session format, duration, language, what learner should prepare.
- Side card: availability/booking options, price/benefit resolution, Request session CTA.
- Do not show booking CTA if provider is unavailable or offering inactive.
- Benefits are displayed as resolved by Benefits service, not calculated in UI.

### 7.3 Request coaching — request flow within `/coaching`
- Step form:
  1. Goal and current challenge.
  2. Role/hero/topic focus.
  3. Preferred slot only if scheduling data exists.
  4. Additional notes.
  5. Review request: provider, format, duration, price, benefit applied.
- Submit request; confirmation shows Pending/Requested, not Booked unless a booking is actually confirmed.
- Payment is separate and clearly simulated if shown.

### 7.4 My coaching — request/session views within `/coaching`
- Tabs: Requests, Upcoming, Completed, Cancelled.
- Rows/cards show provider, focus, scheduled time if confirmed, status, next action.
- Detail page shows request/session history.
- Cancel/reschedule controls appear only when supported by policy and state.
- Empty states link to discovery.

## 8. Store and orders

### 8.1 Store home — `/store`
- Page header “M4F Store”; search; category navigation; supported game/service categories only.
- Product grid cards: product name, denomination/description, availability, price from Store service, benefit-applied indicator where confirmed.
- Filters: category, availability, denomination range only if useful/configured.
- Side/top notice explains eligible benefits are applied at review/checkout; do not calculate in frontend.
- Empty/error states with retry or clear filters.

### 8.2 Product detail — Store page surface
- Product title, description, denomination/options, availability, service-provided price.
- Required recipient fields explained before adding to order (for example player ID/server when required).
- Benefit summary from Benefits/Store quote.
- Quantity control only if product rules permit.
- CTA Continue/Buy now.
- Unavailable product has disabled purchase action and explanation.

### 8.3 Quote acceptance/payment simulation — Store page surface
**Step 1: Recipient**
- Enter required game recipient/account fields.
- Inline format validation and clear reminder to verify recipient details.

**Step 2: Review**
- Product, recipient, quantity, subtotal, applied benefit, final quoted amount, terms.
- Price and benefit values come from Store/Benefits response. Show quote expiry if provided.

**Step 3: Confirm**
- Explicit confirmation of recipient and order details.
- Place order button; duplicate submission prevented.

**Step 4: Payment**
- Payment method list only for configured methods.
- Prototype payment simulation clearly labelled. Never claim real money was charged.
- Show Pending/Failed/Cancelled states and retry only when allowed.

**Step 5: Result**
- Order reference, current state, product/recipient summary, next expected step.
- “Go to order” and “Back to Store”.
- Do not show Completed until fulfilment state confirms it.

### 8.4 Order history — Store page surface
- Tabs/filters: All, Pending, Processing, Completed, Failed/Cancelled, Refunded where supported.
- Order rows: reference, date, product, amount, status.
- Search by order reference if supported.
- Empty state links to Store.

### 8.5 Order detail — detail panel within `/store`
- Status timeline: Created → Payment → Fulfilment → Completed or terminal failure/refund path as applicable.
- Order summary and recipient details (masked where appropriate).
- Payment/fulfilment events visible to customer in safe language.
- Support/report issue action only if support workflow exists.
- No internal distributor credentials, cost, treasury, or staff-only notes.

## 9. Team application, membership, and governance

### 9.1 Team information — `/team` (public information view)
- Public shell for visitors/members without active team membership.
- Intro: what the M4F Expert Team does, expectations, responsibilities, collaboration areas, and membership benefits.
- Explain criteria: expertise and evidence make an applicant eligible for consideration; acceptance is manual and not guaranteed.
- Areas of contribution cards: official guides, coaching, content review, community support, knowledge curation (only roles actually needed).
- CTA Apply to join when applications are open and member is eligible; otherwise show application closed or eligibility guidance.
- Existing applicant sees View application status instead of Apply.

### 9.2 Team application — surface within `/team`
- Stepper form with Save draft, Back, Continue:
  1. Motivation and why the applicant wants to contribute.
  2. Expertise areas: roles, heroes, game concepts.
  3. Experience and evidence: links/examples, relevant history, optional attachments only if upload exists.
  4. M4F contributions: existing posts/guides/helpful activity where available.
  5. Intended team contribution: guides, coaching, review, community support; availability.
  6. Declaration: accuracy, code of conduct, consent.
- Side panel: application expectations and privacy note; evidence is visible only to authorized reviewers.
- Submit review screen shows all answers and Edit links.
- Submit confirmation routes to application status.
- Duplicate active application prevented.

### 9.3 Application status — applicant surface within `/team`
- Header “Your team application”.
- Status timeline: Draft, Submitted, Under review, Needs information, Approved, Rejected.
- Main card: current status, submitted/updated date, applicant-facing explanation, next action.
- Needs information state shows reviewer request and response form with deadline only if configured.
- Rejected state shows applicant-facing reason/reapplication guidance only if supplied; private reviewer notes never shown.
- Approved state links to Team onboarding.
- No reviewer decision controls on applicant view.

### 9.4 Reviewer application queue — reviewer surface within `/team`
- Permission-gated.
- Filters: Submitted, Under review, Needs information, Approved, Rejected.
- Table rows: applicant, expertise areas, submission date, status, assigned reviewer.
- Search/sort; opening a row enters review detail.
- No public access.

### 9.5 Application review detail — per-record surface within `/team`
- Applicant profile and submitted evidence in main column.
- Review panel: checklist against configured criteria, internal notes, request-more-information, approve, reject.
- Approve/reject requires confirmation and rationale; request information requires applicant-facing question.
- Show audit history of status changes, reviewer, and timestamp.
- Keep internal notes distinct from applicant-visible feedback.
- Only assigned/authorized reviewers see controls.

### 9.6 Approved member onboarding — conduct acceptance within `/team`
- Welcome panel confirming approved active membership only after activation.
- Display assigned team role/permissions and responsibilities.
- Code of conduct and team expectations acceptance.
- Select contribution areas/preferences; explain assigned permissions cannot be self-granted.
- Guide workflow orientation and link to Team workspace.
- Team benefits shown after membership activation according to Benefits result.
- If approval exists but activation steps remain, show Pending activation, not active team badge.

### 9.7 Team workspace — capability-scoped surfaces within `/team`
- Team shell with left sidebar on desktop; mobile uses menu.
- Overview dashboard: assigned tasks, guide drafts/reviews, community cases, applications only when permitted.
- Work queues show count only when available.
- Navigation items are permission-scoped:
  - Guides: author/review/publish permissions.
  - Community review: authorized moderation reviewers.
  - Applications: application reviewers.
  - Members & permissions: administrators only.
  - Team settings: designated administrators.
- Each queue has filters, empty/loading/error states, and detail navigation.
- Team membership alone does not automatically grant every queue permission.

### 9.8 Community review case — moderation queue within `/team`
- Content and surrounding context on left; report/feedback signals and review history on right.
- Signals are evidence for review, not a verdict.
- Reviewer actions: dismiss/no action, request clarification, apply configured moderation action, reputation penalty only if explicitly authorized and policy allows.
- Penalty action requires reason and confirmation; audit reviewer, time, decision, reason.
- Disagreement, controversial opinion, criticism, or negative reaction alone is not a violation.
- No automatic penalty from reports/downvotes/reactions.

## 10. Notifications

### 10.1 In-app notifications popover — application header
- Notifications are opened from the header icon; there is no separate notification-center page.
- The trigger shows the current unread count and exposes an accessible popover/dialog.
- Filters: All and Unread. Include Mark all as read and per-item Mark as read.
- Each row shows type, concise message, timestamp, read state, and a relevant destination.
- Clicking a row marks it read and navigates to the destination.
- Empty states distinguish no notifications from no unread notifications; loading uses skeleton rows and recoverable failures expose Retry.
- Only in-app delivery is implemented. Do not show email/push controls or imply external delivery.
- The legacy `/notifications` URL redirects to the Community feed.

### 10.2 Notification preferences — Profile settings surface (`/profile`)
- Group toggles by event category and delivery channel.
- Show only channels actually supported; if only in-app exists, do not show email/push controls as active.
- Save state and explain when changes take effect.

## 11. Settings and account management

### 11.1 Settings layout (conceptual; current surface is `/profile`)
- The current prototype groups profile, privacy, theme/accent, and notification-preference controls within the Profile screen.
- There is no separate settings index, desktop settings navigation, or dedicated `/settings/*` route family.

### 11.2 Account & security — Profile surface
- Sign out action is available from the Profile screen.
- Registration, verification, sign-in, and password recovery are separate local demo flows under `/register`, `/verify`, `/login`, and `/forgot-password`.
- The Profile screen does not expose email/password management or active-session/device management. No secure server session exists.

### 11.3 Preferences — Profile surface
- Theme selector: Light/Dark/System.
- Accent selector: Lime, Ocean, Violet, Rose.
- Per-kind notification preferences (replies, accepted answers, guide updates, team applications, Store updates, and system messages).
- English/Arabic locale switching is deferred; do not expose a language selector.
- Preferences persist in the current browser profile and must show save/restore failures honestly.

### 11.4 Privacy — Profile surface
- Public/private profile visibility.
- Independent visibility controls for self-reported Player ID and rank.
- Explain that game identity fields are self-reported and not externally verified.

### 11.5 Connected accounts — Deferred surface
- MLBB account card with linked/unlinked/verification state.
- Link/unlink controls only if integration exists.
- If the initial implementation uses self-reported player ID, label as unverified and do not show a fake verification badge.

### 11.6 Account deletion — Local demo data closure
- The Profile screen provides an explicit confirmation phrase before clearing M4F-prefixed browser-local account data.
- Explain that this does not delete a server-side account or data on other devices; no server account exists in this prototype.

## 12. Cross-screen states and behavior matrix

| Concern | Required UI behavior |
|---|---|
| Loading | Skeletons preserve expected layout; prevent duplicate submit |
| Empty | Explain why empty and offer a relevant next action |
| Error | Human-readable message, Retry where safe; preserve form data |
| Validation | Inline field error plus summary for long forms; focus first invalid field |
| Permission | Hide unauthorized data/actions and show permission-denied state on direct URL |
| Signed-out action | Preserve destination, request sign-in, return after authentication |
| Outdated guide | Caution banner with last-reviewed/patch context |
| Unanswered question | Status filter and visible Open/Answered/Resolved state |
| Analysis request | Own lifecycle; never show accepted-answer UI |
| Moderation | Separate content moderation state from response lifecycle |
| Benefits | Show resolved source/value; omit unconfigured values |
| External simulation | Persistent “Demo” label near the simulated action and result |
| Direction | Arabic RTL is implemented; English/LTR is deferred and no locale switch is exposed |
| Mobile | No hover-only actions; dialogs become sheets/pages; controls remain reachable |

## 13. Actual route inventory and access model

The table below reflects route files currently present under `src/app`. Some headings earlier in this document describe conceptual screens or steps inside a feature page/dialog; they are not separate routes unless listed here.

| Route | Current screen / behavior | Visitor | Demo member / scoped persona |
|---|---|---|---|
| `/` | Community feed and application landing | Public read | Feed and gated interactions |
| `/community` | Redirect to `/` | Redirect | Redirect |
| `/explore` | All, Posts, Topics, Guides, Members discovery tabs | Public results | Follow and member actions subject to gates |
| `/saved` | Saved posts and published guides | Sign-in/verification gate | Own saved library |
| `/topics/:slug` | Topic detail and related content | Public read | Follow/unfollow |
| `/posts/:postId` | Post detail, comments, Q&A/analysis, report actions | Public read where available | Author/member/moderator actions by lifecycle/capability |
| `/members/:memberId` | Public member profile | Public fields only | Public fields and authorized own-profile controls |
| `/register`, `/verify`, `/login`, `/forgot-password` | Local demo account lifecycle | Available | Account recovery/sign-in as applicable |
| `/onboarding` | Resumable profile setup | Sign-in/verification flow | Own onboarding |
| `/profile` | Own profile, privacy and preferences | Sign-in gate | Own profile/settings |
| `/guides` | Published library, reader dialog, requests and authorized guide workspace | Published reading | Save/request and capability-scoped author/reviewer/publisher actions |
| `/benefits` | Benefits/progression state | Visitor state as rendered | Own state; values currently unconfigured |
| `/coaching` | Offerings and request/session workflow | Browse | Member/provider actions by scenario |
| `/store` | Catalogue, quote/order/payment simulation and fulfillment | Browse | Member/manager actions by scenario |
| `/team` | Team information, applications, applicant/reviewer, roster, reputation and moderation surfaces | Public information / gated actions | Capability-scoped operations |
| `/notifications` | Redirect to `/`; actual notifications live in header popover | No separate page | Own in-app notifications |

Route-level names such as `/search`, `/topics` directory, `/settings/*`, `/reset-password`, `/team/apply`, `/team/workspace`, `/coaching/:slug`, and `/store/orders/:id` are not current route files. The corresponding flows, where implemented, are composed inside the feature routes above. Do not create links to those paths without an explicit route implementation.

**Authorization rule:** persona switching is a local development simulation. Hiding a control is not sufficient authorization; domain/application operations must enforce the relevant Principal/capability. No server-side authorization exists in this prototype.


## 14. Explicitly deferred or configuration-dependent
Do not design fake controls for:
- Exact reputation formula, level thresholds, discount values, coaching prices, quotas, or benefit caps.
- Automated recommendation ranking beyond explainable topic/recency rules.
- Real email/SMS delivery, push notifications, game-account verification, payment, distributor fulfilment, or coaching calendar integrations.
- Live chat/direct messaging, public leaderboards, social login, arbitrary private communities, or advanced media editing unless separately agreed.
- Any moderation penalty automation.

When a deferred capability is essential to a flow, show a clearly labelled demo simulation or an unavailable state. Do not imply production integration.

## 15. Builder implementation guidance

### 15.1 Original build sequence (historical, not a remaining-work plan)
The initial vertical-slice order was global shell and identity, Community/Discovery, response lifecycles, Guides, Team, Benefits, Coaching, Store, then Notifications/settings. Most of these journey groups now have connected browser-local demo paths. Current implementation detail and remaining gaps are tracked in [Current Prototype Baseline](../delivery/current-prototype-baseline.md) and [Next Work](https://github.com/lawaty/M4F/blob/main/NEXT.md). Benefits remains unconfigured; do not treat the original phrase “configured demo entitlements” as current behavior.

### 15.2 Definition of done for each screen
- Layout follows the regions and order defined here.
- Primary and secondary actions have defined destinations and state transitions.
- Loading, empty, error, validation, and permission states are designed.
- Responsive desktop and mobile behavior is checked.
- Arabic RTL is the current direction. English/LTR parity remains deferred until explicitly reactivated.
- Domain rules are enforced outside presentation components.
- Demo-only integrations are visibly labelled.
- Tests cover important state transitions and authorization rules.
- Update this document when a product decision changes; do not silently invent a new flow.

### 15.3 Known product decisions not to invent
The following require later product configuration/decisions and are intentionally not specified numerically: contribution scoring/reputation formula, engagement thresholds, exact benefit values/limits, coaching packaging/pricing, team eligibility scoring/evidence thresholds, review SLAs, patch data source, and notification channels.

## 16. Current implementation mapping

The actual route-to-module mapping is:

| Route | Module / screen |
|---|---|
| `/` | `modules/community/ui/community-page.tsx` |
| `/community` | Redirect alias to `/` |
| `/explore` | `modules/discovery/ui/explore-page.tsx` |
| `/saved` | `modules/discovery/ui/saved-page.tsx` |
| `/topics/:slug` | `modules/discovery/ui/topic-detail-page.tsx` |
| `/posts/:postId` | `modules/community/ui/social-post-detail.tsx` |
| `/members/:memberId` | `modules/identity/ui/public-member-page.tsx` |
| `/register`, `/verify`, `/login`, `/forgot-password` | `modules/identity/ui/auth-pages.tsx` |
| `/onboarding` | `app/onboarding/page.tsx` composed with Identity workflow context |
| `/profile` | `modules/identity/ui/profile-page.tsx` |
| `/guides` | `modules/knowledge/ui/guides-page.tsx` |
| `/benefits` | `modules/benefits/ui/benefits-page.tsx` |
| `/coaching` | `modules/coaching/ui/coaching-page.tsx` |
| `/store` | `modules/store/ui/store-page.tsx` |
| `/team` | `modules/team/ui/team-page.tsx`, composed with Moderation surfaces |
| `/notifications` | Redirect alias to `/`; `modules/notifications/ui/notifications-popover.tsx` is mounted in the shared header |

The shared application shell is `platform/ui/workspace-shell.tsx`. Root composition is `app/layout.tsx`, which mounts `DataProvider`, `DemoWorkflowProvider`, and `WorkspaceShell`. Read-model fixtures/contracts live under `platform/data`; demo repository and workflow composition live under `platform/demo`.

The current implementation uses feature-scoped workflow contexts and browser-backed repositories behind injected BrowserStorage. See [UI Architecture](../architecture/ui-architecture.md) for ownership and dependency direction, and [Current Prototype Baseline](../delivery/current-prototype-baseline.md) for concrete behavior by journey.

The route mapping establishes where the current flows live; it does not imply every acceptance criterion is complete or runtime-verified. The local demo is not production identity, shared persistence, email, media hosting, payment, coaching booking, or fulfillment.
