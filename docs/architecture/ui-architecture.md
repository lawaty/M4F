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


## Module boundaries and implementation status

The repository is moving toward the dependency rules in [Coding Standards](./coding-standards.md). This is an incremental refactor, not a claim that every existing screen has already reached the target.

### Current implementation

- Feature repository ports now exist for guide requests, coaching requests, and Store workflows. Their demo implementations live in each feature's infrastructure layer and are injected through the demo composition provider.
- Identity directory reads are provided by the identity provider contract; Explore and public profiles no longer import the seeded directory fixture directly.
- Public member profile persistence is behind the `MemberProfileRepository` application port. Its browser adapter owns local profile data, hidden-content filtering, following state, and compatibility with the legacy following key. The page delegates orchestration to a UI hook and keeps rendering in the screen component.
- Benefits loading/retry state is handled by a feature UI hook; the screen component focuses on rendering the explicit loading, error, empty, and populated states.
- UI modules should not import concrete infrastructure adapters. A source review before this update found no such imports in the scanned UI files.

### Known transitional debt

- `platform/demo/demo-workflows.tsx` remains a large cross-feature provider. It still coordinates team application, guide governance, moderation, membership, notification side effects, and repository composition. The next architectural step is to split these into feature-scoped application services/providers and a small composition root. Do not add new unrelated workflows to this provider.
- Some older UI flows still own browser persistence or combine data orchestration with presentation. Migrate them feature by feature behind application ports; do not perform broad mechanical rewrites that risk changing user journeys.
- The top-level data provider currently exposes read models, while demo workflow repositories cover several mutation paths. These are distinct boundaries and should not be collapsed into one universal provider.
- ESLint import restrictions establish initial domain/application/UI boundaries, but they have not been run or validated in this implementation session. Treat them as guardrails pending the product owner's local lint run.

### Target composition

```text
app/layout.tsx
  -> platform composition root
      -> feature application services / workflow providers
          -> application ports
              <- infrastructure adapters (demo now, backend later)

route
  -> feature screen
      -> feature UI hook (React state/effects)
          -> application/provider contract
      -> presentational components
```

The UI hook is a React presentation adapter, not the application layer. Domain code remains framework-independent. Browser APIs and persistence remain infrastructure concerns. No backend is introduced by this architecture work.


### Feature-owned persistence and browser storage

- Team workflow persistence now stores only team-owned state. Guide authoring/governance and moderation each have their own application repository contract and browser adapter.
- The previous combined demo workflow snapshot remains a read-only migration source. New writes go to separate feature-owned keys; the migration does not overwrite the old snapshot while other feature adapters still need to read it.
- The coaching screen now delegates asynchronous data loading and request persistence to `use-coaching-data`, and request creation/transitions to `use-coaching-actions`.
- Browser storage is exposed as a platform provider contract and implemented by `LocalBrowserStorage`. Feature UI consumes the provider rather than calling `localStorage` directly. A source scan of the current 17 feature UI TSX files found no direct local/session storage references after this migration.
- The early theme script in the root layout is an intentional exception: it reads the theme before React hydration to avoid a first-paint flash. It is a bootstrap concern, not feature UI persistence.

This improves ownership boundaries but does not complete the overall separation: the demo workflow context still combines scenario selection, team actions, guide actions, moderation actions, and repositories. Its next refactor should create feature-scoped contexts/use cases rather than adding more properties to the aggregate context.


### Workflow action ownership

Team application/membership, guide governance, and moderation actions are now defined as feature application services (`team-workflow-actions`, `guide-workflow-actions`, and `moderation-workflow-actions`). The demo provider composes them with injected repositories and state-update ports. The provider is still an aggregate compatibility context; feature-specific contexts and consumer migration remain future work.


## Feature-scoped workflow contexts

The demo composition root currently exposes a compatibility aggregate context while also publishing separately memoized Team, Guide, and Moderation contexts. Feature screens should consume the narrowest context that supplies their required use cases. This reduces accidental coupling and avoids re-rendering those consumers for unrelated changes when their scoped value is stable. The aggregate context is transitional and should not be the default for new screens.

