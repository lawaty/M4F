# M4F Prototype Wireframe & Interaction Specification

**Status:** Prototype baseline. This document defines screen structure and behavior so the builder does not need to invent product flows. Visual styling can evolve; information architecture and state transitions should follow this specification.

## 0. Global application frame
**Desktop:** header with logo, Feed, Guides, Coaching, Store, Benefits, search, locale, theme, notifications, avatar. Main content uses a centered primary column with optional contextual sidebar. Team/admin destinations appear only for authorized users.

**Mobile:** compact header with logo, search, notifications, avatar; bottom navigation for Feed, Guides, Coaching, Store, Profile. Benefits is reachable from Profile and relevant service screens. No essential action may depend on hover.

**Global behavior:** Arabic default with RTL; English with LTR. Language switch preserves route where possible. Theme options are Light, Dark, System. Every route needs loading, empty, error, validation, and permission-denied states. Use reusable components for post cards, topic chips, profile headers, guide cards, benefit cards, forms, status indicators, dialogs, and navigation.

## 1. Public landing and authentication
### Landing /
- Header: logo, public Feed/Guides links, locale/theme, Sign in, Create account.
- Hero: clear MLBB player-improvement value proposition; primary Create account, secondary Explore community.
- Feature sections: Community, Official guides, Coaching, Store, Benefits.
- Public preview content must be labelled sample if not live.
- Footer: About, Help, Terms, Privacy.

### Registration /register
Fields: display name, email, password, confirmation, terms/privacy acceptance. Referral code only if enabled.
Validate fields and uniqueness. Submit creates account then routes to verification. Do not collect full game profile or team application in registration. Link existing users to Sign in.

### Contact verification /verify
Show masked email, code entry, resend action/cooldown, change email. Success activates account and routes to onboarding. Invalid/expired code has retry behavior. Prototype may simulate delivery, but must label it and isolate it behind a replaceable adapter.

### Sign in /login
Email, password, sign in, forgot password, create account. States: submitting, invalid credentials, locked/rate-limited, success.

### Password recovery /forgot-password and /reset-password
Request reset with neutral confirmation that does not reveal account existence. Reset token + new password + confirmation. Expired token returns to request flow.

## 2. Resumable onboarding /onboarding
Show step progress, Back/Continue, save progress after each step, allow exit/resume. Skip only optional steps.

1. **Player identity:** display name, optional avatar/bio, preferred language, visibility explanation.
2. **MLBB profile:** player ID/server, main roles, main heroes, optional rank. Explain linked vs verified; never show verified without provider confirmation. Allow skip if not required.
3. **Goals and interests:** improve mechanics, learn heroes, drafting, macro/rotation, team play, find coaching, share knowledge; select topics/heroes/roles to follow. These seed discovery only.
4. **Experience (optional):** self-described experience/rank and preferred roles. Explicitly state this is not official expertise verification and does not grant team status.
5. **Review and finish:** summary, edit steps, complete → Feed.

After onboarding show a non-blocking welcome panel: follow topics, explore guides, or create a first post. Do not force a post, purchase, coaching request, or team application. Incomplete optional fields can be completed later.

## 3. Community
### Feed /community
Tabs: For You, Following, Latest. Filters: All, Questions, Discussions, Analysis. For You initially uses selected/followed topics and recency; Following uses explicit follows; Latest is chronological.

Post card: author/avatar, team badge only for active approved membership, timestamp, intent, content/media preview, canonical topic chips, response status only when eligible, reaction and answer/comment counts, save/share, overflow menu. Overflow supports edit/delete own post, report, copy permalink.

Empty states: new member → follow topics/explore guides; no followed content → topic suggestions; no filter results → clear filter. Never describe simple rules as advanced AI personalization.

### Create post /community/new
Intent selector: General, Question, Discussion, Request analysis, Share analysis. Fields: title (required for Question), body, media attachment (URL-only demo if applicable), canonical topic selector, optional visibility defaulting public.

