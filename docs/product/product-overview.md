# M4F Product Overview

**Status:** Accepted product direction, reconciled with the current frontend application on 2026-12-13.  
**Current implementation baseline:** [Application Implementation Baseline](../delivery/application-implementation-baseline.md).

## Purpose
M4F is an Arabic-first, RTL-first Mobile Legends: Bang Bang player community and improvement platform. It connects community knowledge, official guides, personalized coaching, Store, player identity, progression, and platform-wide benefits.

It is not merely a Q&A forum, top-up store, or generic course marketplace. It is a social destination where players share funny moments, memes, gameplay clips, highlights, opinions, questions, discussions, analysis, and useful knowledge—and find trusted guidance to improve.

## Product principles
1. Help players improve; do not optimize engagement for its own sake.
2. Community should be social and media-first; knowledge should also be structured and discoverable.
3. Entertainment and learning are complementary: funny posts, gameplay, highlights, and casual discussion are first-class community content, not distractions from the product purpose.
4. Expertise, contribution reputation, engagement progression, and team authority are distinct.
5. Community feedback is a signal, not an automatic verdict. Reputation penalties require authorized human review.
6. One identity and central Benefits rules serve Community, Coaching, Store, and future features.
7. Arabic/RTL is implemented. English/LTR remains a product goal but is explicitly deferred in the current application; no locale selector should be exposed.
8. Application interactions must follow domain rules. External integrations may be simulated behind replaceable interfaces.
9. Build coherent vertical slices. Do not invent advanced recommendation logic before structured topic data exists.

## Roles
- **Visitor:** reads public content; must register to interact or transact.
- **Member:** owns a player profile; creates media or text posts, answers, comments, reacts, follows members and topics, saves posts and guides, and uses available services.
- **M4F Expert Team Member:** an approved organizational member. Eligibility requires expertise, but expertise does not guarantee acceptance. Approval is manual. Team membership grants scoped team permissions and maximum applicable platform benefits.
- **Reviewer/Administrator:** explicitly authorized to review applications, governance cases, guide submissions, and other assigned responsibilities.

There is no separate public role named Verified Expert. Use M4F Expert Team Member consistently. Do not infer permissions from a badge or reputation score.

## Core experiences

### Community
A social knowledge feed with general posts, questions, discussions, analysis requests, and analysis shares. Posts associate with canonical topics. Questions and analysis requests have different response lifecycles. Other posts have no response status. Content category (Funny/Memes, Gameplay, Highlights, Guides/Tips, General) is independent of interaction intent.

### Knowledge and official guides
Official M4F guides are separate governed resources, not ordinary community posts. They cover heroes, roles, drafting, strategies, fundamentals, and other curated topics. Approved team members with guide permissions create and maintain them. Published guides show configured authorship, review attribution, patch compatibility, last-reviewed date, and revision metadata. Members can request guides; a complete governed correction-suggestion flow is not yet established.

### Topics and discovery
M4F owns canonical topics and aliases. The current application exposes topic discovery/detail/following and search across loaded posts, topics, guides, and public member projections. Topic-suggestion governance remains unresolved; do not imply that members can submit or staff can approve/merge/archive suggestions under a settled policy.

### Reputation and progression
Expertise describes capability. Reputation reflects valuable contribution. Engagement level reflects participation progression. Team membership reflects organizational approval and authority. Do not merge them.
- Disagreement, debate, controversial opinions, and criticism are allowed.
- Negative feedback, reports, or reactions do not automatically reduce reputation.
- Only authorized reviewers may issue penalties after manual review.
- Team members retain their contribution history; additional progression cannot exceed the benefits ceiling.
- The application supports evidence-backed reputation decisions and reasoned reversals, but no scoring formula or threshold is configured.

### Benefits
A central Benefits Engine resolves platform entitlements consumed by Store, Coaching, and future tools. Possible categories include Store discounts, coaching allowances, AI/tool allowances, premium features, and community privileges. Exact thresholds, values, quotas, and discounts are not agreed; the current UI intentionally shows unconfigured states rather than invented benefits.

### Coaching
Personalized tutoring and team-led guidance, not a generic course marketplace. The frontend exercises the inquiry/request lifecycle through a mock adapter. It does not confirm real provider availability or bookings.

### Store
The product domain owns catalogue, orders, payment orchestration, fulfilment, wallet/ledger, treasury/cost accounting, workers, and financial audit history. The frontend exercises quote, order, payment-state, and fulfillment workflows through mock adapters. It does not integrate real payment, inventory, shipping, or distributor services.

## Current navigation
The shared shell exposes Community, Explore, Saved Library, Official Guides, Benefits, Coaching, Store, and Team. Profile/sign-in is in the header; notifications use the header popover; search opens Explore. Exact implemented routes are listed in the [Application Implementation Baseline](../delivery/application-implementation-baseline.md).

## Unresolved configuration and integration
Do not invent progression thresholds, reputation formulas, discount values, coaching prices/packaging, verification provider, team evidence requirements/SLA, notification providers, or final taxonomy breadth. Use clearly labelled mock configuration behind one source of truth until decisions are made. Browser-local simulations must never be described as production integrations.
