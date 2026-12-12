# Remaining prototype work

Current branch: `main`. The product owner will run and verify the source locally. Do not spend implementation time on local builds, lint, typecheck, browser verification, or CI. Focus on closing product journeys and delivering coherent source code.

## Remaining product work

1. **Language parity:** implement a real Arabic/English locale switch, route-preserving direction changes, and complete English copy across the shared shell and feature journeys. A language selector without translated screens is not completion.
2. **Guide governance polish:** add dedicated author/reviewer/publisher UI journey tests; the editor now warns before discarding unsaved work. The local authoring workspace now supports multiple drafts, revisions, review, publication, retirement, and explicit cross-tab conflict resolution and unsaved-draft protection.
3. **Team applications:** multi-applicant queue, per-applicant decisions/history, applicant personas, and reviewer-only evidence visibility are implemented in the local demo. Remaining: add dedicated UI journey coverage for reviewer queues, applicant revision, and private-note visibility.
4. **Identity and settings:** complete account settings and preference journeys, preserve intended destinations through sign-in, registration, and onboarding, and make the demo boundaries explicit. Safe internal redirects reject encoded protocol-relative paths and malformed escapes. Do not imply that browser-local identity is secure authentication.
5. **Community completeness:** owner-only edit/delete is implemented for local posts; comments are attributed and can be edited/deleted by their authors from post detail. Implemented: accessible media descriptions, tested upload type/size validation, explicit removal, local image-preparation progress/cancellation, pending/error publishing states, and fallback handling. Remaining: durable server-side media storage, a real searchable member index, and richer topic moderation/metadata beyond seeded demo data.
6. **Coaching and Store:** Store recipient correction is available until quote issuance; recipient IDs are numeric-validated and manager pricing drafts are isolated per quote. Coaching schedule input is wired into the domain transition, drafts are isolated per request, and past/invalid appointment times are rejected. Provider and manager workflows now cover coaching request review, accept/decline, scheduling, completion, quote issuance, payment simulation, and fulfillment transitions. Remaining: dedicated UI journey coverage and real provider integrations. Do not invent prices, availability, benefits, or payment/shipping outcomes.
7. **UI states and accessibility:** ensure all feature screens have useful loading, empty, error/retry, permission-denied, and success states; continue a manual screen-reader/keyboard/small-screen review. The shell now has a skip link and semantic navigation; notifications and the official guide reader have dialog focus management; visible focus, reduced motion, forced-colors, accessible selected states, and media-description support were added.

## Latest implementation note

- Discussion attribution now resolves member display names across post detail, feed comments, Explore, and topic feeds rather than exposing raw internal member IDs.\n- Reply, comment, analysis, and accepted-answer notifications carry the originating post route; notification destinations are centralized and covered by authored tests for internal-path safety and legacy feature fallbacks.\n- Added `docs/delivery/manual-verification-checklist.md` with a browser walkthrough for the implemented local journeys and explicit non-production boundaries.\n- Corrected a malformed duplicate `async` declaration in the Community publisher found during static source review; this was a source-level compile blocker, but no build/typecheck was run afterward.
- Profile display-name changes now propagate to the shared shell, composer, and locally rendered authored posts. Community media descriptions entered by the author are now carried into the post media metadata instead of being replaced with generic text.
- The language selector is intentionally not exposed: complete English copy and RTL/LTR route-preserving behavior are still unfinished. UI/E2E tests and manual browser/accessibility verification also remain outstanding.

## Product decisions and non-production boundaries

- Do not invent reputation thresholds, benefits amounts, eligibility, product prices, stock, coaching availability, or commercial terms. Benefits remain unconfigured until policy is approved.
- Real authentication, email verification/reset delivery, secure sessions, server-side authorization, database persistence, media storage, payment, fulfillment, and coaching provider integrations require backend/provider decisions.
- Search is limited to loaded demo content; a real search index/member directory is future backend work.
- Team, guide, moderation, coaching, Store, and notification data are browser-local demo state; they are not shared across accounts/devices.
- UI/E2E tests have not been implemented as a complete journey suite. Authored domain/adapter tests are not passing evidence because the product owner has asked that local validation be left to their machine.

## Architecture constraints

- Active repository: `lawaty/M4F`. Legacy reference only: `lawaty/moba-4fun-legacy`.
- Requirements: `docs/product/product-overview.md`, `docs/domain/domain-model.md`, `docs/specifications/product-interaction-specification.md`, and `docs/specifications/user-stories-and-journeys.md`.
- Keep Community media-first. Category, intent, and media format are independent.
- Team membership is not blanket authorization. Every privileged operation must enforce a capability.
- No automated reputation penalties. Human decisions require evidence and reason.
- No CI workflow unless explicitly requested.


## Latest UI polish

