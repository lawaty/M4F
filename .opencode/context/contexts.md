# Feature contexts

- **Identity** (`src/modules/identity/`): account lifecycle, contact verification, sign-in/recovery, session contract, onboarding, own/public profiles, privacy, and account preferences.
- **Community** (`src/modules/community/`): social posts, media metadata, comments, question/analysis response lifecycles, reactions, saves, follows, visibility, and reports.
- **Discovery** (`src/modules/discovery/`): canonical topics, topic follows, search projections, related content, and saved-content discovery.
- **Knowledge** (`src/modules/knowledge/`): official guides, requests, drafts, revisions, review, publication, retirement, and saved-guide projection.
- **Team** (`src/modules/team/`): applications, approval, conduct acceptance, membership, capability grants, roster, governance, and audit.
- **Moderation** is a distinct capability/domain workflow owned by Community moderation contracts; Team screens may compose moderation operations but Team membership is not the moderation domain.
- **Benefits** (`src/modules/benefits/`): benefit definitions, eligibility, grants, and entitlement resolution.
- **Coaching** (`src/modules/coaching/`): offerings, requests, provider decisions, and session lifecycle.
- **Store** (`src/modules/store/`): catalogue, quotes, orders, payment boundary, fulfillment, and financial lifecycle concepts.
- **Notifications** (`src/modules/notifications/`): notification records, safe destinations, read state, and preferences.
- Community and Knowledge contribution are one operational team responsibility for now. A team member may receive multiple explicitly assigned capabilities; membership alone grants no blanket permissions.
- Shared platform concerns live under `src/platform/`: data contracts/read providers, mock application composition, browser storage, appearance preferences, and shared UI shell.
