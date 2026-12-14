# Coding Standards

**Status:** Required conventions for new code; existing code is being migrated incrementally.

These standards are intended to keep M4F understandable as a modular monolith. They do not require adding frameworks or abstractions for their own sake.

## Module layout

Organize feature code by module and responsibility:

```text
src/modules/<feature>/
  domain/          # entities, value objects, policies, pure transitions
  application/     # use cases, orchestration contracts, repository ports
  infrastructure/ # browser/mock/API implementations of ports
  ui/              # route screens, presentation components, UI hooks
```

Not every module needs every directory. Add a layer when it has a real responsibility; do not create empty folders to satisfy a template.

## Dependency rules

- Domain depends on neither React/Next.js nor browser APIs, UI, or infrastructure.
- Application coordinates domain behavior and depends on domain types and ports. It does not import React, UI components, or concrete infrastructure adapters.
- Infrastructure implements application ports and owns browser storage, network access, and third-party SDKs.
- UI renders state and captures user intent. It consumes application/provider contracts and must not import infrastructure implementations or read/write browser storage directly.
- Composition roots select concrete adapters and inject them. Feature screens should not construct repositories.
- Dependencies point inward. A domain policy must not know which screen or storage engine called it.

## Components and hooks

- A page component composes the screen; it should not become the owner of every workflow.
- Presentation components receive explicit props and render. They should not fetch data, access storage, or decide domain policy.
- UI hooks may own React state/effects and translate provider results into screen state. Hooks must not become a second place for domain rules.
- Application use cases own multi-step business orchestration. Domain policies own invariants and valid state transitions.
- Keep loading, error, empty, permission-denied, and success states explicit. Retry must actually repeat the failed operation.
- Extract a component when it has a coherent visual responsibility or is reused; avoid abstractions that only rename a few lines.

## Data and persistence

- Define provider/repository interfaces in the application layer or a platform contract when genuinely cross-cutting.
- Name interfaces by capability, not implementation (for example, `MemberProfileRepository`, not `LocalStorageMemberProfileRepository`).
- Put mock/browser persistence in infrastructure. Keep serialization, key migration, malformed-data handling, and storage failures out of JSX.
- Do not expose database/ORM records directly to UI. Map them to stable read models.
- mock data and local browser state are not production identity, authorization, or shared persistence.
- Avoid storing duplicate representations of the same state unless a migration or explicit projection requires it.

## TypeScript and React

- Prefer explicit domain types and narrow unions over unbounded strings.
- Avoid `any`; use `unknown` at untrusted boundaries and validate before use.
- Use descriptive names; avoid compressed identifiers and multi-purpose functions.
- Keep imports grouped: framework/external, platform, feature/domain, then relative.
- Use functional state updates when the next value depends on the previous value.
- Effects must declare their real dependencies and clean up subscriptions/async work. Prefer cancellation or an active flag to allowing stale requests to update state.
- Do not suppress errors silently unless the operation is explicitly best-effort and the fallback is documented.
- Use semantic HTML, keyboard-operable controls, accessible names, visible focus, and reduced-motion-aware transitions.

## Styling and themes

- Use semantic CSS custom properties for surfaces, text, borders, accent, status, and overlays.
- Component styles must not hardcode theme-specific colors. Add palette values centrally in the theme definitions.
- Preserve RTL/LTR behavior; prefer logical CSS properties over left/right-specific properties.

## Quality and delivery

- Keep route files thin and keep feature-specific components inside their feature module.
- Do not mark a journey verified without actual passing evidence.
- Tests should cover domain invariants and important application workflows; UI journey tests should cover critical user paths.
- During the current application phase, source changes may be committed without running local validation at the product owner's request. In that case, explicitly report that builds, lint, typecheck, tests, and browser verification were not run.
- Do not add backend behavior, production security claims, or real-world commercial outcomes to browser-local mock flows.


### Browser storage access

Feature UI must not call `localStorage` or `sessionStorage` directly. Use the injected `BrowserStorage` provider for browser-local application state. Prefer a feature-owned repository when the data has domain meaning, lifecycle rules, migration behavior, or multiple consumers. The generic storage provider is a low-level adapter, not a replacement for feature repositories. The only intentional direct-storage exception is the root layout's pre-hydration theme bootstrap.


### Feature ownership and scoped composition

- Do not expose a universal feature-workflow context. Screens should consume the narrowest feature context or application repository they need.
- A composition root may assemble multiple feature providers, but its internal state object is not a public cross-feature API. Keep the composition root focused on wiring and avoid moving domain rules into it.
- Community owns social relationships, member follows, content visibility, authored posts, comments, Q&A, analysis, likes, saves, and moderation visibility. Identity owns profile and privacy data.
- Knowledge owns official-guide authoring workspaces and saved-guide preferences. Team owns membership governance, roster/audit, and reputation review state. Discovery owns topic-follow preferences.
- Keep serialization, storage schema migration, and browser-storage failure handling inside infrastructure adapters. UI hooks may orchestrate loading and React state but must not own storage keys or serialization formats.
- Feature UI must not import infrastructure adapters or access browser storage APIs directly.