Current migrations:
- TeamPage → Team workflow context (temporarily includes moderation operations because its current console combines team governance and moderation/reputation tools).
- GuidesPage → Guide workflow context.
- SocialPostDetail → Moderation workflow context (for identity and report actions).

Do not move moderation into the Team bounded context to preserve this transitional screen. Split the team console and migrate the remaining community feed before removing the compatibility aggregate.


The Community workflow context now exposes only principal, social-post, topic, and notification dependencies. CommunityPage consumes it rather than the aggregate compatibility context. The Team, Guide, Moderation, and Community contexts are independently memoized. Some consumers still use the aggregate context and should migrate before it is removed.


Discovery now has its own memoized context containing only the principal and topic repository. Explore, Saved, and Topic detail pages consume it. Together with the Community, Guide, Team, and Moderation contexts, this narrows dependencies for the migrated feature screens. The aggregate compatibility context remains only for the four consumers listed in `NEXT.md` and must be removed after their migration.


The Coaching, Identity, Notifications, and Store screens now consume their own memoized workflow contexts. A source-only scan of the 17 feature UI TSX files found no remaining aggregate-hook consumers. The aggregate context is retained only as a transitional composition-root artifact until a source-wide scan confirms no non-UI imports and it can be removed safely.


## Current architecture state — 2026-12-13

The earlier sections below describe the migration sequence and contain historical snapshots. Current state supersedes statements that the aggregate workflow context is still exposed to feature screens.

- The aggregate `WorkflowContext` and `useDemoWorkflows` hook have been removed. Feature screens use independently memoized Team, Guide, Moderation, Community, Discovery, Coaching, Identity, Notifications, and Store contexts.
- TeamPage obtains moderation state/actions from the Moderation context separately; the Team context now exposes team governance only.
- Community owns content visibility, member follows, authored posts, comments, question/analysis workflows, likes, saves, and following interactions through application ports and browser adapters. Identity's profile repository no longer exposes those capabilities.
- Knowledge owns guide workspace drafts, saved guide IDs, and cross-tab draft-change subscription through a feature repository.
- Team owns roster/audit and reputation persistence through a governance repository and a UI state hook.
- Discovery owns followed-topic preferences through its own repository.
- The generic BrowserStorage adapter is injected into browser infrastructure. The 17 feature UI TSX files have no direct browser storage API calls. The root layout's pre-hydration theme bootstrap remains a deliberate exception.
- `demo-workflows.tsx` no longer constructs a runtime aggregate state object. It composes each scoped feature context directly from its state and action services. Team, Guide, and Moderation state are delegated to separate demo hooks; context contracts/providers/hooks live in `demo-workflow-contexts.ts`. The root still owns scenario/principal resolution and composition, but it does not expose a universal feature context.
- Large page components still mix view markup with some interaction orchestration. Continue extracting focused hooks and presentation components, especially Community feed/post detail, Guides, Team, Profile, and Store.
- No build, lint, typecheck, tests, CI, or browser validation was run in this migration.


### Additional UI orchestration extraction — 2026-12-13

- Community feed state, asynchronous loading, member interaction hydration, and browser persistence are delegated to `use-community-feed-state`.
- Post-detail loading, hidden-content filtering, comment/question/analysis hydration, and persistence are delegated to `use-social-post-detail-data`.
- Guide workspace hydration, draft persistence, cross-tab conflict subscription, and saved-guide preferences are delegated to `use-guide-workspace-state`.
- Team roster/reputation persistence is delegated to `use-team-governance-data`.
- Profile settings loading and local actions are delegated to `use-profile-settings`.
- Store catalogue loading, quote/order state, and simulated quote/payment/fulfillment actions are delegated to `use-store-workflow`.
- These hooks separate data/orchestration from page rendering, but Community and post-detail still contain some event handlers and several pages still have large inline presentation blocks. Further component decomposition remains.


