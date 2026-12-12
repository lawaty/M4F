# Story-to-Test Coverage

**Status:** Partial implementation on `feature/m4f-user-journeys`. Paths below identify tests that have been authored; none are marked passing until run in a local runtime.

| Story | Current domain/adapter test | UI/application coverage | Status |
|---|---|---|---|
| US-A01–A03 Public shell and shared states | — | Shell exists; no systematic state tests | Incomplete |
| US-B01 Registration | `src/modules/identity/domain/account.test.ts` | Registration calls domain validation; no component test | Partial |
| US-B02 Verification | `src/modules/identity/domain/account.test.ts` | Demo verification UI exists; expiry/resend not implemented | Partial |
| US-B03 Sign in/out | — | Demo login and profile sign-out; no session/route-guard tests | Partial |
| US-B04 Recovery | `src/modules/identity/domain/account.test.ts` | Neutral-response demo route; no real token/reset | Partial |
| US-B05–B06 Onboarding/resume | `src/modules/identity/domain/onboarding.test.ts`, `src/modules/identity/infrastructure/demo-onboarding-repository.test.ts` | Domain transitions used by wizard; browser persistence still needs journey tests | Partial |
| US-B07 Profile | — | Browser-local profile editing exists; no privacy/UI tests | Partial |
| US-C01–C04 Feed and publishing | `src/modules/community/domain/social-post.test.ts` | Media-led feed, categories, intents, local demo publish; no component tests | Partial |
| US-C05–C07 Reactions/comments/saves/follows | — | Local UI interactions only; persistence and member isolation incomplete | Incomplete |
| US-D01–D03 Questions/answers | `src/modules/community/domain/question.test.ts` | No integrated question detail/answer UI | Domain only |
| US-D04–D05 Analysis | `src/modules/community/domain/analysis-request.test.ts` | No integrated analysis detail UI | Domain only |
| US-E01–E03 Topics/search/saved library | — | Not implemented | Not started |
| US-F01 Official guides | — | Read-only published guide fixtures | Partial |
| US-F02–F04 Guide governance | `src/modules/knowledge/domain/guide.test.ts` | Capability-scoped draft/review/publish demo UI | Partial |
| US-F05 Guide requests | — | Not implemented | Not started |
| US-G01–G02 Team application | — | Demo submission flow; no application adapter contract tests | Partial |
| US-G03–G06 Team governance/capabilities | `src/modules/team/domain/application.test.ts`, `src/modules/team/domain/capabilities.test.ts` | Capability-aware demo review and scenario selector | Partial |
| US-H01 Reputation progress | — | Numeric policy intentionally not invented | Not started |
| US-H02–H03 Reporting/moderation | `src/modules/community/domain/moderation.test.ts` | Manual moderation demo panel for authorized moderator | Partial |
| US-H04 Reputation decisions | `src/modules/team/domain/reputation.test.ts` | Manual evidence/reason UI; no configured scoring policy | Partial |
| US-I01 Benefits | `src/modules/benefits/domain/entitlement.test.ts` | Benefits still show unconfigured fixture states | Domain only |
| US-I02–I03 Coaching | `src/modules/coaching/domain/coaching-request.test.ts` | Local simulated request form; no provider booking | Partial |
| US-I04–I05 Store/orders | `src/modules/store/domain/order.test.ts` | Product catalogue only; checkout blocked until verified price/payment adapter exists | Domain only |
| US-J01–J03 Notifications/preferences/privacy | — | Not implemented | Not started |

## Recording rules

- The existence of a test file is not proof that it passes. Record the actual command and result after running it.
- UI/component and journey tests are still missing across the majority of stories.
- Add stable story IDs to test names, for example `[US-B06] restores the last incomplete step`.
- A story is complete only when domain/application, adapter, UI, and journey tests applicable to that story pass and the behavior is reachable through the application shell.
- Do not claim the whole story range is complete because one domain test or screen exists.
