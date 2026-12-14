# M4F Product Screen & Interaction Specification

**Status:** Accepted product interaction specification  
**Audience:** Product builder, designer, frontend implementer  
**Purpose:** Define required product journeys, screen responsibilities, available actions, states, and permission rules. This document is a functional product specification, not a low-fidelity UI implementation or a visual design. The running application is the modular implementation under `src/app` and `src/modules`; do not recreate a separate wireframe/application mode.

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
The application uses one responsive shell for visitors and authenticated members:
1. Header: M4F mark, Explore search entry, notification popover, and profile/sign-in entry. The current account is resolved through the identity adapter.
2. Main navigation: Community, Explore, Saved, Guides, Benefits, Coaching, Store, and Team.
3. Main content region with route-level loading/error states and a navigation progress/skeleton overlay.
4. Contextual right-side information rail on wide layouts.
5. Skip-to-content link and keyboard-accessible shared navigation.

There is no separate public/authenticated shell. Protected actions are gated within feature journeys and enforced by the application/domain authorization policy.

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
- **mock-adapter simulation:** identify simulated email delivery, game verification, booking, payment, fulfilment, or notifications in the UI.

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
- The mock verification adapter supplies a local code and the UI labels delivery as simulated; there is no separate mock mode.

### 2.3 Sign in — `/login`
- Centered form panel: email, password, show/hide password, remember-me only if supported, Sign in.
- Links: Forgot password, Create account.
- Inline invalid credentials; generic account/security response where account existence must not be revealed; rate-limited/temporarily locked state; loading state.
- Success routes to originally requested destination or Feed.
- Do not show social login buttons unless implemented.

### 2.4 Forgot password — `/forgot-password`
- Single email field, Send reset link, Back to sign in.
- Confirmation is neutral and does not reveal whether an account exists.
- Application explicitly labels email sending as simulated.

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
- Display name (pre-filled from registration), avatar picker (optional), short bio (optional), and preferred content language if collected. This does not change the application locale; the current UI remains Arabic/RTL.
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

### 3.2 Welcome panel — not present in the current application
- A first-visit welcome card was an earlier screen concept. The current Community page does not render this panel; do not count it as implemented.

### 3.3 Own profile — `/profile`
- Current screen: display name and bio, self-reported MLBB Player ID/rank, profile edit/save, notification-kind preferences, public/private visibility, independent Player ID/rank visibility, Light/Dark/System theme, accent preset, Arabic-only language availability notice, sign-out, and local mock-data closure.
- No profile activity tabs, saved-content tab, Benefits summary, or team-application card are currently rendered here. Saved content is on `/saved`; Benefits is on `/benefits`; Team application is on `/team`.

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

### 4.1 Community feed — `/` (`/community` is an alternate route alias)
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
  4. Add media control: local raster image selection up to 2 MB and remote image/video URLs. Local video upload/transcoding is not implemented. The UI labels the video URL limitation; do not imply managed video hosting or processing.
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
- The question author or a principal with the explicit `content:moderate` capability may accept an answer and resolve the question. Reopening is author-only and clears the accepted answer in the application.
- Other members cannot accept, resolve, or reopen.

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

### 4.4 Topics discovery — Topics tab within `/explore`
- The current Explore page exposes a Topics tab with a category filter and loaded canonical topic cards.
- Each topic shows its category/name and opens `/topics/:slug`; verified members can follow/unfollow it.
- There is no dedicated `/topics` directory route, onboarding-ranked suggestions panel, or topic-suggestion CTA in the current application.
- Topic-suggestion submission and governance remain unresolved; do not add a submission or approval control until the policy is decided.

### 4.5 Topic detail — `/topics/:slug`
- The current page shows the topic name/category, follow/unfollow action, count of matching available posts, and matching post previews with links to post detail.
- It does not currently expose related-topic rows, Posts/Questions/Guides tabs, or per-tab filters.
- Unknown or unavailable topic slugs show an unavailable state with a return-to-Explore link. Topic merge/archive destination handling is not implemented in the current application.
- No topic-suggestion or correction action is exposed; topic governance remains unresolved.

### 4.6 Search — tabs within `/explore`
- Global search field with query preserved.
- Tabs All, Posts, Topics, Guides, Members.
- Filter panel changes by tab: intent/topic for posts; hero/role/patch for guides; category for topics.
- Results grouped in All view with “See all” per group.
- Search result cards show enough context to identify relevance.
- Empty state suggests alternate terms and topic browsing.
- No results should not fabricate recommendations.