Conditional explanation:
- Question: members can submit answers; author may accept one. Initial status Open.
- Request analysis: members contribute analysis; initial status Open for analysis.
- Other intents: no response status.
Do not offer Official Guide as a community post intent. Link guide proposals to Request a guide.

Validation: body or valid media required. Require at least one topic for Question and Request analysis. Other intents may omit topic in early prototype. Validate media and preserve values on error.

### Post detail /community/posts/:postId
Show full post, author, topics, media, related topics/guides, and eligible response status.

Question: answer submission; question author accepts one answer, resolves, or reopens. Accepted answer is visually distinct. Only author or authorized moderator can perform status actions. Comments are not answers.

Analysis request: members add analysis contributions/comments. Author can mark Analysis received when a qualifying analysis exists, then Concluded; can reopen. No accepted-answer action. Ordinary discussion comments do not automatically change status.

Other posts: reactions and comments only; no response status.

All posts: react/unreact, save/unsave, copy/share permalink, report with reason and confirmation, edit/delete own content with confirmation. Moderation state is separate from response state.

### Topic page /topics/:slug
Topic name/description/category, follow/unfollow, related topics, tabs Posts/Questions/Official guides, filters Latest/Unanswered (questions only)/Analysis requested. Provide Suggest topic if canonical topic is missing.

### Search /search
Search posts, topics, heroes, published guides, members. Grouped tabs All/Posts/Topics/Guides/Members. Filters by hero, role, intent, patch for guides. Empty state and clear recent-search action.

## 4. Official guides
### Guide library /guides
Search and filter by hero, role, topic/category, patch/version, recently reviewed. Cards show title, summary, topic chips, author/team attribution, patch compatibility, last-reviewed date, review-needed/outdated state. Public visitors can read published guides.

### Guide detail /guides/:slug
Title, summary, author and reviewer, patch/version, last-reviewed date, structured sections, media, related topics/heroes/roles, related community discussions. Save, report, suggest correction. Review-needed/outdated guides show a caution banner. Show revision history where appropriate.

### Request guide /guides/request and correction suggestion
Member selects topic/hero/role, describes gap/correction, optionally supplies evidence/link, submits and sees confirmation/status. This does not grant editing or publishing access.

### Team guide workspace /team/guides
Visible only to team members with guide permissions. List filters: Draft, In review, Published, Review needed, Archived. Editor fields: title, summary, structured sections, topic/hero/role links, patch/version, references, preview. Actions: save draft, submit for review. Reviewer can compare revisions, comment/request changes, approve/publish, or reject with reason. Published edits create a new revision and review cycle. Enforce permissions in application/domain logic, not only by hiding controls.

## 5. Profile
### Own profile /profile
Header/edit, MLBB identity and verification state, roles/heroes/interests, contribution/reputation summary, engagement level, benefits summary, tabs Posts, Answers/Contributions, Saved guides, Activity. Show team application status or active team badge.

### Public profile /members/:username
Public fields only, active team badge where applicable, public contributions/posts. Never expose email, private application evidence, or security data.

### Edit profile /settings/profile
Edit display name, avatar, bio, locale, roles/heroes/interests, and game-link state. Save/cancel with validation. Preference changes affect discovery, not historical reputation.

## 6. Benefits and progression
### Benefits /benefits
Show current engagement level and progress to next configured level; benefit groups Store, Coaching, Platform/Community, and future tools only when configured. Each benefit shows value/limit, eligibility, expiry/usage details, and why it is available. Team members see team membership as the source of maximum applicable benefits; progression remains visible but cannot exceed the ceiling. Never invent discounts, quotas, thresholds, or values.

### Progression detail
Explain contribution-based progression. Show eligible contribution history where policy permits. Explain that expertise/popularity alone do not determine reputation and negative feedback does not automatically penalize. Any manual penalty notice must identify the decision and offer review/appeal only if that process is configured.

Store and Coaching display the entitlement and final price/allowance returned by their owning service. The frontend must not calculate prices from reputation.

