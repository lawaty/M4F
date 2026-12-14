# Architecture

- M4F is one Next.js + React frontend application. Community is the root route; Guides, Benefits, Coaching, Store, Team, Identity, Profile, Explore, Saved, and other product surfaces are routes in the same application.
- Next.js is the frontend development/build framework. Static export writes the deployable site to `out/`; production static hosting does not require a Next.js server.
- Root composition is `src/app/layout.tsx`: `DataProvider`, `MockApplicationProvider`, and `WorkspaceShell`.
- Feature modules live under `src/modules/<feature>/` and own `domain/`, `application/`, `infrastructure/`, and `ui/` responsibilities as applicable.
- Platform composition and shared concerns live under `src/platform/`: `data/` contains shared data contracts and mock read providers; `mock/` composes mock repositories and feature workflow contexts; `preferences/` owns appearance preferences; `ui/` owns the shared shell.
- Dependency direction is route → feature UI → application workflow/use case → domain policy and port → injected adapter. UI must not import concrete infrastructure implementations or storage formats.
- Domain code is independent of React, Next.js, browser storage, HTTP clients, and provider SDKs.
- Application ports belong to the feature that owns the capability. Mock and production adapters implement the same contracts.
- Browser storage is a local mock persistence adapter. It is not shared persistence, secure authentication, or an authorization boundary.
- The application uses one current mock identity. Alternate principals and capability combinations are test fixtures; they are not selectable through the product UI.
- Team membership and capabilities are separate. Community and Knowledge contribution are one operational team responsibility for the current organization; their content models remain distinct.
- `/` is Community. `/community` is an alternate route alias. Notifications are presented in the header popover; `/notifications` redirects to the root route.
- Static export supports browser-side API calls. Any requirement for request-time server rendering, middleware, or Next.js API routes needs an explicit architecture decision.
- See `docs/architecture/ui-architecture.md`, `docs/domain/domain-model.md`, and `docs/delivery/application-implementation-baseline.md` for current detail.