### 4.7 Saved content — `/saved`
- The current Saved Library is a dedicated route, not a Profile sub-route.
- It contains saved posts and published guides with remove/unsave actions and appropriate empty/loading/error states.
- Saving is private; do not expose a member’s saved list publicly.

## 5. Official M4F Guides

### 5.1 Guide library — `/guides`
- Page header “Official M4F Guides” with short description that guides are maintained by the M4F Expert Team.
- Current application: published guide cards are listed in the Guides page with available metadata. Search, featured/recommended rows, category navigation, and the proposed filter panel are not currently implemented; do not present them as existing controls.
- Guide cards show title, summary, hero/topic chips, patch compatibility, author attribution, reviewer attribution where appropriate, last-reviewed date, and outdated/review-needed notice.
- Public visitor can read published guides; Save prompts sign-in.
- Empty state offers topic browse and Request a guide.

### 5.2 Guide detail — reader dialog within `/guides`
- Breadcrumb Guides / Category.
- Header: title, summary, topic/hero/role chips, author and reviewer attribution, patch/version, published/last-reviewed date.
- If outdated/review-needed: visible caution banner explaining that game balance may have changed; do not imply guide is false.
- Main article body: table of contents on desktop; structured sections with headings, text, images/media, build/draft examples, and references.
- Side rail: related guides, related topics, relevant community questions/discussions.
- Current reader dialog exposes Save/Remove saved and Return to library. It does not currently expose Share, Report issue, or Suggest correction actions.
- The application shows available author/reviewer/revision/patch/freshness metadata; the full public revision-history browser described in earlier designs is not exposed in the reader.
- Visitors may read; gated actions route to authentication.
- Archived/unpublished guide route shows unavailable message, not draft content.

### 5.3 Request a guide — form and request list within `/guides`
- Current form fields: title, category, and description of what the guide should cover.
- Members can submit and view their own requests; requesters can cancel a request while it is still requested.
- Review-capable principals can accept or decline with a required response, then mark accepted requests complete with a completion note.
- Requesting a guide does not grant authoring permissions.

### 5.4 Guide correction suggestions — deferred
- No correction-suggestion action, submission form, or review lifecycle is available in the current application.
- Do not imply that members can submit corrections or that the team can process them until governance and workflow policy are agreed.

### 5.5 Guide authoring workspace — capability-scoped surface within `/guides`
- The current `/guides` page composes the guide workspace, guide requests, and published library. It is not a separate Team shell and has no separate guide-workspace route or team sidebar.
- Guide-author, guide-review, and guide-publish capabilities control which draft/editor/review/publication actions are available.
- Authors see their drafts; reviewers see eligible in-review drafts; publishers can publish approved revisions. Unauthorized principals do not receive privileged controls.

### 5.6 Guide editor — authorized workspace surface within `/guides`
- Header: New guide/Edit guide, status, Save draft.
- Current editor fields: title, plain-text body, category, comma-separated topic associations, optional hero, optional role, and optional patch/version.
- Actions are explicit Save draft and Submit for review. Published-guide changes create a new revision draft rather than silently overwriting the published version.
- Unsaved changes are protected when switching drafts and by a before-unload warning. There is no structured drag-and-drop article builder or automatic autosave in the current editor.

### 5.7 Guide review screen — authorized workspace surface within `/guides`
- Two-column desktop: guide preview/content on left; review panel on right.
- Review panel: metadata, revision summary, author, patch, checklist, reviewer comments.
- Review-capable principals who are not the author can Approve, Request changes, or Reject with a required reason. Approval does not publish the guide.
- Publishing is a separate action available only to principals with `guide:publish` after approval. Review decision and actor/time are recorded.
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
- The current page shows configured offering cards with title, description, and format, plus a member request action. It does not currently expose the proposed search/filter panel, pricing, benefit redemption, or a separate offering-detail route.
- Empty state explains when no offerings are available.

### 7.2 Offering selection — inline on `/coaching`
- There is no separate offering-detail route or detail page. Selecting an offering prefills the coaching-request goal and opens the request form on the same page.
- Do not imply that price, calendar availability, messaging, or a session link is provided.

### 7.3 Request coaching — request flow within `/coaching`
Current request form captures the goal, primary role, heroes, and preferred availability text. It submits a local request; it is not a booking.
- An authorized coaching provider can accept or decline a request, set or change a future appointment, and mark a scheduled session complete. The member can cancel an eligible request/session.
- There is no calendar integration, chat, meeting link, payment, or real provider availability.

