# Story-to-Test Coverage

**Status:** Partial implementation on `feature/m4f-user-journeys`. Paths below identify tests that have been authored; none are marked passing until run in a local runtime.

| Story | Current domain/adapter test | UI/application coverage | Status |
|---|---|---|---|
| US-A01–A03 Public shell and shared states | — | Unified shell; no systematic state/accessibility tests | Incomplete |
| US-B01 Registration | `src/modules/identity/domain/account.test.ts` | Registration uses domain validation; no component test | Partial |
| US-B02 Verification | `src/modules/identity/domain/account.test.ts` | Demo verification UI; expiry/resend not implemented | Partial |
| US-B03 Sign in/out | — | Demo login and profile sign-out; no session/route-guard tests | Partial |
| US-B04 Recovery | `src/modules/identity/domain/account.test.ts` | Neutral-response demo route; no real reset token | Partial |
| US-B05–B06 Onboarding/resume | `src/modules/identity/domain/onboarding.test.ts`, `src/modules/identity/infrastructure/demo-onboarding-repository.test.ts` | Domain transitions used by wizard; no full journey test | Partial |
| US-B07 Profile | — | Browser-local self profile editing and public member profiles; no privacy/UI tests | Partial |
| US-C01–C04 Feed and publishing | `src/modules/community/domain/social-post.test.ts` | Media-first feed, category/intent filters, local publish, detail route; no component tests | Partial |
| US-C05–C07 Reactions/comments/saves/follows | — | Local persisted interactions and detail comments; no member-isolation tests | Partial |
| US-D01–D03 Questions/answers | `src/modules/community/domain/question.test.ts` | Post detail supports answers, accept/resolve/reopen; no UI/journey tests | Partial |
| US-D04–D05 Analysis | `src/modules/community/domain/analysis-request.test.ts` | Post detail supports contribution/conclude/reopen; no UI/journey tests | Partial |
| US-E01 Topics/follows | `src/modules/discovery/domain/topic.test.ts`, `src/modules/discovery/infrastructure/demo-topic-repository.test.ts` | Topic search/follow UI | Partial |
| US-E02 Search content and people | — | Search posts, topics, and feed authors; no UI/journey tests or standalone member directory | Partial |
| US-E03 Saved library | — | Browser-local saved posts page | Partial |
| US-F01 Official guides | — | Read-only published guide fixtures and empty state | Partial |
| US-F02–F04 Guide governance | `src/modules/knowledge/domain/guide.test.ts` | Capability-scoped draft/review/publish demo UI | Partial |
| US-F05 Guide requests | — | Not implemented | Not started |
| US-G01–G02 Team application | `src/modules/team/domain/application.test.ts` (submission + applicant/reviewer visibility cases authored; not run) | Applicant and authorized reviewer can view application details; other members are hidden in Team UI; no component test or durable adapter | Partial |
| US-G03–G06 Team governance/capabilities | `src/modules/team/domain/capabilities.test.ts`, `src/modules/team/domain/membership.test.ts` | Capability-aware review and membership controls; no UI tests | Partial |
| US-H01 Reputation progress | — | Numeric policy intentionally not invented | Not started |
| US-H02–H03 Reporting/moderation | `src/modules/community/domain/moderation.test.ts`, `src/modules/community/infrastructure/demo-moderation-repository.test.ts` (auth, multi-report, decision/audit cases authored; not run) | Verified-member report form; capability-gated multi-report moderation queue in demo memory; no component test or durable adapter | Partial |
| US-H04 Reputation decisions | `src/modules/team/domain/reputation.test.ts` | Evidence/reason review UI; no configured scoring policy | Partial |
| US-I01 Benefits | `src/modules/benefits/domain/entitlement.test.ts` | Benefits show unconfigured fixture states | Domain only |
| US-I02–I03 Coaching | `src/modules/coaching/domain/coaching-request.test.ts` | Local simulated request form; no provider booking | Partial |
| US-I04–I05 Store/orders | `src/modules/store/domain/order.test.ts` | Product detail UI; checkout disabled without verified price/payment adapter | Domain only |
| US-J01 Notifications | `src/modules/notifications/domain/notification.test.ts`, `src/modules/notifications/infrastructure/demo-notification-repository.test.ts` | Read/unread list and mark-all UI with browser persistence | Partial |
| US-J02 Preferences | — | Dark/light/system theme preference; English locale not implemented | Partial |
| US-J03 Privacy/account closure | — | Private email not shown on profile; privacy controls and closure not implemented | Incomplete |

## Recording rules

- The existence of a test file is not proof that it passes. Record the actual command and result after running it.
- UI/component and end-to-end journey tests are still missing across the majority of stories.
- Add stable story IDs to test names, for example `[US-B06] restores the last incomplete step`.
- A story is complete only when domain/application, adapter, UI, and journey tests applicable to that story pass and the behavior is reachable through the application shell.
- Do not claim the whole story range is complete because one domain test or screen exists.
