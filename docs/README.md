# M4F Documentation

This file is a GitHub-friendly entry point. The MkDocs site uses [index.md](index.md) as its home page and includes both the active prototype documentation and the complete preserved legacy archive.

## Start here

1. [Product overview](product/product-overview.md) — purpose, principles, actors, capabilities, and unresolved configuration.
2. [User stories and journeys](specifications/user-stories-and-journeys.md) — all **18 journeys and 48 user stories**, with acceptance criteria and stable story anchors.
3. [Screen and interaction specification](specifications/product-interaction-specification.md) — screen behavior, actual routes, actions, and states.
4. [Story & journey review matrix](delivery/story-journey-review-matrix.md) — each story mapped to journeys, prototype entry points, code areas, and current evidence.
5. [Current prototype baseline](delivery/current-prototype-baseline.md) — what is implemented now, how workflows behave, and what remains simulated or blocked.
6. [Domain model](domain/domain-model.md) and [UI architecture](architecture/ui-architecture.md) — ownership, invariants, workflows, and adapter seams.

## Review and verification

- [Manual verification checklist](delivery/manual-verification-checklist.md) — end-to-end browser walkthrough.
- [Story-to-test coverage](delivery/test-coverage.md) — test files and known gaps; authored tests are not marked passing unless run.
- [Prototype scope](delivery/prototype-scope.md) and [TDD delivery plan](delivery/tdd-delivery-plan.md).
- [Current status](https://github.com/lawaty/M4F/blob/main/STATUS.md), [Next work](https://github.com/lawaty/M4F/blob/main/NEXT.md), and [Decisions](https://github.com/lawaty/M4F/blob/main/DECISIONS.md).

## Legacy documentation archive

- [Legacy archive index](reference/legacy/README.md) — a complete copy of the legacy repository's `docs/` tree, with original relative structure and diagram assets.
- [Original legacy repository](https://github.com/lawaty/moba-4fun-legacy) — retained unchanged.

## Build and preview locally

From the repository root, create and activate an isolated Python environment, install [requirements-docs.txt](../requirements-docs.txt), then run:

```bash
python -m venv .venv-docs
source .venv-docs/bin/activate
python -m pip install -r requirements-docs.txt
mkdocs serve
```

For a static production-style build:

```bash
mkdocs build --strict
```

The generated `site/` directory is local output and is not committed. Documentation compilation and validation are performed locally by the project owner.