- Consolidated workspace component colors behind semantic CSS roles for surfaces, text, borders, accents, status, overlays, and shadows. Light and dark palettes now share the same roles; added persisted Lime, Ocean, Violet, and Rose accent presets in profile settings. No theme dependency was added because CSS custom properties are sufficient for this scope.
- Added delayed route-transition feedback in the shared shell: internal link navigation shows an immediate animated progress indicator; a skeleton overlay appears if the transition exceeds a short grace period. A minimum progress duration prevents the indicator from flashing on very fast/prefetched routes. Route-level `loading.tsx` remains available for Suspense-driven loading.
- Remaining: the product owner should visually review contrast and the four palettes in both light and dark modes, and confirm the transition timing on slower navigation. No local browser or automated checks were run.


## Architecture and code-quality migration

1. **Split the demo workflow coordinator:** `platform/demo/demo-workflows.tsx` still owns several unrelated state machines and side effects. Move team applications/membership, guide governance, and moderation into feature-scoped application services and providers; retain only a small root composition layer. Migrate consumers to feature-specific hooks rather than expanding the aggregate context.
2. **Finish browser-storage isolation:** team workflow persistence, demo session lookup, member-profile data, and following/hidden-content persistence now have repository adapters. Audit remaining feature UI and platform providers for direct browser storage access and migrate each remaining flow behind a port without changing stored keys or local journeys.
3. **Separate presentation from orchestration:** Benefits now uses a data hook and a render-focused screen. Public member profiles use a UI hook, a presentation screen, and an identity repository. Apply this pattern to the remaining oversized screens where it materially reduces mixed responsibilities.
4. **Validate architecture boundaries locally:** ESLint domain/application/UI import restrictions and coding standards are authored but have not been executed. Review any boundary false positives, then run the product owner's local lint/typecheck when requested. No source change in this pass is considered build-verified.

New standards: `docs/architecture/coding-standards.md`. Architecture progress and transitional debt: `docs/architecture/ui-architecture.md`.


## Architecture migration — next batch

1. Split `demo-workflows.tsx` into focused contexts/services for team applications and membership, guide governance, and moderation. Keep a small composition root and migrate feature screens to narrower hooks; avoid a single all-purpose context.
2. Extract application-level use cases for team/guide/moderation actions. The provider should compose use cases and expose state, not implement workflows inline.
3. Continue decomposing dense UI files (`community-page`, `social-post-detail`, `guides-page`, `team-page`, `profile-page`) into focused presentation components and feature hooks. Keep page components as composition layers.
4. Move remaining cross-screen browser persistence into feature-owned repositories. The generic browser-storage provider is a platform adapter, not a substitute for domain-specific repositories.
5. Apply consistent formatting and accessible component conventions. Do not claim full code-quality compliance until local lint/typecheck and user-run journeys pass.


## Architecture migration — next batch

1. Migrate the remaining multi-feature consumers off `useDemoWorkflows`; split the community feed's social-post, topic, identity, notification, and moderation dependencies into explicit feature hooks/contexts.
2. Remove moderation responsibilities from TeamPage's context contract by extracting the cross-feature moderation/reputation panels into their owning screens or dedicated components.
3. Decompose the dense community feed and post-detail components into feature hooks and focused presentation components. Move question/analysis/comment persistence behind community-owned repositories rather than raw browser storage calls.
4. Continue separating identity-owned member profile data from community-owned content visibility and moderation concerns.
5. Review the remaining platform composition root and feature UI for layer violations; update documentation only after source changes are complete. Local build/lint/typecheck and manual journey validation remain the user's validation step.


## Remaining scoped-context work

1. Migrate remaining `useDemoWorkflows` consumers (including coaching, store, profile, and other multi-domain screens) to narrow contexts or direct feature repositories.
2. Split the Team console's moderation/reputation surfaces out so Team workflow context no longer exposes moderation actions.
3. Extract community interactions (comments, Q&A, analysis contributions, saved/follow state) from page-owned local-storage orchestration into community-owned repositories.
4. Continue decomposing oversized page components. Keep the aggregate context only as a temporary compatibility adapter, then remove it after all consumers migrate.


## Remaining aggregate-context consumers

- Coaching page: scenario, principal, selectScenario, notifications.
- Profile page: principal.
- Notifications popover: notifications, principal.
- Store page: scenario, principal, selectScenario, notifications, store repository.

Add feature-scoped contexts for these consumers, then remove the aggregate compatibility hook once no feature screen imports it. The team console still combines team and moderation concerns; split that UI before narrowing its context further.


## Aggregate context removal
All 14 feature UI TSX files have been migrated away from `useDemoWorkflows`. The aggregate context is now unused by feature screens and should be removed from the composition root after a source-wide import scan confirms there are no non-UI consumers. Continue by extracting Community interactions into repositories and decomposing the largest screens.
