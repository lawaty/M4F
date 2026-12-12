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

export interface DemoWorkflowState {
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
  completeTeamOnboarding(acceptedCodeOfConduct: boolean): void;
  changeMembership(action: "suspend" | "reinstate" | "revoke", reason: string): void;
  changeTeamCapability(capability: TeamCapability, action: "grant_capability" | "revoke_capability", reason: string): void;
  guide: Guide;
  saveGuideDraft(title: string, body: string): void;
  submitGuideDraft(title: string, body: string): void;
  reviewGuideDraft(decision: "approve" | "request_changes", reason: string): void;
  publishApprovedGuide(): void;
  retirePublishedGuide(): void;
  reports: ContentReport[];
  moderationDecisions: ModerationDecision[];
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

type TeamDemoWorkflowState = Pick<DemoWorkflowState,
  | "scenario" | "principal" | "selectScenario"
  | "application" | "applications" | "submit" | "decide" | "reviewApplication"
  | "addReviewerNote" | "resubmit" | "withdraw"
  | "membership" | "membershipAudits" | "teamOnboardedMemberIds"
  | "completeTeamOnboarding" | "changeMembership" | "changeTeamCapability"
  | "teamGovernance"
>;
type GuideDemoWorkflowState = Pick<DemoWorkflowState,
  | "scenario" | "principal" | "selectScenario" | "guide" | "saveGuideDraft" | "submitGuideDraft"
  | "reviewGuideDraft" | "publishApprovedGuide" | "retirePublishedGuide"
  | "guideRequests" | "guideWorkspace" | "notifications"
>;
type CoachingDemoWorkflowState = Pick<DemoWorkflowState, "scenario" | "principal" | "selectScenario" | "notifications">;
type IdentityDemoWorkflowState = Pick<DemoWorkflowState, "principal" | "memberProfiles">;
type NotificationDemoWorkflowState = Pick<DemoWorkflowState, "principal" | "notifications">;
type StoreDemoWorkflowState = Pick<DemoWorkflowState, "scenario" | "principal" | "selectScenario" | "notifications" | "storeRepository">;
type DiscoveryDemoWorkflowState = Pick<DemoWorkflowState, "principal" | "topics" | "discoveryPreferences">;
type CommunityDemoWorkflowState = Pick<DemoWorkflowState, "principal" | "socialPosts" | "topics" | "notifications" | "contentVisibility" | "communityInteractions" | "memberFollows">;
type ModerationDemoWorkflowState = Pick<DemoWorkflowState, "principal" | "reports" | "moderationDecisions" | "moderate" | "submitReport" | "contentVisibility" | "notifications">;

export const TeamWorkflowContext = createContext<TeamDemoWorkflowState | null>(null);
export const GuideWorkflowContext = createContext<GuideDemoWorkflowState | null>(null);
export const ModerationWorkflowContext = createContext<ModerationDemoWorkflowState | null>(null);
export const CommunityWorkflowContext = createContext<CommunityDemoWorkflowState | null>(null);
export const DiscoveryWorkflowContext = createContext<DiscoveryDemoWorkflowState | null>(null);
export const CoachingWorkflowContext = createContext<CoachingDemoWorkflowState | null>(null);
export const IdentityWorkflowContext = createContext<IdentityDemoWorkflowState | null>(null);
export const NotificationWorkflowContext = createContext<NotificationDemoWorkflowState | null>(null);
export const StoreWorkflowContext = createContext<StoreDemoWorkflowState | null>(null);

function useRequiredContext<T>(context: Context<T | null>, name: string): T {
  const value = useContext(context);
  if (!value) throw new Error(`${name} is missing`);
  return value;
}

export function useTeamWorkflows(): TeamDemoWorkflowState {
  return useRequiredContext(TeamWorkflowContext, "DemoWorkflowProvider");
}
export function useGuideWorkflows(): GuideDemoWorkflowState {
  return useRequiredContext(GuideWorkflowContext, "DemoWorkflowProvider");
}
export function useModerationWorkflows(): ModerationDemoWorkflowState {
  return useRequiredContext(ModerationWorkflowContext, "DemoWorkflowProvider");
}
export function useCommunityWorkflows(): CommunityDemoWorkflowState {
  return useRequiredContext(CommunityWorkflowContext, "DemoWorkflowProvider");
}
export function useDiscoveryWorkflows(): DiscoveryDemoWorkflowState {
  return useRequiredContext(DiscoveryWorkflowContext, "DemoWorkflowProvider");
}
export function useCoachingWorkflows(): CoachingDemoWorkflowState {
  return useRequiredContext(CoachingWorkflowContext, "DemoWorkflowProvider");
}
export function useIdentityWorkflows(): IdentityDemoWorkflowState {
  return useRequiredContext(IdentityWorkflowContext, "DemoWorkflowProvider");
}
export function useNotificationWorkflows(): NotificationDemoWorkflowState {
  return useRequiredContext(NotificationWorkflowContext, "DemoWorkflowProvider");
}
export function useStoreWorkflows(): StoreDemoWorkflowState {
  return useRequiredContext(StoreWorkflowContext, "DemoWorkflowProvider");
}