## 7. Coaching
### Discovery /coaching
Explain personalized coaching. Browse configured team/member offerings; filter by role, hero, topic, language, availability. Show provider, format, availability, price only when actual data exists, and applicable benefits.

### Detail/request
Show objective, provider, format, duration, availability, price/benefit. Request form: goal, role/hero/topic, preferred slot if scheduling exists, notes. Confirmation shows request/booking state. Simulated booking/payment must be labelled and must not claim an external booking occurred.

### My coaching /coaching/my
Pending/upcoming/completed requests or sessions. Detail and cancellation/reschedule only when policy supports them.

## 8. Store
### Store /store
Catalogue, categories, search/filters, supported product/game details, service-provided price, confirmed applicable benefit.

### Order flow
1. Select product/denomination.
2. Enter required game recipient details.
3. Review recipient, product, price, applied benefit.
4. Confirm order.
5. Payment step (simulated adapter in prototype, labelled).
6. Order status: pending/payment/fulfilment/completed/failed/refunded as supported.
7. Order history/detail from account.

Rebuild the Store UI and customer journey. Reuse legacy business capabilities selectively only after Identity and Benefits contracts are agreed.

## 9. Notifications
Notification center supports read/unread and destination links. Potential types: post reply/answer, accepted answer/status change, followed-topic content, guide published/updated, coaching update, Store order/payment/fulfilment, team application, governance notice. Do not display a channel as active until implemented.

## 10. Team application and governance
### Team information /team
Explain responsibilities, expectations, team work, and benefits. State clearly that expertise eligibility does not guarantee acceptance. Apply CTA only when applications are open and user is eligible.

### Application /team/apply
Sections: motivation/expected contribution; roles/heroes/expertise areas; experience/evidence/links; existing M4F contributions; availability/areas (guides, coaching, review, community support); declaration/consent. Save draft, validate, submit, show status timeline.

### Application status /team/application
States Draft, Submitted, Under review, Needs information, Approved, Rejected. Show date, status, safe explanation, next action. Private reviewer notes remain private. Needs information allows applicant response. Rejection may show reapplication guidance.

### Approved team onboarding /team/welcome
Welcome, assigned role/permissions, code of conduct and responsibilities acceptance, participation areas, guide workflow, workspace entry. Team benefits activate according to membership activation rules.

### Team workspace /team
Permission-based areas: overview/tasks, guide management, guide review queue, community reports/review queue (authorized reviewers), applications (authorized reviewers/admins), member/permission management (admins). Unauthorized users receive a permission-denied state.

### Review case
Show content/context and feedback signals as evidence, not verdict. Reviewer records rationale and decision. Reputation penalty is explicit manual action by authorized reviewer. Audit reviewer, time, decision, reason. Disagreement or controversial opinion alone is not a violation.

## 11. Settings
- /settings/account: email, password, sessions/security.
- /settings/preferences: locale, theme, notifications, followed topics.
- /settings/privacy: visibility and data controls.
- /settings/connected-accounts: game account linkage state.
Destructive account actions require explicit confirmation and clear consequences.

## 12. Implementation order
Build vertical slices:
1. App shell, locale/direction/theme, visitor/member navigation.
2. Registration, sign-in, verification simulation, resumable onboarding, profile.
3. Community feed, canonical topics/follows, post creation/detail.
4. Question answer/accept/resolve/reopen and analysis-request lifecycle.
5. Official guide discovery/detail and team author/review/publish workflow.
6. Benefits overview with configured demo entitlements and progression explanation.
7. Team application, manual approval simulation, team onboarding and scoped permissions.
8. Coaching discovery/request using Benefits boundary.
9. Store catalogue/order using Benefits boundary and simulated payment/fulfilment.
10. Notifications, settings, reviewer/admin queues and polish.

## 13. Prototype honesty
Demo data is labelled. Simulated verification, payment, notification, game-account verification, and booking are labelled. Local-only storage is never described as multi-user persistence. No action claims success before the operation succeeds. No invented final benefit values. Community posts never receive the official-guide badge.
