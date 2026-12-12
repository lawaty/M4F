# M4F Domain Model

**Status:** Working domain agreement. These are conceptual boundaries in a modular application, not a mandate for microservices.

## Bounded contexts
| Context | Owns |
|---|---|
| Identity & Player Profile | Accounts, authentication identity, profile, game identity claims, locale/preferences |
| Community | Posts, comments, answers, reactions, response tracking, topic/author follows |
| Knowledge | Canonical topics, aliases, topic relationships, official guides and revisions |
| Contribution & Progression | Contribution records, reputation decisions, engagement levels |
| Benefits | Benefit definitions, eligibility, grants, effective entitlement resolution |
| Team & Governance | Applications, approval, membership, scoped permissions, review cases |
| Coaching | Coaching offerings/requests, tutor-learner relationships, sessions |
| Store | Catalogue, orders, payments, fulfilment, wallet/ledger, treasury, financial audit |
| Discovery | Feed retrieval, ranking, related topics/content, interest signals |

## Roles and team status
- Visitor: unauthenticated.
- Member: registered account.
- M4F Expert Team Member: member with an approved, active team membership.
- Reviewer: explicitly assigned review capability.
- Administrator: platform-level authority.

Expertise is assessed as an eligibility criterion for team application. It is not a separate public role and does not automatically grant membership. Team application approval is manual and auditable. Team permissions are scoped; not every team member automatically receives every administrative capability.

## Identity and onboarding
Account lifecycle: Visitor → Registration started → Account created → Contact verification pending → Active member → optional team application → approved team member.

Registration and contact verification are distinct. Onboarding progress is resumable. Profile fields and interests can be edited later. A game account link is optional unless a specific feature requires it. Self-reported skill does not establish official expertise or award reputation.

## Community content
A CommunityPost has an author, intent, content type, content/media, canonical topic IDs, timestamps, visibility/moderation state, and optional response tracking. Intent and content type are independent: intent defines the interaction lifecycle; content type describes what the post is about or how it is presented.\n\nContent types include funny/memes, gameplay, highlights, guides/tips, and general. Posts may contain text, one or more images, or video. A gameplay clip can also be a question; a funny post can include an image. Media is not restricted to educational posts.

Intents:
- general
- question
- discussion
- analysis_request
- analysis_share

An official guide is not a CommunityPost intent. A member may share tips in a community post, but it must not be presented as an official M4F guide.

### Response lifecycle
Question: Open → Answered → Resolved. An accepted answer is a distinct relationship. The author can accept an answer, resolve, and reopen. Reopening clears the accepted answer in the prototype.

Analysis request: Open for analysis → Analysis received → Concluded. A qualifying analysis contribution is distinct from an ordinary reaction. There is no accepted-answer concept.

Other intents: no response status.

A comment is not an answer. Ordinary comments do not automatically transition a question to Answered. Content moderation state is separate from response state. Only eligible intents can carry response tracking.

## Topics
Canonical topic fields: ID, slug, localized names, category, aliases, parent/related topic IDs, active state. Initial categories: hero, role, game concept, strategy. Authorized staff curate canonical topics and aliases; members may suggest additions. Posts and guides reference canonical topic IDs.

## Official guides
An OfficialGuide has title, summary, structured sections, topic/hero/role associations, author and reviewer attribution, publication state, revision history, applicable patch/version, last-reviewed date, and review-needed/outdated state.

Suggested lifecycle: Draft → In review → Published → Archived. Only active M4F Expert Team Members with guide-author permission can create/edit drafts. Publication requires configured approval permission; default prototype assumption is a reviewer approval before publication. Published edits create a new revision. Members can request guides or suggest corrections but cannot directly edit the official library. Public discovery shows published guides only.

## Contribution, reputation, progression
Keep separate:
- Contribution: a content/action record that may be assessed.
- Reputation: standing derived from approved contribution/review policy.
- Engagement level: participation progression.
- Expertise: assessed capability.
- Team membership: organizational approval and authority.

Community feedback is an input to review, not an authoritative verdict. Only authorized human reviewers can issue reputation penalties. No automated penalties from downvotes, reports, disagreement, or controversy. Do not invent formulas or thresholds.

## Benefits
Benefits owns definitions, grants, eligibility rules, effective entitlement resolution, and configured expiry/usage limits. Grant sources may include engagement level and explicit team membership. Team membership grants maximum applicable benefits; progression is capped at the ceiling. Store and Coaching consume resolved entitlements; they do not recalculate reputation or progression. The response should explain why a member has an entitlement where possible.

## Team application
Lifecycle: Draft → Submitted → Under review → Approved or Rejected. Needs information may return an application to the applicant.

Capture motivation, expected contribution, roles/heroes/areas of expertise, evidence/examples, existing contributions, availability, and participation interests. Approval is manual and auditable. Rejection may include private feedback and reapplication guidance. Membership suspension/revocation and permission changes are authorized, audited actions.

## Store and Coaching boundaries
Store owns commercial and financial workflows and consumes Identity and Benefits. Coaching owns coaching-specific offerings and sessions and consumes Identity and Benefits. Neither owns community reputation.

## Discovery
Discovery consumes followed topics, selected interests, roles/heroes, content-topic links, recency, and content eligibility. Start with explainable topic and recency rules. Do not build opaque ranking before reliable structured data exists.
