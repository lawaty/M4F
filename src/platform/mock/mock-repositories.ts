import { BrowserOnboardingRepository } from "@/modules/identity/infrastructure/browser-onboarding-repository";
import { MockSocialPostRepository } from "@/modules/community/infrastructure/mock-social-post-repository";
import { MockModerationRepository } from "@/modules/community/infrastructure/mock-moderation-repository";
import { MockTopicRepository } from "@/modules/discovery/infrastructure/mock-topic-repository";
import { MockNotificationRepository } from "@/modules/notifications/infrastructure/mock-notification-repository";
import { MockGuideRequestRepository } from "@/modules/knowledge/infrastructure/mock-guide-request-repository";
import { MockCoachingRequestRepository } from "@/modules/coaching/infrastructure/mock-coaching-request-repository";
import { MockStoreRepository } from "@/modules/store/infrastructure/mock-store-repository";
import { BrowserMemberProfileRepository } from "@/modules/identity/infrastructure/browser-member-profile-repository";
import { createReport } from "@/modules/community/domain/moderation";
import { BrowserTeamWorkflowRepository } from "@/modules/team/infrastructure/browser-team-workflow-repository";
import { BrowserSessionRepository } from "@/modules/identity/infrastructure/browser-mock-session-repository";
import { BrowserGuideWorkflowRepository } from "@/modules/knowledge/infrastructure/browser-guide-workflow-repository";
import { BrowserModerationWorkflowRepository } from "@/modules/community/infrastructure/browser-moderation-workflow-repository";
import { BrowserContentVisibilityRepository } from "@/modules/community/infrastructure/browser-content-visibility-repository";
import { BrowserMemberFollowRepository } from "@/modules/community/infrastructure/browser-member-follow-repository";
import { BrowserTeamGovernanceRepository } from "@/modules/team/infrastructure/browser-team-governance-repository";
import { BrowserCommunityInteractionRepository } from "@/modules/community/infrastructure/browser-community-interaction-repository";
import { BrowserGuideWorkspaceRepository } from "@/modules/knowledge/infrastructure/browser-guide-workspace-repository";
import { BrowserDiscoveryPreferencesRepository } from "@/modules/discovery/infrastructure/browser-discovery-preferences-repository";
import { mockBrowserStorage } from "@/platform/data/mock-storage";
import type { BrowserStorage } from "@/platform/data/storage";

export function createMockRepositories(storage: BrowserStorage = mockBrowserStorage) {
  return {
    onboarding: new BrowserOnboardingRepository(storage),
    session: new BrowserSessionRepository(storage),
    socialPosts: new MockSocialPostRepository(),
    topics: new MockTopicRepository(),
    discoveryPreferences: new BrowserDiscoveryPreferencesRepository(storage),
    notifications: new MockNotificationRepository(storage),
    guideRequests: new MockGuideRequestRepository(storage),
    coachingRequests: new MockCoachingRequestRepository(storage),
    storeRepository: new MockStoreRepository([], [], storage),
    memberProfiles: new BrowserMemberProfileRepository(storage),
    contentVisibility: new BrowserContentVisibilityRepository(storage),
    memberFollows: new BrowserMemberFollowRepository(storage),
    communityInteractions: new BrowserCommunityInteractionRepository(storage),
    teamWorkflows: new BrowserTeamWorkflowRepository(storage),
    teamGovernance: new BrowserTeamGovernanceRepository(storage),
    guideWorkflows: new BrowserGuideWorkflowRepository(storage),
    guideWorkspace: new BrowserGuideWorkspaceRepository(storage),
    moderationWorkflows: new BrowserModerationWorkflowRepository(storage),
    moderation: new MockModerationRepository([
      createReport({
        id: "mock-report",
        reporterId: "mock-member",
        targetId: "sample-post",
        reason: "بلاغ محاكاة: محتوى يحتاج مراجعة بشرية",
      }),
    ]),
  };
}

export type MockRepositories = ReturnType<typeof createMockRepositories>;
