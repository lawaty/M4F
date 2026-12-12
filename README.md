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

## UI prototype
A high-fidelity, interactive UI workspace is available at `/prototype`. It currently demonstrates the authenticated application shell and first-pass screens for Community, Official Guides, Benefits, Coaching, Store, Team, and Profile. It is a visual prototype: demo figures and simulated actions are explicitly illustrative and are not production integrations.

## UI architecture
The initial application workspace is available at `/workspace/community` and is structured by product modules. Routes compose module screens; module UI consumes provider contracts through the shared provider context; demo providers are injected at the workspace composition root and can later be replaced by API/application-service adapters.

See [UI architecture](./docs/architecture/ui-architecture.md) for the structure and adapter replacement rules.

## Development
```bash
npm install
npm run dev
```

See [STATUS.md](./STATUS.md), [DECISIONS.md](./DECISIONS.md), and [NEXT.md](./NEXT.md).
