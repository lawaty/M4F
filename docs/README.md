# M4F Documentation

The documentation describes the current product and its frontend application with mock adapters.

Start with the [product overview](product/product-overview.md), [user stories and journeys](specifications/user-stories-and-journeys.md), [interaction specification](specifications/product-interaction-specification.md), [domain model](domain/domain-model.md), and [UI architecture](architecture/ui-architecture.md).

The application routes, pages, components, domain workflows, and application contracts are the product. Mock adapters supply current data and integration behavior. Product journeys are ordinary routes and interactions; test identities and permission combinations are not exposed as product controls. Alternate identity and permission states belong in tests.

Build locally:

```bash
python -m venv .venv-docs
source .venv-docs/bin/activate
python -m pip install -r requirements-docs.txt
mkdocs serve
mkdocs build --strict
```
