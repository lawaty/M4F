# M4F Product & Prototype Documentation

Welcome to the documentation for the active **M4F** repository. This site brings together the current product contract, all agreed user journeys and stories, the implementation review map, and the preserved documentation from the legacy repository.

> **Source-of-truth rule:** Current M4F product decisions and implementation behavior are defined by the active documents below. The legacy archive is preserved for historical context; it does not override current decisions or code.

## Start with the product

- [Product overview](product/product-overview.md) — what M4F is, who it serves, and the product principles.
- [User stories & journey catalogue](specifications/user-stories-and-journeys.md) — all **18 journeys and 48 user stories**, including acceptance criteria, actors, and stable story anchors.
- [Product interaction specification](specifications/product-interaction-specification.md) — detailed screen behavior, navigation, states, and current route inventory.
- [Domain model](domain/domain-model.md) — bounded contexts, role/capability boundaries, lifecycles, and invariants.

## Review the implementation

Recommended review order:

1. [Current prototype baseline](delivery/current-prototype-baseline.md) — actual routes, implemented journeys, behavior, architecture and persistence limits.
2. [Story & journey review matrix](delivery/story-journey-review-matrix.md) — every story linked directly to its acceptance criteria, plus code starting points and current evidence.
3. [Manual verification checklist](delivery/manual-verification-checklist.md) — the browser walkthrough to validate the journeys.
4. [Story-to-test coverage](delivery/test-coverage.md) — tests and known gaps; do not treat authored tests as passing evidence.
5. [Prototype scope](delivery/prototype-scope.md) and [TDD delivery plan](delivery/tdd-delivery-plan.md).

## Architecture and engineering

- [UI architecture](architecture/ui-architecture.md) — feature ownership, application workflows, provider composition, and browser adapter seams.
- [Coding standards](architecture/coding-standards.md) — code organization and implementation conventions.
- [Domain model](domain/domain-model.md) — domain ownership and policy rules.

## Preserved legacy documentation

- [Legacy archive guide](reference/legacy/README.md) — archive provenance and navigation.
- [Legacy documentation home](reference/legacy/index.md).
- [Legacy product overview](reference/legacy/product/overview.md).
- [Legacy domain map](reference/legacy/domain/overview.md) and [glossary](reference/legacy/domain/glossary.md).
- [Legacy journeys](reference/legacy/specifications/journeys.md), [community specification](reference/legacy/specifications/features/community.md), [Store specification](reference/legacy/specifications/features/store.md), [surface specification](reference/legacy/specifications/features/surfaces.md), and [quality requirements](reference/legacy/specifications/quality-requirements.md).
- [Legacy architecture overview](reference/legacy/architecture/overview.md), [diagrams](reference/legacy/architecture/diagrams.md), [decisions](reference/legacy/architecture/decisions.md), [data and persistence](reference/legacy/architecture/data-and-persistence.md), [security](reference/legacy/architecture/security.md), and [integrations](reference/legacy/architecture/integrations.md).
- [Legacy operations](reference/legacy/operations/development.md), [deployment](reference/legacy/operations/deployment.md), [runbook](reference/legacy/operations/runbook.md), and [legal/consent notes](reference/legacy/operations/legal-and-consent.md).

## Repository-level delivery records

These files remain at the repository root and are linked directly to GitHub:

- [Current status](https://github.com/lawaty/M4F/blob/main/STATUS.md)
- [Next work](https://github.com/lawaty/M4F/blob/main/NEXT.md)
- [Accepted decisions](https://github.com/lawaty/M4F/blob/main/DECISIONS.md)

## Build the documentation locally

Run these commands from the repository root:

```bash
python -m venv .venv-docs
source .venv-docs/bin/activate
python -m pip install -r requirements-docs.txt
mkdocs serve
```

To generate the static site into `site/`:

```bash
mkdocs build --strict
```

The generated `site/` directory is a local build artifact and is not committed. No GitHub Actions workflow is used for documentation builds or validation.