### 7.4 My coaching — request/session views within `/coaching`
Current page shows the member’s requests or provider queue in a single list, with an inline request-detail panel. Provider actions and member cancellation are lifecycle/capability-scoped.
- There are no separate Requests/Upcoming/Completed/Cancelled tabs or separate detail route.

## 8. Store and orders

### 8.1 Store catalogue — `/store`
- The current page shows a product grid with product name, description, category, and configured display-price label.
- Search, category navigation, and catalogue filters from the earlier design are not currently exposed. The application does not calculate Benefits discounts in the UI.

### 8.2 Product selection — inline on `/store`
- Selecting a product opens an inline detail panel with description, category, display-price label, quantity, numeric Player ID, and Server ID.
- The member requests a quote; this is not an immediate purchase or checkout. Product details are not a separate route.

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
- Application payment simulation clearly labelled. Never claim real money was charged.
- Show Pending/Failed/Cancelled states and retry only when allowed.

**Step 5: Result**
- Order reference, current state, product/recipient summary, next expected step.
- “Go to order” and “Back to Store”.
- Do not show Completed until fulfilment state confirms it.

### 8.4 Quotes and orders — lists within `/store`
- The current page shows quote requests and orders in separate lists on the same route; it does not expose the proposed order-history tabs or search filter.
- Members can inspect their own quote/order state; Store manager actions are scoped to quote and fulfillment operations.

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

### 9.2 Team application — evidence form within `/team`
- Current application presents a compact evidence textarea: applicants add work links or contribution examples, then submit or resubmit when more information is requested.
- It is not the earlier multi-step application wizard and does not currently collect every proposed motivation, expertise, contribution-area, availability, or attachment field.
- Applicants can inspect their status/history, respond by updating evidence when requested, and withdraw an eligible pending request. Duplicate active applications are prevented.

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

### 9.7 Team governance surfaces — capability-scoped panels within `/team`
- The current Team page composes applicant status, application review queue, approved-member conduct acceptance, roster/capability management, moderation queue, and reputation decisions on one route.
- Panels/actions appear only for the current mock principal’s capabilities. There is no separate Team workspace route, sidebar, or multi-page queue navigation.
- Team membership alone does not grant every permission.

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
- The `/notifications` route is an alternate URL that redirects to the Community feed.

### 10.2 Notification preferences — Profile settings surface (`/profile`)
- The current Profile page exposes per-kind notification toggles (replies/comments, accepted answers, guide updates, team applications, Store/order updates, and system messages).
- Delivery is in-app only; there are no email/push channel controls.

## 11. Settings and account management

### 11.1 Settings layout (conceptual; current surface is `/profile`)
- The current application groups profile, privacy, theme/accent, and notification-preference controls within the Profile screen.
- There is no separate settings index, desktop settings navigation, or dedicated `/settings/*` route family.

### 11.2 Account & security — Profile surface
- Sign out action is available from the Profile screen.
- Registration, verification, sign-in, and password recovery are separate local mock flows under `/register`, `/verify`, `/login`, and `/forgot-password`.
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

### 11.5 Connected accounts — not implemented
- There is no MLBB account-linking integration or link/unlink control. Player ID and rank are self-reported profile fields and must be labelled unverified.

### 11.6 Account deletion — Local mock data closure
- The Profile screen provides an explicit confirmation phrase before clearing M4F-prefixed browser-local account data.
- Explain that this does not delete a server-side account or data on other devices; no server account exists in this application.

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
| External simulation | Persistent “mock” label near the simulated action and result |
| Direction | Arabic RTL is implemented; English/LTR is deferred and no locale switch is exposed |
| Mobile | No hover-only actions; dialogs become sheets/pages; controls remain reachable |

## 13. Actual route inventory and access model

The table below reflects route files currently present under `src/app`. Some headings earlier in this document describe conceptual screens or steps inside a feature page/dialog; they are not separate routes unless listed here.

