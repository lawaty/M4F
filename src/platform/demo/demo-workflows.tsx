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

import { createDemoRepositories } from "./demo-repositories";
import { demoScenarios, type DemoScenario } from "./demo-scenarios";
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
  type DemoWorkflowShape,
} from "./demo-workflow-contexts";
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
} from "./demo-workflow-contexts";
import { useDemoTeamState } from "./use-demo-team-state";
import { useDemoGuideState } from "./use-demo-guide-state";
import { useDemoModerationState } from "./use-demo-moderation-state";

export { type DemoScenario } from "./demo-scenarios";

export function useDemoWorkflows(): DemoWorkflowShape {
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

export function DemoWorkflowProvider({ children }: { children: ReactNode }) {
  const [scenario, setScenario] = useState<DemoScenario>("visitor");
  const [hydrated, setHydrated] = useState(false);
  const [repositories] = useState(() => createDemoRepositories());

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
  } = useDemoTeamState(repositories, hydrated);
  const { guide, setGuide } = useDemoGuideState(repositories, hydrated);
  const {
    moderationRepository,
    reports,
    setReports,
    moderationDecisions,
    setModerationDecisions,
    loadError: moderationWorkflowLoadError,
    saveError: moderationWorkflowSaveError,
    retry: retryModerationWorkflow,
  } = useDemoModerationState(repositories, hydrated);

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

  const teamValue = useMemo(() => ({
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
    teamGovernance,
    teamWorkflowLoadError,
    teamWorkflowSaveError,
    retryTeamWorkflow,
    ...teamActions,
  }), [
    scenario,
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
    scenario,
    principal,
    selectScenario: setScenario,
    guide,
    guideRequests,
    guideWorkspace,
    notifications,
    ...guideActions,
  }), [
    scenario,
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
    scenario,
    principal,
    selectScenario: setScenario,
    notifications,
    coachingRequests,
  }), [scenario, principal, notifications, coachingRequests]);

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
    scenario,
    principal,
    selectScenario: setScenario,
    notifications,
    storeRepository,
  }), [scenario, principal, notifications, storeRepository]);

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

