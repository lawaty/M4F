# M4F

M4F is an Arabic-first, RTL-first Mobile Legends: Bang Bang community and player-improvement platform.

## Product documentation
The current product and prototype baseline is maintained in this repository:
- [Product overview](./docs/product/product-overview.md)
- [Domain model and invariants](./docs/domain/domain-model.md)
- [Prototype wireframe and interaction flows](./docs/specifications/prototype-wireframe.md)
- [Prototype delivery scope](./docs/delivery/prototype-scope.md)

The broader product documentation is also published at https://m4f.drolez-apps.cloud/docs.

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
- Arabic/RTL and English/LTR are first-class; Light/Dark/System themes are supported.

## UI implementation
The single M4F application runs at `/`. Community is the root screen; Guides, Benefits, Coaching, Store, Team, and Profile are routes within the same application. Former `/workspace/*` URLs redirect to canonical routes. Thin Next.js routes compose feature screens under `modules/*/ui`; screens consume provider contracts from `platform/data` through the root application composition. Demo providers currently supply read models and can be replaced by API/application-service adapters.

See [UI architecture](./docs/architecture/ui-architecture.md) for dependency direction, current limitations, and adapter replacement rules.

## Development
```bash
npm install
npm run dev
```

See [STATUS.md](./STATUS.md), [DECISIONS.md](./DECISIONS.md), and [NEXT.md](./NEXT.md).
