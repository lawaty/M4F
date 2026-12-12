# TDD Delivery Plan

**Status:** Required implementation process  
**Companion:** `docs/specifications/user-stories-and-journeys.md`

## 1. Delivery rule

Implement one vertical slice at a time. For each story:

1. Select a Ready story and confirm unresolved policy decisions.
2. Write/adjust the domain test for invariants.
3. Write application/use-case tests for success, invalid input, authorization, and adapter failure.
4. Run the focused tests and confirm the expected failure (Red).
5. Implement the smallest domain/application change (Green).
6. Add UI/component/route tests for acceptance criteria and states.
7. Implement the UI using the same application operation and mounted fake adapter.
8. Refactor without changing behavior (Refactor).
9. Run focused and full checks; update story traceability and project status.

Do not build a complete set of disconnected screens first. Do not use React state as the source of truth for domain workflows. Do not create mock behavior that production adapters could not replace.

## 2. Suggested bounded-context slices

1. **Identity:** registration → verification → session → onboarding persistence → profile/edit profile.
2. **Community publishing:** category/intent/media model → create/read feed → media fallback → reactions/comments/saves.
3. **Community response workflows:** question/answer/accept/resolve/reopen; analysis request/contribution/received/conclude/reopen.
4. **Discovery:** canonical topics/follows → feed tabs → search → saved library.
5. **Official Knowledge:** guide drafts → review → publish/version/outdated lifecycle.
6. **Team governance:** application → review decision → approval/onboarding → capability grants/revocation.
7. **Reputation & moderation:** report queue → human decision/audit → contribution/reputation calculation.
8. **Benefits:** entitlement query and team cap; then Store and Coaching consume entitlements.
9. **Commerce & coaching:** catalogue → order/payment/fulfillment; offerings → request/booking/cancel.
10. **Platform experience:** notifications, preferences, privacy, accessibility, localization polish.

Sequence may change when dependencies require it, but dependencies and decisions must be recorded.

## 3. Architecture rules for fake adapters

- Define application ports close to the bounded context that owns them.
- Domain entities/value objects/policies are independent of Next.js, React, localStorage, and provider-specific SDKs.
- Application use cases orchestrate domain behavior and ports.
- Infrastructure provides deterministic in-memory and browser-persistent demo adapters.
- UI invokes application operations and renders results; it does not implement business policy.
- Root composition mounts fake adapters explicitly. Replacing a fake with a production adapter must not require rewriting domain rules or UI contracts.
- Test adapters must be controllable per scenario and must not rely on network calls or wall-clock sleeps.
- External simulations (email, Moonton verification, uploads, payment, booking, notifications) must be visibly labelled as simulated.

## 4. Test pyramid and minimum coverage

| Layer | What it proves | Examples |
|---|---|---|
| Domain unit | Invariants and state transitions | Question cannot resolve without accepted answer |
| Application unit | Use-case orchestration and permissions | Only question author accepts answer |
| Adapter contract | Fake/production adapter contract | Repository round-trip, session isolation |
| UI/component | Visible behavior and states | Empty feed CTA, invalid form feedback |
| Journey/E2E | Cross-route workflow | Register → verify → onboarding → feed |

Every story gets all applicable layers. Privileged operations always require positive and negative authorization tests. Every list page requires loading/populated/empty/error tests. Every form requires validation/pending/success/failure tests.

## 5. Demo scenario matrix

The root demo provider must allow selecting seeded scenarios without editing source code:

- Visitor (signed out)
- Unverified account
- New member with incomplete onboarding
- New member with completed onboarding and no posts/follows
- Established member with posts, follows, saved content, and contributions
- Content author with owned content and moderation state
- M4F Expert Team Member with no privileged capability
- Team member with guide-author capability
- Guide reviewer
- Guide publisher
- Team application reviewer
- Reputation reviewer/moderator
- Platform administrator
- Empty data, delayed data, recoverable error, permission denied, conflict

The distinction between team membership and capabilities must be testable in the demo UI.

## 6. UI and accessibility baseline

- Increase baseline typography to a comfortable reading size; avoid tiny metadata and controls.
- Arabic is default RTL; test English LTR as a real layout, not a string swap.
- Mobile and desktop layouts are both acceptance surfaces.
- Media cards need predictable aspect ratios, responsive sizing, alt text, video controls, and a graceful failed-media fallback.
- Empty/loading/error/permission states must use shared components and retain user context.
- Interactive controls must either work end-to-end through an application operation or be visibly unavailable; no dead buttons.
- Keyboard focus, labels, touch targets, semantic buttons/links, and reduced-motion behavior are part of acceptance.

## 7. Completion and reporting

Maintain `docs/delivery/test-coverage.md` with one row per story ID and links to test files. Record actual commands/results in `STATUS.md`. A story cannot be called complete if tests were not run. Keep `NEXT.md` to one concrete next slice, not a list of every unfinished feature.
