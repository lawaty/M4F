# M4F

M4F is an Arabic-first, RTL-first Mobile Legends: Bang Bang community and player-improvement application.

## Product and engineering documentation

Start with the [documentation index](docs/index.md), then review the [product overview](docs/product/product-overview.md), [user stories and journeys](docs/specifications/user-stories-and-journeys.md), [interaction specification](docs/specifications/product-interaction-specification.md), [domain model](docs/domain/domain-model.md), and [frontend architecture](docs/architecture/ui-architecture.md).

## Frontend application

This repository contains the M4F frontend application. It uses Next.js and React for routes, layouts, pages, reusable UI, and static HTML generation. Feature-owned domain and application workflows depend on ports; the current composition injects mock adapters for identity, data, persistence, and external integrations.

The product UI has no separate prototype mode, journey/story selector, or user-facing persona switcher. The mock identity provider supplies the current account. Alternate identities and permissions are exercised by tests.

## Development

```bash
npm install
npm run dev
```

## Static production build

```bash
npm run build
```

Next.js static export writes deployable HTML, CSS, JavaScript, and assets to `out/`. A static web server serves those files; no Next.js production server is required. The browser can still communicate with independently deployed backend APIs.

## Documentation build

```bash
python -m venv .venv-docs
source .venv-docs/bin/activate
python -m pip install -r requirements-docs.txt
mkdocs serve
mkdocs build --strict
```

Documentation builds are local; no GitHub Actions workflow is required.