The demo composition root has been reduced again. Team application/membership state, Guide governance state, and Moderation state/hydration are delegated to dedicated demo hooks. Feature context contracts, provider instances, and consumer hooks live in `demo-workflow-contexts.ts`; `demo-workflows.tsx` now focuses on composition and action-service wiring. The root remains a cross-feature composition point, but no longer owns all feature state directly or exposes an aggregate context.

- Identity now owns an `IdentityAuthRepository` for demo account, pending registration, verification, password-reset, session, and return-path persistence, plus a `ProfileSettingsRepository` for profile/privacy and local account closure. Notification preferences and appearance are separate repositories. Profile/auth UI hooks now delegate serialization and storage-key behavior to these adapters; the shared shell reads theme/accent through the appearance repository.
- The latest source scan of all 17 feature UI TSX files found no direct local/session storage APIs, no `BrowserStorage` key operations, and no `useDemoWorkflows` imports. This is limited to those TSX files and is not a compilation or full source audit.


### Community page decomposition — 2026-12-13

- `use-community-feed-state` owns feed loading and interaction hydration/persistence.
- `use-community-composer` owns post composition, media validation/upload progress, and publish orchestration.
- `use-community-feed-actions` owns author edits/deletes, comments, likes, saves, follows, and sharing actions.
- `community-post-card` owns the reusable post presentation and delegates all actions through callbacks.
- `use-social-post-detail-data` owns detail loading and Q&A/analysis/comment hydration/persistence.
- `use-social-post-detail-actions` owns Q&A, analysis, comment editing, reporting, and local author post-management actions.
- The page components now mostly compose hooks and present views, though their large inline composer/feed/detail sections still merit smaller presentation-component extraction.


### Guide workflow orchestration — 2026-12-13

- `use-guide-workspace-state` owns draft hydration, saved-guide preferences, and cross-tab conflict state.
- `use-guide-authoring-actions` coordinates create/save/submit/review/publish/retire intents while delegating valid transitions and capability checks to the Guide domain/team policy.
- `use-guide-request-workflow` owns guide-request hydration, duplicate checks, lifecycle transitions, repository persistence, and requester notifications.
- GuidesPage composes these hooks and presents the authoring, request, and published-library journeys. Its remaining debt is primarily large inline presentation markup and the Team governance screen's remaining orchestration/view composition.
- This is a source refactor only; no build, lint, typecheck, test, CI, or browser verification was run.


### Team governance orchestration — 2026-12-13

- `use-team-governance-data` owns roster/reputation hydration and persistence.
- `use-team-governance-actions` owns membership lifecycle changes, capability grants/revocations, member additions, and reputation decisions/reversals. Domain functions remain responsible for validating transitions and authorization.
- `use-team-contribution-paths` owns contribution-path loading, retry, and loading/error state.
- TeamPage still composes application review, applicant onboarding, moderation, roster, and reputation surfaces in one large screen. The next UI refactor should split these into feature-specific presentation components without moving authorization or domain rules into JSX.

- Published-guide cards are rendered by `GuideLibrary`; the Team roster/capability console is rendered by `TeamRosterPanel`. Both are presentation components driven by explicit props and callbacks, while the parent screens compose them with feature hooks.

### Browser storage and demo workflow adapter alignment — 2026-12-13

The demo composition root creates one LocalBrowserStorage adapter and injects it into browser-backed feature repositories. Onboarding, guide requests, coaching requests, Store quotes/orders, team governance/workflows, guide governance/workflows, moderation workflows, community interactions/visibility/follows, profile/auth settings, notifications, and appearance preferences now keep browser persistence in infrastructure adapters rather than feature UI components.

The workspace shell and feature screens consume scoped workflow contexts and provider contracts. Demo display-name resolution also receives the injected BrowserStorage dependency; it no longer reaches into browser storage directly. The root layout's pre-hydration theme bootstrap remains the deliberate exception because it must apply theme tokens before React hydration.

These adapters are still local demo implementations. They do not imply cross-device synchronization, production authentication, secure server authorization, real email delivery, payment, booking, inventory, or fulfillment. No build, lint, typecheck, test, CI, or browser validation was run for this continuation.
