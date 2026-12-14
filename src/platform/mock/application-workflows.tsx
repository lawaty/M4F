"use client";

import {
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  applicantApplicationView,
} from "@/modules/team/domain/application";
import {
  can,
  type Principal,
} from "@/modules/team/domain/capabilities";
import { createGuideWorkflowActions } from "@/modules/knowledge/application/guide-workflow-actions";
import { createModerationWorkflowActions } from "@/modules/community/application/moderation-workflow-actions";
import { createTeamWorkflowActions } from "@/modules/team/application/team-workflow-actions";

import { createMockRepositories } from "./mock-repositories";
import { mockPrincipals, type MockIdentityState } from "./mock-principals";
import {
  TeamWorkflowContext,
  GuideWorkflowContext,
  ModerationWorkflowContext,
  CommunityWorkflowContext,
  DiscoveryWorkflowContext,
  CoachingWorkflowContext,
  IdentityWorkflowContext,
  NotificationWorkflowContext,
  StoreWorkflowContext,
  useTeamWorkflows,
  useGuideWorkflows,
  useModerationWorkflows,
  useCommunityWorkflows,
  useDiscoveryWorkflows,
  useCoachingWorkflows,
  useIdentityWorkflows,
  useNotificationWorkflows,
  useStoreWorkflows,
  type ApplicationWorkflowShape,
} from "../application/workflow-contexts";
export {
  useTeamWorkflows,
  useGuideWorkflows,
  useModerationWorkflows,
  useCommunityWorkflows,
  useDiscoveryWorkflows,
  useCoachingWorkflows,
  useIdentityWorkflows,
  useNotificationWorkflows,
  useStoreWorkflows,
} from "../application/workflow-contexts";
import { useMockTeamState } from "./use-team-state";
import { useMockGuideState } from "./use-guide-state";
import { useMockModerationState } from "./use-moderation-state";


export function useApplicationWorkflows(): ApplicationWorkflowShape {
  const team = useTeamWorkflows();
  const guide = useGuideWorkflows();
  const moderation = useModerationWorkflows();
  const community = useCommunityWorkflows();
  const discovery = useDiscoveryWorkflows();
  const coaching = useCoachingWorkflows();
  const identity = useIdentityWorkflows();
  const notification = useNotificationWorkflows();
  const store = useStoreWorkflows();
  return {
    ...team,
    ...guide,
    ...moderation,
    ...community,
    ...discovery,
    ...coaching,
    ...identity,
    ...notification,
    ...store,
  };
}

export function MockApplicationProvider({ children }: { children: ReactNode }) {
  const [identityState, setIdentityState] = useState<MockIdentityState>("visitor");
  const [hydrated, setHydrated] = useState(false);
  const [repositories] = useState(() => createMockRepositories());

  const {
    onboarding,
    socialPosts,
    topics,
    discoveryPreferences,
    notifications,
    guideRequests,
    coachingRequests,
    storeRepository,
    memberProfiles,
    contentVisibility,
    communityInteractions,
    memberFollows,
    teamGovernance,
    guideWorkspace,
  } = repositories;

  const {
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
    loadError: teamWorkflowLoadError,
    saveError: teamWorkflowSaveError,
    retry: retryTeamWorkflow,
  } = useMockTeamState(repositories, hydrated);
  const { guide, setGuide } = useMockGuideState(repositories, hydrated);
  const {
    moderationRepository,
    reports,
    setReports,
    moderationDecisions,
    setModerationDecisions,
    loadError: moderationWorkflowLoadError,
    saveError: moderationWorkflowSaveError,
    retry: retryModerationWorkflow,
  } = useMockModerationState(repositories, hydrated);

  useEffect(() => {
    const syncIdentity = () => {
      setIdentityState(
        repositories.session.hasActiveSession() ? "member" : "visitor",
      );
    };

    syncIdentity();
    window.addEventListener("m4f:session-changed", syncIdentity);
    return () => window.removeEventListener("m4f:session-changed", syncIdentity);
  }, [repositories.session]);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const principal = useMemo<Principal>(() => {
    const base = mockPrincipals[identityState];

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
  }, [identityState, membership, hydrated, teamOnboardedMemberIds]);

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

  const teamValue = useMemo(() => ({
    principal,
    application: can(principal, "application:review")
      ? activeApplication
      : applicantApplicationView(activeApplication),
    applications: visibleApplications,
    membership,
    membershipAudits,
    teamOnboardedMemberIds,
    teamGovernance,
    teamWorkflowLoadError,
    teamWorkflowSaveError,
    retryTeamWorkflow,
    ...teamActions,
  }), [
    principal,
    activeApplication,
    visibleApplications,
    membership,
    membershipAudits,
    teamOnboardedMemberIds,
    teamGovernance,
    teamWorkflowLoadError,
    teamWorkflowSaveError,
    retryTeamWorkflow,
    teamActions,
  ]);

  const guideValue = useMemo(() => ({
    principal,
    guide,
    guideRequests,
    guideWorkspace,
    notifications,
    ...guideActions,
  }), [
    principal,
    guide,
    guideRequests,
    guideWorkspace,
    notifications,
    guideActions,
  ]);

  const moderationValue = useMemo(() => ({
    principal,
    reports,
    moderationDecisions,
    moderationWorkflowLoadError,
    moderationWorkflowSaveError,
    retryModerationWorkflow,
    contentVisibility,
    notifications,
    ...moderationActions,
  }), [
    principal,
    reports,
    moderationDecisions,
    moderationWorkflowLoadError,
    moderationWorkflowSaveError,
    retryModerationWorkflow,
    contentVisibility,
    notifications,
    moderationActions,
  ]);

  const communityValue = useMemo(() => ({
    principal,
    socialPosts,
    topics,
    notifications,
    contentVisibility,
    communityInteractions,
    memberFollows,
  }), [
    principal,
    socialPosts,
    topics,
    notifications,
    contentVisibility,
    communityInteractions,
    memberFollows,
  ]);

  const discoveryValue = useMemo(() => ({
    principal,
    topics,
    discoveryPreferences,
  }), [principal, topics, discoveryPreferences]);

  const coachingValue = useMemo(() => ({
    principal,

    notifications,
    coachingRequests,
  }), [principal, notifications, coachingRequests]);

  const identityValue = useMemo(() => ({
    principal,
    memberProfiles,
    onboarding,
  }), [principal, memberProfiles, onboarding]);

  const notificationValue = useMemo(() => ({
    principal,
    notifications,
  }), [principal, notifications]);

  const storeValue = useMemo(() => ({
    principal,

    notifications,
    storeRepository,
  }), [principal, notifications, storeRepository]);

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

