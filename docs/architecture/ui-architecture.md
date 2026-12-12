# UI Architecture

**Status:** Initial implementation foundation.

## Intent

The UI is organized by product module. UI components depend on provider contracts, not on local storage, HTTP clients, database models, or a particular application-service implementation. The application composition root supplies the providers.

This is a modular monolith boundary, not a commitment to microservices.

## Current structure

```text
src/
  app/
    layout.tsx                 # single application composition root + shell
    page.tsx                   # Community feed at /
    guides/page.tsx            # route -> module UI
    benefits/page.tsx
    coaching/page.tsx
    store/page.tsx
    team/page.tsx
    profile/page.tsx
    workspace/                 # legacy URL redirects only
    community/page.tsx         # legacy URL redirect to /
    application.css            # shared application shell styles
  platform/
    data/
      contracts.ts             # provider-facing read models and interfaces
      demo-providers.ts        # initial demo adapters
      provider-context.tsx     # provider injection boundary
    ui/
      workspace-shell.tsx      # shared navigation and application frame
  modules/
    community/ui/
    knowledge/ui/
    benefits/ui/
    coaching/ui/
    store/ui/
    team/ui/
    identity/ui/
```

## Dependency direction

```text
Next.js route
    -> module UI
        -> provider contract (via useM4FData)
            <- provider implementation
                 <- demo fixtures now
                 <- API/application-service adapters later
```

- Route files stay thin: they select a module screen.
- Module UI owns presentation and interaction state for its feature.
- Provider contracts expose UI-facing read models and use cases; UI must not import demo fixtures directly.
- Demo providers are replaceable implementations, not the source of domain truth.
- The root application layout (`app/layout.tsx`) is the single composition root. It injects the current provider set using `DataProvider` and renders the shared shell around every application route.
- A future API adapter can implement the same interfaces and be supplied to `DataProvider`; the module UI should not need to know whether data came from HTTP, an application service, or fixtures.
- Shared shell components belong in `platform/ui`; feature-specific components belong inside their module.

## Replacing the demo adapters

1. Implement the relevant interface from `platform/data/contracts.ts` in an infrastructure adapter.
2. Map API/application-service responses into the provider read models. Do not pass database/ORM entities directly to UI.
3. Compose the real adapter set in `app/layout.tsx` and pass it to `DataProvider`.
4. Keep loading, empty, error, and permission states in the module UI.
5. Put mutations behind explicit provider methods/use cases before making the corresponding controls active.

## Current limitations

- The current provider contracts are read-oriented. Mutations (posting, answering, applying to the team, booking coaching, checkout, and profile updates) should be added per module when those vertical slices are implemented.
- Demo data is illustrative. It must not be treated as approved product policy, progression thresholds, prices, or entitlements.
- The community's existing localStorage implementation is a separate earlier slice. The root Community screen currently uses the provider boundary and fixtures; it is not yet wired to that repository.
- Authentication, authorization, contact verification, and server-side persistence are not implemented by this UI foundation.

## UI conventions

- Arabic/RTL is the current presentation default; all components must remain compatible with English/LTR.
- Use semantic HTML and accessible labels.
- Keep responsive behavior in shared tokens/components; do not fork the entire screen for mobile.
- No feature should grow into one giant page component. Extract feature components as behavior becomes real.
- Avoid generic abstractions until at least two real use cases need them.
