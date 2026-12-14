"use client";

import { createContext, useContext, type Context, type ReactNode } from "react";
import type { Principal, TeamCapability } from "@/modules/team/domain/capabilities";
import type { TeamApplication } from "@/modules/team/domain/application";
import type { MembershipAudit, TeamMembership } from "@/modules/team/domain/membership";
import type { Guide } from "@/modules/knowledge/domain/guide";
import type { ContentReport, ModerationDecision } from "@/modules/community/domain/moderation";
import type { OnboardingRepository } from "@/modules/identity/application/onboarding-repository";
import type { MemberProfileRepository } from "@/modules/identity/application/member-profile-repository";
import type { ContentVisibilityRepository } from "@/modules/community/application/content-visibility-repository";
import type { CommunityInteractionRepository } from "@/modules/community/application/community-interaction-repository";
import type { MemberFollowRepository } from "@/modules/community/application/member-follow-repository";
import type { NotificationRepository } from "@/modules/notifications/application/notification-repository";
import type { SocialPostRepository } from "@/modules/community/application/social-post-repository";
import type { CoachingRequestRepository } from "@/modules/coaching/application/coaching-request-repository";
import type { GuideRequestRepository } from "@/modules/knowledge/application/guide-request-repository";
import type { GuideWorkspaceRepository } from "@/modules/knowledge/application/guide-workspace-repository";
import type { StoreRepository } from "@/modules/store/application/store-repository";
import type { TopicRepository } from "@/modules/discovery/application/topic-repository";
import type { TeamGovernanceRepository } from "@/modules/team/application/team-governance-repository";
import type { DiscoveryPreferencesRepository } from "@/modules/discovery/application/discovery-preferences-repository";

interface ApplicationWorkflowShape {
  principal: Principal;
  application: TeamApplication;
  applications: TeamApplication[];
  submit(evidence: string[]): void;
  decide(decision: "approve" | "reject" | "request_information", reason: string): void;
  reviewApplication(id: string, decision: "approve" | "reject" | "request_information", reason: string): void;
  addReviewerNote(id: string, body: string): void;
  resubmit(evidence: string[]): void;
  withdraw(): void;
  membership: TeamMembership;
  membershipAudits: MembershipAudit[];
  teamOnboardedMemberIds: string[];
  teamWorkflowLoadError: boolean;
  teamWorkflowSaveError: boolean;
  retryTeamWorkflow(): void;
  completeTeamOnboarding(acceptedCodeOfConduct: boolean): void;
  changeMembership(action: "suspend" | "reinstate" | "revoke", reason: string): void;
  changeTeamCapability(capability: TeamCapability, action: "grant_capability" | "revoke_capability", reason: string): void;
  guide: Guide;
  saveGuideDraft(title: string, body: string): void;
  submitGuideDraft(title: string, body: string): void;
  reviewGuideDraft(decision: "approve" | "request_changes" | "reject", reason: string): void;
  publishApprovedGuide(): void;
  retirePublishedGuide(): void;
  reports: ContentReport[];
  moderationDecisions: ModerationDecision[];
  moderationWorkflowLoadError: boolean;
  moderationWorkflowSaveError: boolean;
  retryModerationWorkflow(): void;
  moderate(reportId: string, action: "dismiss" | "remove" | "warn", reason: string): void;
  submitReport(targetId: string, authorId: string, reason: string): void;
  onboarding: OnboardingRepository;
  socialPosts: SocialPostRepository;
  topics: TopicRepository;
  notifications: NotificationRepository;
  guideRequests: GuideRequestRepository;
  guideWorkspace: GuideWorkspaceRepository;
  coachingRequests: CoachingRequestRepository;
  storeRepository: StoreRepository;
  memberProfiles: MemberProfileRepository;
  contentVisibility: ContentVisibilityRepository;
  communityInteractions: CommunityInteractionRepository;
  memberFollows: MemberFollowRepository;
  teamGovernance: TeamGovernanceRepository;
  discoveryPreferences: DiscoveryPreferencesRepository;
}

export type TeamApplicationWorkflowShape = Pick<ApplicationWorkflowShape,
  | "principal"
  | "application" | "applications" | "submit" | "decide" | "reviewApplication"
  | "addReviewerNote" | "resubmit" | "withdraw"
  | "membership" | "membershipAudits" | "teamOnboardedMemberIds" | "teamWorkflowLoadError" | "teamWorkflowSaveError" | "retryTeamWorkflow"
  | "completeTeamOnboarding" | "changeMembership" | "changeTeamCapability"
  | "teamGovernance"
>;
export type GuideApplicationWorkflowShape = Pick<ApplicationWorkflowShape,
  | "principal" | "guide" | "saveGuideDraft" | "submitGuideDraft"
  | "reviewGuideDraft" | "publishApprovedGuide" | "retirePublishedGuide"
  | "guideRequests" | "guideWorkspace" | "notifications"
