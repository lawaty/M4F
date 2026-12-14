# M4F Product and Application Documentation

This documentation defines the M4F product and the frontend application that implements it. It is the source of truth for product requirements, journeys, domain rules, UI behavior, architecture, data contracts, mock adapters, and implementation evidence.

## Product

- [Product overview](product/product-overview.md)
- [User stories and journeys](specifications/user-stories-and-journeys.md)
- [Screen and interaction specification](specifications/product-interaction-specification.md)
- [Domain model](domain/domain-model.md)

## Application architecture

- [UI architecture](architecture/ui-architecture.md)
- [Coding standards](architecture/coding-standards.md)
- [Application implementation baseline](delivery/application-implementation-baseline.md)
- [Application scope](delivery/application-scope.md)

## Delivery and verification

1. [Story and journey review matrix](delivery/story-journey-review-matrix.md)
2. [Manual verification checklist](delivery/manual-verification-checklist.md)
3. [Story-to-test coverage](delivery/test-coverage.md)
4. [TDD delivery plan](delivery/tdd-delivery-plan.md)

## Local documentation build

```bash
python -m venv .venv-docs
source .venv-docs/bin/activate
python -m pip install -r requirements-docs.txt
mkdocs serve
mkdocs build --strict
```
