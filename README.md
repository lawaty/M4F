# M4F

M4F is an Arabic-first, RTL-first Mobile Legends: Bang Bang community and player-improvement platform.

## Documentation
Start at the [M4F documentation index](./docs/README.md) for the complete navigable documentation set, including product/domain decisions, all 18 journeys and 48 user stories, screen-level interactions, code-review traceability, test coverage, and the preserved legacy archive.

Key entry points:
- [User stories and journeys](./docs/specifications/user-stories-and-journeys.md)
- [Screen and interaction specification](./docs/specifications/product-interaction-specification.md)
- [Story & journey review matrix](./docs/delivery/story-journey-review-matrix.md)
- [Manual verification checklist](./docs/delivery/manual-verification-checklist.md)
- [Legacy documentation archive](./docs/reference/legacy/README.md)

Build and preview the documentation site locally with MkDocs (see the commands below).

## Repository boundaries
- This repository, lawaty/M4F, is the active prototype and implementation foundation.
- The former Store/mobile funnel repository is now lawaty/moba-4fun-legacy. Treat it as legacy/reference material only.
- Do not inherit the legacy M4F implementation or architecture.
- Reuse proven Store backend capabilities selectively only after shared Identity and Benefits contracts are defined. Rebuild Store UI and customer journeys.

## Product rules
- Expertise, contribution reputation, engagement progression, and approved team membership are distinct.
- M4F Expert Team Member is an approved organizational role; expertise eligibility alone is not acceptance.
- Official guides are distinct from community posts and governed by team permissions.
- Benefits are centralized and consumed by Store, Coaching, and future features.
- Reputation penalties require authorized human review; no automated penalties.
- Arabic/RTL is the implemented locale. English/LTR parity is deferred; no locale selector is exposed. Light/Dark/System themes are supported.

## UI implementation
The single M4F application runs at `/`. Community is the root screen; Explore, Saved, Guides, Benefits, Coaching, Store, Team, and Profile are routes within the same application. Thin Next.js routes compose feature screens under `modules/*/ui`. Feature-owned domain/application workflows use browser-backed repositories behind injected storage; the root demo composition supplies local personas and adapters. These are browser-local simulations, not production authentication, shared persistence, or server authorization.

See [UI architecture](./docs/architecture/ui-architecture.md) for dependency direction, current limitations, and adapter replacement rules.

## Development
Local UI development uses the Next.js dev server only:
```bash
npm install
npm run dev
```

## Build and serve the static application
The product is a static export. Next.js is used only as the front-end UI framework; there is no Node/Next.js production server and `npm start` is not part of the workflow.
```bash
npm run build
```
This writes the deployable site to `out/`. Serve that directory with the deployment static host (OpenLiteSpeed); no Node process is required. See [D-011](./DECISIONS.md) for the decision.

## Build the documentation site
```bash
python -m venv .venv-docs
source .venv-docs/bin/activate
pip install -r requirements-docs.txt
mkdocs serve
# or produce the static site in public/docs
mkdocs build --strict
```

See [STATUS.md](./STATUS.md), [DECISIONS.md](./DECISIONS.md), and [NEXT.md](./NEXT.md).