>;
export type CoachingApplicationWorkflowShape = Pick<ApplicationWorkflowShape, "principal" | "notifications" | "coachingRequests">;
export type IdentityApplicationWorkflowShape = Pick<ApplicationWorkflowShape, "principal" | "memberProfiles" | "onboarding">;
export type NotificationApplicationWorkflowShape = Pick<ApplicationWorkflowShape, "principal" | "notifications">;
export type StoreApplicationWorkflowShape = Pick<ApplicationWorkflowShape, "principal" | "notifications" | "storeRepository">;
export type DiscoveryApplicationWorkflowShape = Pick<ApplicationWorkflowShape, "principal" | "topics" | "discoveryPreferences">;
export type CommunityApplicationWorkflowShape = Pick<ApplicationWorkflowShape, "principal" | "socialPosts" | "topics" | "notifications" | "contentVisibility" | "communityInteractions" | "memberFollows">;
export type ModerationApplicationWorkflowShape = Pick<ApplicationWorkflowShape, "principal" | "reports" | "moderationDecisions" | "moderationWorkflowLoadError" | "moderationWorkflowSaveError" | "retryModerationWorkflow" | "moderate" | "submitReport" | "contentVisibility" | "notifications">;

export const TeamWorkflowContext = createContext<TeamApplicationWorkflowShape | null>(null);
export const GuideWorkflowContext = createContext<GuideApplicationWorkflowShape | null>(null);
export const ModerationWorkflowContext = createContext<ModerationApplicationWorkflowShape | null>(null);
export const CommunityWorkflowContext = createContext<CommunityApplicationWorkflowShape | null>(null);
export const DiscoveryWorkflowContext = createContext<DiscoveryApplicationWorkflowShape | null>(null);
export const CoachingWorkflowContext = createContext<CoachingApplicationWorkflowShape | null>(null);
export const IdentityWorkflowContext = createContext<IdentityApplicationWorkflowShape | null>(null);
export const NotificationWorkflowContext = createContext<NotificationApplicationWorkflowShape | null>(null);
export const StoreWorkflowContext = createContext<StoreApplicationWorkflowShape | null>(null);

function useRequiredContext<T>(context: Context<T | null>, name: string): T {
  const value = useContext(context);
  if (!value) throw new Error(`${name} is missing`);
  return value;
}

export function useTeamWorkflows(): TeamApplicationWorkflowShape {
  return useRequiredContext(TeamWorkflowContext, "ApplicationWorkflowProvider");
}
export function useGuideWorkflows(): GuideApplicationWorkflowShape {
  return useRequiredContext(GuideWorkflowContext, "ApplicationWorkflowProvider");
}
export function useModerationWorkflows(): ModerationApplicationWorkflowShape {
  return useRequiredContext(ModerationWorkflowContext, "ApplicationWorkflowProvider");
}
export function useCommunityWorkflows(): CommunityApplicationWorkflowShape {
  return useRequiredContext(CommunityWorkflowContext, "ApplicationWorkflowProvider");
}
export function useDiscoveryWorkflows(): DiscoveryApplicationWorkflowShape {
  return useRequiredContext(DiscoveryWorkflowContext, "ApplicationWorkflowProvider");
}
export function useCoachingWorkflows(): CoachingApplicationWorkflowShape {
  return useRequiredContext(CoachingWorkflowContext, "ApplicationWorkflowProvider");
}
export function useIdentityWorkflows(): IdentityApplicationWorkflowShape {
  return useRequiredContext(IdentityWorkflowContext, "ApplicationWorkflowProvider");
}
export function useNotificationWorkflows(): NotificationApplicationWorkflowShape {
  return useRequiredContext(NotificationWorkflowContext, "ApplicationWorkflowProvider");
}
export function useStoreWorkflows(): StoreApplicationWorkflowShape {
  return useRequiredContext(StoreWorkflowContext, "ApplicationWorkflowProvider");
}

export interface ApplicationWorkflowValues {
  team: TeamApplicationWorkflowShape;
  guide: GuideApplicationWorkflowShape;
  moderation: ModerationApplicationWorkflowShape;
  community: CommunityApplicationWorkflowShape;
  discovery: DiscoveryApplicationWorkflowShape;
  coaching: CoachingApplicationWorkflowShape;
  identity: IdentityApplicationWorkflowShape;
  notifications: NotificationApplicationWorkflowShape;
  store: StoreApplicationWorkflowShape;
}

/** Shared workflow mount point; concrete adapters supply the values, not the feature UI. */
export function ApplicationWorkflowProvider({
  values,
  children,
}: { values: ApplicationWorkflowValues; children: ReactNode }) {
  return (
    <TeamWorkflowContext.Provider value={values.team}>
      <GuideWorkflowContext.Provider value={values.guide}>
        <ModerationWorkflowContext.Provider value={values.moderation}>
          <DiscoveryWorkflowContext.Provider value={values.discovery}>
            <CoachingWorkflowContext.Provider value={values.coaching}>
              <IdentityWorkflowContext.Provider value={values.identity}>
                <NotificationWorkflowContext.Provider value={values.notifications}>
                  <StoreWorkflowContext.Provider value={values.store}>
                    <CommunityWorkflowContext.Provider value={values.community}>
                      {children}
                    </CommunityWorkflowContext.Provider>
                  </StoreWorkflowContext.Provider>
                </NotificationWorkflowContext.Provider>
              </IdentityWorkflowContext.Provider>
            </CoachingWorkflowContext.Provider>
          </DiscoveryWorkflowContext.Provider>
        </ModerationWorkflowContext.Provider>
      </GuideWorkflowContext.Provider>
    </TeamWorkflowContext.Provider>
  );
}
