"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
  type Context,
} from "react";

import type { OnboardingRepository } from "@/modules/identity/application/onboarding-repository";
import type { MemberProfileRepository } from "@/modules/identity/application/member-profile-repository";
import type { ContentVisibilityRepository } from "@/modules/community/application/content-visibility-repository";
import type { CommunityInteractionRepository } from "@/modules/community/application/community-interaction-repository";
import type { MemberFollowRepository } from "@/modules/community/application/member-follow-repository";
import type { NotificationRepository } from "@/modules/notifications/application/notification-repository";
import type { SocialPostRepository } from "@/modules/community/application/social-post-repository";
import type { ContentReport, ModerationDecision } from "@/modules/community/domain/moderation";
import type { CoachingRequestRepository } from "@/modules/coaching/application/coaching-request-repository";
import type { GuideRequestRepository } from "@/modules/knowledge/application/guide-request-repository";
import type { GuideWorkspaceRepository } from "@/modules/knowledge/application/guide-workspace-repository";
import type { Guide } from "@/modules/knowledge/domain/guide";
import type { StoreRepository } from "@/modules/store/application/store-repository";
import {
  applicantApplicationView,
  type TeamApplication,
} from "@/modules/team/domain/application";
import {
  can,
  type Principal,
  type TeamCapability,
} from "@/modules/team/domain/capabilities";
import type {
  MembershipAudit,
  TeamMembership,
} from "@/modules/team/domain/membership";
import type { TopicRepository } from "@/modules/discovery/application/topic-repository";
import type { DiscoveryPreferencesRepository } from "@/modules/discovery/application/discovery-preferences-repository";
import { createGuideWorkflowActions } from "@/modules/knowledge/application/guide-workflow-actions";
import { createModerationWorkflowActions } from "@/modules/community/application/moderation-workflow-actions";
import { createTeamWorkflowActions } from "@/modules/team/application/team-workflow-actions";

import { createDemoRepositories } from "./demo-repositories";
import { demoScenarios, type DemoScenario } from "./demo-scenarios";
import { useGuideWorkflowPersistence } from "./use-guide-workflow-persistence";
import { useModerationWorkflowPersistence } from "./use-moderation-workflow-persistence";
import { useTeamWorkflowPersistence } from "./use-team-workflow-persistence";

export { type DemoScenario } from "./demo-scenarios";

interface WorkflowContextValue {
  scenario: DemoScenario;
  principal: Principal;
  selectScenario(value: DemoScenario): void;

  application: TeamApplication;
  applications: TeamApplication[];
  submit(evidence: string[]): void;
  decide(
    decision: "approve" | "reject" | "request_information",
    reason: string,
  ): void;
  reviewApplication(
    id: string,
    decision: "approve" | "reject" | "request_information",
    reason: string,
  ): void;
  addReviewerNote(id: string, body: string): void;
  resubmit(evidence: string[]): void;
  withdraw(): void;

  membership: TeamMembership;
  membershipAudits: MembershipAudit[];
  teamOnboardedMemberIds: string[];
  completeTeamOnboarding(acceptedCodeOfConduct: boolean): void;
  changeMembership(
    action: "suspend" | "reinstate" | "revoke",
    reason: string,
  ): void;
  changeTeamCapability(
    capability: TeamCapability,
    action: "grant_capability" | "revoke_capability",
    reason: string,
  ): void;

  guide: Guide;
  saveGuideDraft(title: string, body: string): void;
  submitGuideDraft(title: string, body: string): void;
  reviewGuideDraft(
    decision: "approve" | "request_changes",
    reason: string,
  ): void;
  publishApprovedGuide(): void;
  retirePublishedGuide(): void;

