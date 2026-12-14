# Engineering conventions

- Keep `src/app/**/page.tsx` route files thin. Compose feature-owned page components from `src/modules/*/ui/`.
- Keep domain transitions and invariants in pure TypeScript under `domain/`; colocate unit tests.
- Application workflows coordinate domain operations and repository/service ports. Keep ports in the owning feature's `application/` directory.
- Infrastructure adapters implement ports. The current composition injects mock adapters; future API/provider adapters must implement the same contracts.
- Do not import mock fixtures, concrete repositories, browser storage, or HTTP clients directly into feature UI.
- Do not access localStorage keys from UI components. Inject `BrowserStorage` into infrastructure adapters.
- Use feature-scoped workflow contexts. Do not introduce a universal context containing every feature's operations.
- UI must expose loading, populated, empty, partial, denied, conflict, and recoverable failure states where relevant.
- Never turn corrupt/unavailable persisted data into a successful empty state.
- Authorization is enforced by domain/application operations. Hiding a UI control is not sufficient; production APIs must enforce permissions server-side.
- Team membership is separate from capabilities. Test both allowed and denied operations.
- Use deterministic mock fixtures for data and identity tests. Do not add a user-facing scenario/persona selector.
- External effects such as email, verification delivery, payments, booking, media hosting, and notifications must be clearly represented as mock or unavailable.
- Keep secrets out of the static frontend bundle. Browser API requests use public configuration only; sensitive credentials remain server-side.
- Preserve Arabic/RTL as the current supported locale. Do not expose an unfinished locale selector.
- Use the TDD workflow in `docs/delivery/tdd-delivery-plan.md`; update story-to-code/test traceability when behavior changes.
- Do not add hosted CI workflows unless explicitly requested.
