# M4F Product Overview

**Status:** Working product direction. See the prototype wireframe for screen-level behavior.

## Purpose
M4F is an Arabic-first, RTL-first Mobile Legends: Bang Bang player community and improvement platform. It connects community knowledge, official guides, personalized coaching, Store, player identity, progression, and platform-wide benefits.

It is not merely a forum, top-up store, or generic course marketplace. Its purpose is to help players learn, share useful knowledge, discuss the game, find trusted guidance, and improve.

## Product principles
1. Help players improve; do not optimize engagement for its own sake.
2. Knowledge should be structured and discoverable.
3. Expertise, contribution reputation, engagement progression, and team authority are distinct.
4. Community feedback is a signal, not an automatic verdict. Reputation penalties require authorized human review.
5. One identity and central Benefits rules serve Community, Coaching, Store, and future features.
6. Arabic/RTL and English/LTR are first-class; Light, Dark, and System themes are supported.
7. Prototype interactions must follow domain rules. External integrations may be simulated behind replaceable interfaces.
8. Build coherent vertical slices. Do not invent advanced recommendation logic before structured topic data exists.

## Roles
- **Visitor:** reads public content; must register to interact or transact.
- **Member:** owns a player profile; creates posts, answers, comments, reacts, follows topics, saves guides, and uses available services.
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
Authenticated primary destinations: Feed, Guides, Coaching, Store, Benefits, Profile. Team workspace and administrative tools appear only to authorized users. Search, notifications, locale, theme, and account settings are global controls.

## Unresolved configuration
Do not invent progression thresholds, reputation formulas, discount values, coaching prices/packaging, verification provider, team evidence requirements/SLA, notification providers, or final taxonomy breadth. Use clearly labelled demo configuration behind one source of truth until decisions are made.
