# M4F Product Overview

**Status:** Accepted product direction. See `docs/specifications/product-interaction-specification.md` and `docs/specifications/user-stories-and-journeys.md` for behavior and journeys.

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
7. Arabic/RTL and English/LTR are first-class; Light, Dark, and System themes are supported.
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
A social knowledge feed with general posts, questions, discussions, analysis requests, and analysis shares. Posts associate with canonical topics. Questions and analysis requests have different response lifecycles. Other posts have no response status.

### Knowledge and official guides
Official M4F guides are separate governed resources, not ordinary community posts. They cover heroes, roles, drafting, strategies, fundamentals, and other curated topics. Approved team members with guide permissions create and maintain them. Published guides show authorship, review attribution, patch compatibility, last-reviewed date, and revision history. Members can request guides or suggest corrections.

### Topics and discovery
M4F owns canonical topics and aliases. Examples include heroes, roles, drafting, rotation, team fights, and objective control. Members follow topics and can suggest missing ones. Content links to topic IDs, not arbitrary hashtags alone. Initial discovery can use followed topics, onboarding interests, filters, and recency.

### Reputation and progression
Expertise describes capability. Reputation reflects valuable contribution. Engagement level reflects participation progression. Team membership reflects organizational approval and authority. Do not merge them.
- Disagreement, debate, controversial opinions, and criticism are allowed.
- Negative feedback, reports, or reactions do not automatically reduce reputation.
- Only authorized reviewers may issue penalties after manual review.
- Team members retain their contribution history; additional progression cannot exceed the benefits ceiling.

### Benefits
A central Benefits Engine resolves platform entitlements consumed by Store, Coaching, and future tools. Possible categories include Store discounts, coaching allowances, AI/tool allowances, premium features, and community privileges. Exact thresholds, values, quotas, and discounts are not yet agreed; do not hardcode invented numbers. Team members receive the maximum applicable benefits.

### Coaching
Personalized tutoring and team-led guidance, not a generic course marketplace.

### Store
Owns catalogue, orders, payment orchestration, fulfilment, wallet/ledger, treasury/cost accounting, workers, and financial audit history. It consumes shared identity and Benefits; it does not calculate community reputation or progression.

## Navigation
Primary destinations: Community Feed, Explore, Saved Library, Notifications, Guides, Coaching, Store, Benefits, Profile. Team workspace and administrative tools appear only to authorized users. Team workspace and administrative tools appear only to authorized users. Search, notifications, locale, theme, and account settings are global controls.

## Unresolved configuration
Do not invent progression thresholds, reputation formulas, discount values, coaching prices/packaging, verification provider, team evidence requirements/SLA, notification providers, or final taxonomy breadth. Use clearly labelled demo configuration behind one source of truth until decisions are made.
