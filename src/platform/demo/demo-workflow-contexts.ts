"use client";

import { createContext, useContext, type Context } from "react";
import type { DemoScenario } from "./demo-scenarios";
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

export interface DemoWorkflowShape {
  scenario: DemoScenario;
  principal: Principal;
  selectScenario(value: DemoScenario): void;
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

export type TeamDemoWorkflowShape = Pick<DemoWorkflowShape,
  | "scenario" | "principal" | "selectScenario"
  | "application" | "applications" | "submit" | "decide" | "reviewApplication"
  | "addReviewerNote" | "resubmit" | "withdraw"
  | "membership" | "membershipAudits" | "teamOnboardedMemberIds" | "teamWorkflowLoadError" | "teamWorkflowSaveError" | "retryTeamWorkflow"
  | "completeTeamOnboarding" | "changeMembership" | "changeTeamCapability"
  | "teamGovernance"
>;
export type GuideDemoWorkflowShape = Pick<DemoWorkflowShape,
  | "scenario" | "principal" | "selectScenario" | "guide" | "saveGuideDraft" | "submitGuideDraft"
  | "reviewGuideDraft" | "publishApprovedGuide" | "retirePublishedGuide"
  | "guideRequests" | "guideWorkspace" | "notifications"
>;
export type CoachingDemoWorkflowShape = Pick<DemoWorkflowShape, "scenario" | "principal" | "selectScenario" | "notifications" | "coachingRequests">;
export type IdentityDemoWorkflowShape = Pick<DemoWorkflowShape, "principal" | "memberProfiles" | "onboarding">;
export type NotificationDemoWorkflowShape = Pick<DemoWorkflowShape, "principal" | "notifications">;
export type StoreDemoWorkflowShape = Pick<DemoWorkflowShape, "scenario" | "principal" | "selectScenario" | "notifications" | "storeRepository">;
export type DiscoveryDemoWorkflowShape = Pick<DemoWorkflowShape, "principal" | "topics" | "discoveryPreferences">;
export type CommunityDemoWorkflowShape = Pick<DemoWorkflowShape, "principal" | "socialPosts" | "topics" | "notifications" | "contentVisibility" | "communityInteractions" | "memberFollows">;
export type ModerationDemoWorkflowShape = Pick<DemoWorkflowShape, "principal" | "reports" | "moderationDecisions" | "moderationWorkflowLoadError" | "moderationWorkflowSaveError" | "retryModerationWorkflow" | "moderate" | "submitReport" | "contentVisibility" | "notifications">;

export const TeamWorkflowContext = createContext<TeamDemoWorkflowShape | null>(null);
export const GuideWorkflowContext = createContext<GuideDemoWorkflowShape | null>(null);
export const ModerationWorkflowContext = createContext<ModerationDemoWorkflowShape | null>(null);
export const CommunityWorkflowContext = createContext<CommunityDemoWorkflowShape | null>(null);
export const DiscoveryWorkflowContext = createContext<DiscoveryDemoWorkflowShape | null>(null);
export const CoachingWorkflowContext = createContext<CoachingDemoWorkflowShape | null>(null);
export const IdentityWorkflowContext = createContext<IdentityDemoWorkflowShape | null>(null);
export const NotificationWorkflowContext = createContext<NotificationDemoWorkflowShape | null>(null);
export const StoreWorkflowContext = createContext<StoreDemoWorkflowShape | null>(null);

function useRequiredContext<T>(context: Context<T | null>, name: string): T {
  const value = useContext(context);
  if (!value) throw new Error(`${name} is missing`);
  return value;
}

export function useTeamWorkflows(): TeamDemoWorkflowShape {
  return useRequiredContext(TeamWorkflowContext, "DemoWorkflowProvider");
}
export function useGuideWorkflows(): GuideDemoWorkflowShape {
  return useRequiredContext(GuideWorkflowContext, "DemoWorkflowProvider");
}
export function useModerationWorkflows(): ModerationDemoWorkflowShape {
  return useRequiredContext(ModerationWorkflowContext, "DemoWorkflowProvider");
}
export function useCommunityWorkflows(): CommunityDemoWorkflowShape {
  return useRequiredContext(CommunityWorkflowContext, "DemoWorkflowProvider");
}
export function useDiscoveryWorkflows(): DiscoveryDemoWorkflowShape {
  return useRequiredContext(DiscoveryWorkflowContext, "DemoWorkflowProvider");
}
export function useCoachingWorkflows(): CoachingDemoWorkflowShape {
  return useRequiredContext(CoachingWorkflowContext, "DemoWorkflowProvider");
}
export function useIdentityWorkflows(): IdentityDemoWorkflowShape {
  return useRequiredContext(IdentityWorkflowContext, "DemoWorkflowProvider");
}
export function useNotificationWorkflows(): NotificationDemoWorkflowShape {
  return useRequiredContext(NotificationWorkflowContext, "DemoWorkflowProvider");
}
export function useStoreWorkflows(): StoreDemoWorkflowShape {
  return useRequiredContext(StoreWorkflowContext, "DemoWorkflowProvider");
}
