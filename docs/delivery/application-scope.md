# Frontend Application Scope

## Objective

Build the actual M4F frontend application: routes, pages, reusable components, application workflows, domain policies, data contracts, and integration boundaries. Current data and service integrations are supplied by mock adapters. This is the product application, not a disposable screen set or separate demonstration mode.

## Included

- Unified Next.js/React application and responsive shell.
- Product routes and page composition for agreed journeys.
- Reusable presentation components, forms, navigation, loading/empty/error/permission states, accessibility, and theme preferences.
- Feature-owned domain models, application use cases, repository/service ports, and infrastructure adapters.
- Deterministic mock read models and workflow adapters.
- Browser-persistent mock repositories behind injected storage contracts where useful.
- Mock identity/session state consumed through the identity contract.
- Adapter outcomes for success, empty, partial, delayed, denied, failure, corrupt data, and conflicts.
- Domain, application, adapter-contract, component, and cross-route tests.
- Traceability from stories to routes, modules, adapters, and verification.

## Excluded from this frontend workstream

Production backend/database, secure authentication and server authorization, real email/SMS, game-account verification, durable media hosting/transcoding, push notifications, real coaching availability/calendar, payment, inventory, shipping, and distributor fulfillment.

These exclusions do not justify weakening frontend contracts. Production integrations implement existing ports or require an explicit architecture decision if a contract is insufficient.

## Architecture constraints

- No premature microservices.
- Domain rules do not live only in React components or mock adapters.
- UI depends on application contracts, not concrete infrastructure.
- Mock and production adapters implement the same contracts.
- Mock identities are configuration/test fixtures, not product roles.
- No user-facing journey/story/persona selector; alternate identity and permission states are tested.
- Team membership is distinct from explicitly assigned capabilities.
- Community and Knowledge are one operational contribution responsibility for current team organization, while their content models remain distinct.
- No GitHub Actions workflow unless explicitly requested.

## Vertical-slice definition of done

The agreed journey and alternatives are implemented in actual routes; domain transitions and invariants are explicit and tested; application use cases and adapters cover success, invalid input, authorization, and failure; UI states are present; UI invokes operations through injected ports; mock limitations are explicit; story-to-code/test traceability is updated; applicable tests pass and mounted browser journeys are manually verified before claiming completion.