  reports: ContentReport[];
  moderationDecisions: ModerationDecision[];
  moderate(
    reportId: string,
    action: "dismiss" | "remove" | "warn",
    reason: string,
  ): void;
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

type TeamWorkflowContextValue = Pick<WorkflowContextValue,
  | "scenario" | "principal" | "selectScenario"
  | "application" | "applications" | "submit" | "decide" | "reviewApplication"
  | "addReviewerNote" | "resubmit" | "withdraw"
  | "membership" | "membershipAudits" | "teamOnboardedMemberIds"
  | "completeTeamOnboarding" | "changeMembership" | "changeTeamCapability"
  | "teamGovernance"
>;

type GuideWorkflowContextValue = Pick<WorkflowContextValue,
  | "scenario" | "principal" | "selectScenario" | "guide" | "saveGuideDraft" | "submitGuideDraft"
  | "reviewGuideDraft" | "publishApprovedGuide" | "retirePublishedGuide"
  | "guideRequests" | "guideWorkspace" | "notifications"
>;

type CoachingWorkflowContextValue = Pick<WorkflowContextValue,
  | "scenario" | "principal" | "selectScenario" | "notifications"
>;
type IdentityWorkflowContextValue = Pick<WorkflowContextValue, "principal" | "memberProfiles">;
type NotificationWorkflowContextValue = Pick<WorkflowContextValue, "principal" | "notifications">;
type StoreWorkflowContextValue = Pick<WorkflowContextValue,
  | "scenario" | "principal" | "selectScenario" | "notifications" | "storeRepository"
>;

type DiscoveryWorkflowContextValue = Pick<WorkflowContextValue,
  | "principal" | "topics" | "discoveryPreferences"
>;

type CommunityWorkflowContextValue = Pick<WorkflowContextValue,
  | "principal" | "socialPosts" | "topics" | "notifications" | "contentVisibility" | "communityInteractions" | "memberFollows"
>;

type ModerationWorkflowContextValue = Pick<WorkflowContextValue,
  | "principal" | "reports" | "moderationDecisions" | "moderate"
  | "submitReport" | "contentVisibility" | "notifications"
>;

const TeamWorkflowContext = createContext<TeamWorkflowContextValue | null>(null);
const GuideWorkflowContext = createContext<GuideWorkflowContextValue | null>(null);
const ModerationWorkflowContext = createContext<ModerationWorkflowContextValue | null>(null);
const CommunityWorkflowContext = createContext<CommunityWorkflowContextValue | null>(null);
const DiscoveryWorkflowContext = createContext<DiscoveryWorkflowContextValue | null>(null);
const CoachingWorkflowContext = createContext<CoachingWorkflowContextValue | null>(null);
const IdentityWorkflowContext = createContext<IdentityWorkflowContextValue | null>(null);
const NotificationWorkflowContext = createContext<NotificationWorkflowContextValue | null>(null);
const StoreWorkflowContext = createContext<StoreWorkflowContextValue | null>(null);

export function DemoWorkflowProvider({ children }: { children: ReactNode }) {
  const [scenario, setScenario] = useState<DemoScenario>("visitor");
  const [hydrated, setHydrated] = useState(false);
  const [repositories] = useState(() => createDemoRepositories());

  const [application, setApplication] = useState<TeamApplication>({
    id: "demo-application",
    applicantId: "demo-member",
    evidence: [],
    status: "draft",
  });
  const [applications, setApplications] = useState<TeamApplication[]>([
    {
      id: "demo-application",
      applicantId: "demo-member",
      evidence: [],
      status: "draft",
    },
    {
      id: "demo-application-2",
      applicantId: "demo-applicant-02",
      evidence: [
        "تحليل مباراة Ranked مع شرح القرارات",
        "مساهمات في نقاشات الـ Macro",
      ],
      status: "pending",
      history: [{
        action: "submitted",
        actorId: "demo-applicant-02",
        createdAt: "2026-12-08T12:00:00.000Z",
      }],
    },
    {
      id: "demo-application-3",
      applicantId: "demo-applicant-03",
      evidence: [
        "مجموعة أدلة تعليمية",
        "مراجعات لمحتوى لاعبين جدد",
      ],
      status: "pending",
      history: [{
        action: "submitted",
        actorId: "demo-applicant-03",
        createdAt: "2026-12-10T09:30:00.000Z",
      }],
    },
  ]);
  const [guide, setGuide] = useState<Guide>({
    id: "demo-guide",
    authorId: "demo-expert",
    title: "",
    body: "",
    status: "draft",
    revision: 0,
  });
  const [membership, setMembership] = useState<TeamMembership>({
    memberId: "demo-expert",
    status: "active",
    capabilities: ["guide:author"],
    contributionHistoryRetained: true,
  });
  const [membershipAudits, setMembershipAudits] = useState<MembershipAudit[]>([]);
  const [teamOnboardedMemberIds, setTeamOnboardedMemberIds] = useState<string[]>([]);

  const moderationRepository = repositories.moderation;
  const [reports, setReports] = useState<ContentReport[]>(() =>
    moderationRepository.list(),
  );
  const [moderationDecisions, setModerationDecisions] = useState<ModerationDecision[]>(
    () => moderationRepository.listDecisions(),
  );

  const {
    onboarding,
    socialPosts,
    topics,
    notifications,
    guideRequests,
    guideWorkspace,
    coachingRequests,
    storeRepository,
    memberProfiles,
    contentVisibility,
    communityInteractions,
    memberFollows,
    teamGovernance,
    discoveryPreferences,
  } = repositories;

  useEffect(() => {
    const syncScenario = () => {
      setScenario(
        repositories.session.hasActiveSession() ? "member" : "visitor",
      );
    };

    syncScenario();
    window.addEventListener("m4f:session-changed", syncScenario);
    return () => window.removeEventListener("m4f:session-changed", syncScenario);
  }, [repositories.session]);

  useTeamWorkflowPersistence(repositories.teamWorkflows, {
    hydrated,
    application,
    setApplication,
    applications,
    setApplications,
    membership,
    setMembership,
    membershipAudits,
    setMembershipAudits,
    teamOnboardedMemberIds,
    setTeamOnboardedMemberIds,
  });
  useGuideWorkflowPersistence(
    repositories.guideWorkflows,
    guide,
    setGuide,
    hydrated,
  );
  useModerationWorkflowPersistence(
    repositories.moderationWorkflows,
    moderationRepository,
    reports,
    setReports,
    moderationDecisions,
    setModerationDecisions,
    hydrated,
  );

  useEffect(() => {
    setHydrated(true);
  }, []);

  const principal = useMemo<Principal>(() => {
    const base = demoScenarios[scenario];

    if (base.memberId === membership.memberId) {
      if (!hydrated) {
        return { ...base, teamMember: false, capabilities: [] };
      }

      return membership.status === "active"
        ? {
            ...base,
            teamMember: true,
            capabilities: membership.capabilities,
          }
        : { ...base, teamMember: false, capabilities: [] };
    }

    if (teamOnboardedMemberIds.includes(base.memberId)) {
      return { ...base, teamMember: true, capabilities: [] };
    }

    return base;
  }, [scenario, membership, hydrated, teamOnboardedMemberIds]);

  const activeApplication =
    applications.find((item) => item.applicantId === principal.memberId) ||
    application;
  const visibleApplications = can(principal, "application:review")
    ? applications
    : applications
        .filter((item) => item.applicantId === principal.memberId)
        .map(applicantApplicationView);

  const teamActions = useMemo(
    () => createTeamWorkflowActions({
      principal,
      activeApplication,
      applications,
      setApplication,
      setApplications,
      membership,
      setMembership,
      setMembershipAudits,
      setTeamOnboardedMemberIds,
      notifications,
    }),
    [
      principal,
      activeApplication,
      applications,
      membership,
      notifications,
      setApplication,
      setApplications,
      setMembership,
      setMembershipAudits,
      setTeamOnboardedMemberIds,
    ],
  );
  const guideActions = useMemo(
    () => createGuideWorkflowActions(principal, guide, setGuide, notifications),
    [principal, guide, notifications, setGuide],
  );
  const moderationActions = useMemo(
    () => createModerationWorkflowActions({
      principal,
      repository: moderationRepository,
      contentVisibility,
      notifications,
      setReports,
      setDecisions: setModerationDecisions,
    }),
    [
      principal,
      moderationRepository,
      contentVisibility,
      notifications,
      setReports,
      setModerationDecisions,
    ],
  );

  const value = useMemo<WorkflowContextValue>(() => ({
    scenario,
    principal,
    selectScenario: setScenario,
    application: can(principal, "application:review")
      ? activeApplication
      : applicantApplicationView(activeApplication),
    applications: visibleApplications,
    membership,
    membershipAudits,
    teamOnboardedMemberIds,
    guide,
    reports,
    moderationDecisions,
    onboarding,
    socialPosts,
    topics,
    notifications,
    guideRequests,
    guideWorkspace,
    coachingRequests,
    storeRepository,
    memberProfiles,
    contentVisibility,
    communityInteractions,
    teamGovernance,
    discoveryPreferences,
    ...teamActions,
    ...guideActions,
    ...moderationActions,
  }), [
    scenario,
    principal,
    activeApplication,
    visibleApplications,
    application,
    membership,
    membershipAudits,
    teamOnboardedMemberIds,
    guide,
    reports,
    moderationDecisions,
    onboarding,
    socialPosts,
    topics,
    notifications,
    guideRequests,
    coachingRequests,
    storeRepository,
    memberProfiles,
    contentVisibility,
    communityInteractions,
    teamGovernance,
    discoveryPreferences,
    teamActions,
    guideActions,
    moderationActions,
  ]);

  const teamValue = useMemo<TeamWorkflowContextValue>(() => ({
    scenario: value.scenario,
    principal: value.principal,
    selectScenario: value.selectScenario,
    application: value.application,
    applications: value.applications,
    submit: value.submit,
    decide: value.decide,
    reviewApplication: value.reviewApplication,
    addReviewerNote: value.addReviewerNote,
    resubmit: value.resubmit,
    withdraw: value.withdraw,
    membership: value.membership,
    membershipAudits: value.membershipAudits,
    teamOnboardedMemberIds: value.teamOnboardedMemberIds,
    completeTeamOnboarding: value.completeTeamOnboarding,
    changeMembership: value.changeMembership,
    changeTeamCapability: value.changeTeamCapability,
    teamGovernance: value.teamGovernance,
  }), [
    value.scenario, value.principal, value.selectScenario, value.application,
    value.applications, value.submit, value.decide, value.reviewApplication,
    value.addReviewerNote, value.resubmit, value.withdraw, value.membership,
    value.membershipAudits, value.teamOnboardedMemberIds,
    value.completeTeamOnboarding, value.changeMembership, value.changeTeamCapability,
    value.teamGovernance,
  ]);
  const guideValue = useMemo<GuideWorkflowContextValue>(() => ({
    scenario: value.scenario,
    principal: value.principal,
    guide: value.guide,
    saveGuideDraft: value.saveGuideDraft,
    submitGuideDraft: value.submitGuideDraft,
    reviewGuideDraft: value.reviewGuideDraft,
    publishApprovedGuide: value.publishApprovedGuide,
    retirePublishedGuide: value.retirePublishedGuide,
    guideRequests: value.guideRequests,
    guideWorkspace: value.guideWorkspace,
    notifications: value.notifications,
    selectScenario: value.selectScenario,
  }), [
    value.scenario, value.principal, value.guide, value.saveGuideDraft, value.submitGuideDraft,
    value.reviewGuideDraft, value.publishApprovedGuide, value.retirePublishedGuide,
    value.guideRequests, value.guideWorkspace, value.notifications, value.selectScenario,
  ]);
  const coachingValue = useMemo<CoachingWorkflowContextValue>(() => ({
    scenario: value.scenario,
    principal: value.principal,
    selectScenario: value.selectScenario,
    notifications: value.notifications,
  }), [value.scenario, value.principal, value.selectScenario, value.notifications]);
  const identityValue = useMemo<IdentityWorkflowContextValue>(() => ({
    principal: value.principal,
    memberProfiles: value.memberProfiles,
  }), [value.principal, value.memberProfiles]);
  const notificationValue = useMemo<NotificationWorkflowContextValue>(() => ({
    principal: value.principal,
    notifications: value.notifications,
  }), [value.principal, value.notifications]);
  const storeValue = useMemo<StoreWorkflowContextValue>(() => ({
    scenario: value.scenario,
    principal: value.principal,
    selectScenario: value.selectScenario,
    notifications: value.notifications,
    storeRepository: value.storeRepository,
  }), [value.scenario, value.principal, value.selectScenario, value.notifications, value.storeRepository]);

  const discoveryValue = useMemo<DiscoveryWorkflowContextValue>(() => ({
    principal: value.principal,
    topics: value.topics,
    discoveryPreferences: value.discoveryPreferences,
  }), [value.principal, value.topics, value.discoveryPreferences]);

  const communityValue = useMemo<CommunityWorkflowContextValue>(() => ({
    principal: value.principal,
    socialPosts: value.socialPosts,
    topics: value.topics,
    notifications: value.notifications,
    contentVisibility: value.contentVisibility,
    communityInteractions: value.communityInteractions,
    memberFollows: value.memberFollows,
  }), [value.principal, value.socialPosts, value.topics, value.notifications, value.contentVisibility, value.communityInteractions, value.memberFollows]);

  const moderationValue = useMemo<ModerationWorkflowContextValue>(() => ({
    principal: value.principal,
    reports: value.reports,
    moderationDecisions: value.moderationDecisions,
    moderate: value.moderate,
    submitReport: value.submitReport,
    contentVisibility: value.contentVisibility,
    notifications: value.notifications,
  }), [
    value.principal, value.reports, value.moderationDecisions, value.moderate,
    value.submitReport, value.contentVisibility, value.notifications,
  ]);

  return (
      <TeamWorkflowContext.Provider value={teamValue}>
        <GuideWorkflowContext.Provider value={guideValue}>
          <ModerationWorkflowContext.Provider value={moderationValue}>
            <DiscoveryWorkflowContext.Provider value={discoveryValue}>
              <CoachingWorkflowContext.Provider value={coachingValue}>
                <IdentityWorkflowContext.Provider value={identityValue}>
                  <NotificationWorkflowContext.Provider value={notificationValue}>
                    <StoreWorkflowContext.Provider value={storeValue}>
                      <CommunityWorkflowContext.Provider value={communityValue}>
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

function useRequiredContext<T>(context: Context<T | null>, name: string): T {
  const value = useContext(context);
  if (!value) {
    throw new Error(`${name} is missing`);
  }
  return value;
}

export function useTeamWorkflows(): TeamWorkflowContextValue {
  return useRequiredContext(TeamWorkflowContext, "DemoWorkflowProvider");
}

export function useGuideWorkflows(): GuideWorkflowContextValue {
  return useRequiredContext(GuideWorkflowContext, "DemoWorkflowProvider");
}

export function useModerationWorkflows(): ModerationWorkflowContextValue {
  return useRequiredContext(ModerationWorkflowContext, "DemoWorkflowProvider");
}

export function useCommunityWorkflows(): CommunityWorkflowContextValue {
  return useRequiredContext(CommunityWorkflowContext, "DemoWorkflowProvider");
}

export function useDiscoveryWorkflows(): DiscoveryWorkflowContextValue {
  return useRequiredContext(DiscoveryWorkflowContext, "DemoWorkflowProvider");
}

export function useCoachingWorkflows(): CoachingWorkflowContextValue {
  return useRequiredContext(CoachingWorkflowContext, "DemoWorkflowProvider");
}
export function useIdentityWorkflows(): IdentityWorkflowContextValue {
  return useRequiredContext(IdentityWorkflowContext, "DemoWorkflowProvider");
}
export function useNotificationWorkflows(): NotificationWorkflowContextValue {
  return useRequiredContext(NotificationWorkflowContext, "DemoWorkflowProvider");
}
export function useStoreWorkflows(): StoreWorkflowContextValue {
  return useRequiredContext(StoreWorkflowContext, "DemoWorkflowProvider");
}
