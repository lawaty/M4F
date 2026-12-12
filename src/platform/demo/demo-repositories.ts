import { BrowserOnboardingRepository } from "@/modules/identity/infrastructure/browser-onboarding-repository";
import { DemoSocialPostRepository } from "@/modules/community/infrastructure/demo-social-post-repository";
import { DemoModerationRepository } from "@/modules/community/infrastructure/demo-moderation-repository";
import { DemoTopicRepository } from "@/modules/discovery/infrastructure/demo-topic-repository";
import { DemoNotificationRepository } from "@/modules/notifications/infrastructure/demo-notification-repository";
import { DemoGuideRequestRepository } from "@/modules/knowledge/infrastructure/demo-guide-request-repository";
import { DemoCoachingRequestRepository } from "@/modules/coaching/infrastructure/demo-coaching-request-repository";
import { DemoStoreRepository } from "@/modules/store/infrastructure/demo-store-repository";
import { BrowserMemberProfileRepository } from "@/modules/identity/infrastructure/browser-member-profile-repository";
import { createReport } from "@/modules/community/domain/moderation";
import { BrowserTeamWorkflowRepository } from "@/modules/team/infrastructure/browser-team-workflow-repository";
import { BrowserDemoSessionRepository } from "@/modules/identity/infrastructure/browser-demo-session-repository";
import { BrowserGuideWorkflowRepository } from "@/modules/knowledge/infrastructure/browser-guide-workflow-repository";
import { BrowserModerationWorkflowRepository } from "@/modules/community/infrastructure/browser-moderation-workflow-repository";
import { BrowserContentVisibilityRepository } from "@/modules/community/infrastructure/browser-content-visibility-repository";
import { BrowserMemberFollowRepository } from "@/modules/community/infrastructure/browser-member-follow-repository";
import { BrowserTeamGovernanceRepository } from "@/modules/team/infrastructure/browser-team-governance-repository";
import { BrowserCommunityInteractionRepository } from "@/modules/community/infrastructure/browser-community-interaction-repository";
import { BrowserGuideWorkspaceRepository } from "@/modules/knowledge/infrastructure/browser-guide-workspace-repository";
import { BrowserDiscoveryPreferencesRepository } from "@/modules/discovery/infrastructure/browser-discovery-preferences-repository";
import { LocalBrowserStorage } from "@/platform/data/local-browser-storage";

export function createDemoRepositories() {
  const storage = new LocalBrowserStorage();
  return {
    onboarding: new BrowserOnboardingRepository(storage),
    session: new BrowserDemoSessionRepository(storage),
    socialPosts: new DemoSocialPostRepository(),
    topics: new DemoTopicRepository(),
    discoveryPreferences: new BrowserDiscoveryPreferencesRepository(storage),
    notifications: new DemoNotificationRepository(storage),
    guideRequests: new DemoGuideRequestRepository(storage),
    coachingRequests: new DemoCoachingRequestRepository(storage),
    storeRepository: new DemoStoreRepository([], [], storage),
    memberProfiles: new BrowserMemberProfileRepository(storage),
    contentVisibility: new BrowserContentVisibilityRepository(storage),
    memberFollows: new BrowserMemberFollowRepository(storage),
    communityInteractions: new BrowserCommunityInteractionRepository(storage),
    teamWorkflows: new BrowserTeamWorkflowRepository(storage),
    teamGovernance: new BrowserTeamGovernanceRepository(storage),
    guideWorkflows: new BrowserGuideWorkflowRepository(storage),
    guideWorkspace: new BrowserGuideWorkspaceRepository(storage),
    moderationWorkflows: new BrowserModerationWorkflowRepository(storage),
    moderation: new DemoModerationRepository([
      createReport({
        id: "demo-report",
        reporterId: "demo-member",
        targetId: "sample-post",
        reason: "بلاغ تجريبي: محتوى يحتاج مراجعة بشرية",
      }),
    ]),
  };
}

export type DemoRepositories = ReturnType<typeof createDemoRepositories>;
