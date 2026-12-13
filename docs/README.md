# M4F Documentation

This is the documentation entry point for the active `lawaty/M4F` prototype. The active product decisions and implementation contracts live here; the legacy archive is retained for reference and is not an alternate source of truth.

## Start here

1. [Product overview](product/product-overview.md) — purpose, principles, actors, capabilities, and unresolved configuration.
2. [User stories and journeys](specifications/user-stories-and-journeys.md) — the complete catalogue of 18 journeys and 48 user stories with acceptance criteria.
3. [Screen and interaction specification](specifications/product-interaction-specification.md) — screen-by-screen layout, routes, actions, and states.
4. [Story & journey review matrix](delivery/story-journey-review-matrix.md) — every story mapped to journeys, prototype entry points, code areas, and current evidence.
5. [Domain model](domain/domain-model.md) — bounded contexts, invariants, roles, lifecycles, and policy boundaries.
6. [UI architecture](architecture/ui-architecture.md) — module boundaries, data providers, workflow composition, and adapter seams.
7. [Delivery scope](delivery/prototype-scope.md) — what the prototype does and does not claim to implement.

## Current implementation

- [Current Prototype Baseline](delivery/current-prototype-baseline.md) — reconciled routes, implemented local journeys, workflow behavior, architecture/persistence reality, open decisions, and verification status.

## Review and verification

- [Story-to-test coverage](delivery/test-coverage.md) — test files and known coverage gaps; tests are not marked passing unless run.
- [Manual verification checklist](delivery/manual-verification-checklist.md) — end-to-end browser walkthrough for the local prototype.
- [TDD delivery plan](delivery/tdd-delivery-plan.md) — implementation approach.
- [Current status](../STATUS.md) — completed source work, limits, and outstanding decisions.
- [Next work](../NEXT.md) — prioritized remaining work.
- [Decisions](../DECISIONS.md) — accepted product and architecture decisions.

## Legacy documentation archive

- [Legacy documentation archive](reference/legacy/README.md) — complete copy of the legacy repository's `docs/` tree, preserved with its original structure.
- [Original legacy repository](https://github.com/lawaty/moba-4fun-legacy) — remains intact and unchanged by this migration.

## Documentation rules

- Active product decisions are owned by the current product overview, domain model, story catalogue, interaction specification, and decisions log.
- The legacy archive is historical reference only. If an archived statement conflicts with active M4F docs or decisions, the active docs win.
- Implementation status belongs in the review matrix, test-coverage report, and delivery status—not inferred from accepted requirements.
