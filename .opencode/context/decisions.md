# Current decisions

- M4F is one modular Next.js + React frontend application, not a collection of feature microservices.
- Next.js is used for development, routing, component composition, metadata, and static HTML generation. The production frontend is statically exported to `out/`.
- Backend services are independently deployable and may use any suitable server technology. The browser communicates with them through API adapters.
- The current application composition injects mock adapters behind feature-owned ports and data contracts.
- Mock adapters supply deterministic data, identity/session behavior, browser-local persistence, and simulated external integrations. They are replaceable infrastructure, not product behavior.
- Product journeys are ordinary routes and interactions. There is one current mock identity; alternate identities and permission states are test fixtures only.
- Domain and application rules must not depend on mock implementations.
- Team membership is distinct from explicitly assigned capabilities.
- Community and Knowledge contribution are one operational responsibility in the current team organization. Community posts and Official Guides remain distinct content models.
- Reputation penalties require explicit human review. Benefits, reputation thresholds, commercial values, topic governance, and moderation appeals must not be invented while unresolved.
- Arabic/RTL is the supported current locale. English/LTR parity remains unimplemented.
- Documentation describes current product requirements, architecture, implementation, and verification state. Do not add migration diaries or superseded-state narratives.
