# Application workflows

- Root composition: `src/app/layout.tsx` mounts `DataProvider`, `MockApplicationProvider`, and `WorkspaceShell`.
- Registration → contact verification → onboarding → Community is a normal application journey. The current identity adapter stores account/session state in browser storage; verification delivery is simulated and no email is sent.
- Sign-in and sign-out update the mock session. The shell reads the current principal from the identity workflow context and displays the account entry appropriate to that state.
- Onboarding is resumable by member identity and persists through the injected onboarding repository.
- Community feed and post interactions use feature repositories and mock read providers. Question and analysis workflows have distinct domain lifecycles.
- Discovery projects posts, canonical topics, guides, and visible member profiles from currently supplied mock data; it is not a production search index.
- Guide authoring, review, approval, publication, revision, and retirement use Knowledge domain transitions and repository contracts. Authors cannot review their own guides; publication is separately authorized.
- Team application, membership, capability changes, and audit history are distinct operations. Approved membership does not automatically grant all capabilities.
- Moderation decisions are human-reviewed, reasoned, and capability-checked. Reports and decisions are currently held by mock adapters.
- Benefits intentionally reports unconfigured policy values where product rules are not approved.
- Coaching requests are inquiries until real provider availability and booking integration exist.
- Store quote/order lifecycle uses mock adapters. Payment and fulfillment are simulated and must never be presented as externally confirmed.
- Notifications are presented in the header popover. Read state and preferences use mock repositories.
- Browser persistence is scoped to the current browser profile. It does not synchronize across devices or users.
- The current application uses a single mock identity. Test suites construct alternate principals and mock adapter outcomes directly; no application selector is provided.
- The static frontend can call remote APIs from the browser. Production API adapters require agreed base URLs, CORS, authentication, CSRF strategy where applicable, and secure session/token handling.