| Route | Current screen / behavior | Signed-out visitor | Authenticated account |
|---|---|---|---|
| `/` | Community feed and application landing | Public read | Feed and gated interactions |
| `/community` | Redirect to `/` | Redirect | Redirect |
| `/explore` | All, Posts, Topics, Guides, Members discovery tabs | Public results | Follow and member actions subject to gates |
| `/saved` | Saved posts and published guides | Sign-in/verification gate | Own saved library |
| `/topics/:slug` | Topic detail and related content | Public read | Follow/unfollow |
| `/posts/:postId` | Post detail, comments, Q&A/analysis, report actions | Public read where available | Author/member/moderator actions by lifecycle/capability |
| `/members/:memberId` | Public member profile | Public fields only | Public fields and authorized own-profile controls |
| `/register`, `/verify`, `/login`, `/forgot-password` | Local mock account lifecycle | Available | Account recovery/sign-in as applicable |
| `/onboarding` | Resumable profile setup | Sign-in/verification flow | Own onboarding |
| `/profile` | Own profile, privacy and preferences | Sign-in gate | Own profile/settings |
| `/guides` | Published library, reader dialog, requests and authorized guide workspace | Published reading | Save/request and capability-scoped author/reviewer/publisher actions |
| `/benefits` | Benefits/progression state | Visitor state as rendered | Own state; values currently unconfigured |
| `/coaching` | Offerings and request/session workflow | Browse | Member actions and authorized provider operations |
| `/store` | Catalogue, quote/order/payment simulation and fulfillment | Browse | Member actions and authorized Store operations |
| `/team` | Team information, applications, applicant/reviewer, roster, reputation and moderation surfaces | Public information / gated actions | Capability-scoped operations |
| `/notifications` | Redirect to `/`; actual notifications live in header popover | No separate page | Own in-app notifications |

Route-level names such as `/search`, `/topics` directory, `/settings/*`, `/reset-password`, `/team/apply`, `/team/workspace`, `/coaching/:slug`, and `/store/orders/:id` are not current route files. The corresponding flows, where implemented, are composed inside the feature routes above. Do not create links to those paths without an explicit route implementation.

**Authorization rule:** The application has one current mock identity supplied by the identity adapter; alternate principals are test fixtures and are not selectable in the UI. Hiding a control is not sufficient authorization; application/domain operations must enforce the relevant Principal/capability. Production APIs must repeat authorization on the server.


## 14. Explicitly deferred or configuration-dependent
Do not design fake controls for:
- Exact reputation formula, level thresholds, discount values, coaching prices, quotas, or benefit caps.
- Automated recommendation ranking beyond explainable topic/recency rules.
- Real email/SMS delivery, push notifications, game-account verification, payment, distributor fulfilment, or coaching calendar integrations.
- Live chat/direct messaging, public leaderboards, social login, arbitrary private communities, or advanced media editing unless separately agreed.
- Any moderation penalty automation.

When a deferred capability is essential to a flow, show a clearly labelled mock-adapter simulation or an unavailable state. Do not imply production integration.

## 15. Builder implementation guidance

### 15.1 Original build sequence (historical, not a remaining-work plan)
A practical vertical-slice order is global shell and identity, Community/Discovery, response lifecycles, Guides, Team, Benefits, Coaching, Store, then Notifications/settings. These journeys are implemented through the application routes and mock adapters. Current implementation detail and remaining gaps are tracked in [Application Implementation Baseline](../delivery/application-implementation-baseline.md) and [Next Work](https://github.com/lawaty/M4F/blob/main/NEXT.md). Benefits remains unconfigured; do not treat the original phrase “configured mock entitlements” as current behavior.

### 15.2 Definition of done for each screen
- Layout follows the regions and order defined here.
- Primary and secondary actions have defined destinations and state transitions.
- Loading, empty, error, validation, and permission states are designed.
- Responsive desktop and mobile behavior is checked.
- Arabic RTL is the current direction. English/LTR parity remains deferred until explicitly reactivated.
- Domain rules are enforced outside presentation components.
- mock-only integrations are visibly labelled.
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

The shared application shell is `platform/ui/workspace-shell.tsx`. Root composition is `app/layout.tsx`, which mounts `DataProvider`, `MockApplicationProvider`, and `WorkspaceShell`. Read-model fixtures/contracts live under `platform/data`; mock repository and workflow composition live under `platform/mock`.

The current implementation uses feature-scoped workflow contexts and browser-backed repositories behind injected BrowserStorage. See [UI Architecture](../architecture/ui-architecture.md) for ownership and dependency direction, and [Application Implementation Baseline](../delivery/application-implementation-baseline.md) for concrete behavior by journey.

The route mapping establishes where the current flows live; it does not imply every acceptance criterion is complete or runtime-verified. The local mock is not production identity, shared persistence, email, media hosting, payment, coaching booking, or fulfillment.
