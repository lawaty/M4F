# M4F User Stories & Journey Catalogue

**Status:** Accepted product baseline. For current implemented behavior and route mapping, see [Current Prototype Baseline](../delivery/current-prototype-baseline.md); implementation evidence is tracked in [Story & Journey Review Matrix](../delivery/story-journey-review-matrix.md) and [Story-to-Test Coverage](../delivery/test-coverage.md).
**Source of truth:** This catalogue + `product-interaction-specification.md` + accepted domain decisions  
**Rule:** Every implemented story must have domain/application tests, UI tests for its user-visible behavior, and a mounted fake adapter. A screen is not complete because it renders.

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
11. The initial app is one application with a shared shell. Fake adapters simulate external systems; they must not replace domain rules with UI-only state.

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

A person may hold multiple capabilities. Team status and capabilities are separate concepts. The UI may hide unavailable actions for clarity, but every operation must enforce authorization in its application/domain boundary and have negative tests.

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

