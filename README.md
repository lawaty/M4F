# M4F

M4F is an Arabic-first, RTL-first Mobile Legends: Bang Bang community and player-improvement application.

## Product and engineering documentation

Start with the [documentation index](docs/index.md), then review the [product overview](docs/product/product-overview.md), [user stories and journeys](docs/specifications/user-stories-and-journeys.md), [interaction specification](docs/specifications/product-interaction-specification.md), [domain model](docs/domain/domain-model.md), and [frontend architecture](docs/architecture/ui-architecture.md).

## Frontend application

This repository contains the M4F frontend application. It uses Next.js and React for routes, layouts, pages, reusable UI, and static HTML generation. Feature-owned domain and application workflows depend on ports; the current composition injects mock adapters for identity, data, persistence, and external integrations.

The root application composition explicitly injects mock data and workflow providers. Feature-specific mock read fixtures and workflow persistence live under each feature's `infrastructure` module; `src/platform/data` and `src/platform/mock` assemble them at the root. Feature UI consumes neutral workflow contracts from `src/platform/application`; the data provider context requires an explicit adapter and has no implicit mock fallback. The application has one current identity supplied by the mock identity adapter. Test fixtures cover alternate identities and capability combinations; no scenario selector is included in the product UI.

## Development

```bash
npm install
npm run dev
```

## Static production build

```bash
npm run build
```

Next.js static export writes deployable HTML, CSS, JavaScript, and assets to `out/`. OpenLiteSpeed serves those files directly; no Next.js production server is required. The browser can still communicate with independently deployed backend APIs.

`npm run build` builds the MkDocs site into `public/docs/` first, then exports the app, so `/docs` is included in `out/`. Install the docs toolchain once with `npm run docs:install`.

## Documentation build

```bash
python -m venv .venv-docs
source .venv-docs/bin/activate
python -m pip install -r requirements-docs.txt
mkdocs serve
mkdocs build --strict
```

Documentation builds are local; no GitHub Actions workflow is required.
