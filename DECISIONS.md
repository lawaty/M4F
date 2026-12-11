# Decisions

## D-001 — Fresh implementation
**Decision:** Build the new M4F platform in this repository without inheriting the old M4F implementation or architecture.

**Reason:** Current product documentation is the source of truth; the legacy implementation is not a reliable design basis.

## D-002 — Selective Store preservation
**Decision:** Preserve proven Store business capabilities selectively, while rebuilding its UI and adapting contracts to shared identity and Benefits-driven pricing.

**Reason:** Existing Store functionality has value, but old customer identity, pricing, and UI assumptions do not define the new platform.

## D-003 — Vertical slices
**Decision:** Implement product capabilities end-to-end rather than building disconnected screens first.

**Reason:** The prototype is the working foundation for the concrete solution. Core behavior must be coherent and testable.

## D-004 — Human-reviewed reputation penalties
**Decision:** Community feedback is an input for review, not an automatic reputation penalty. Only authorized reviewers can issue penalties after manual review.

**Reason:** Disagreement and criticism are not inherently harmful contributions.

## D-005 — Separate progression concepts
**Decision:** Expertise, contribution reputation, engagement level, and team membership are separate domain concepts. Expertise does not automatically award reputation or benefits; team membership requires eligibility and manual approval.

**Reason:** They represent different things: capability, contribution, participation progression, and organizational authority.

## D-006 — Centralized benefits
**Decision:** Benefits are calculated centrally and consumed by Store, Coaching, and future platform capabilities. Team members receive maximum applicable benefits.

**Reason:** Avoid duplicated entitlement rules and inconsistent pricing across modules.

## D-007 — Social posts as the community primitive
**Decision:** Use one social post model as the primary community experience. A post may be general, a question, a discussion, an analysis, or a guide; it may include media and threaded conversation through comments.

**Reason:** A single feed model supports short social updates and knowledge-rich contributions without maintaining a separate forum and social network.
