"use client";

import { useEffect, type Dispatch, type SetStateAction } from "react";

import type { TeamApplication } from "@/modules/team/domain/application";
import type { TeamMembership, MembershipAudit } from "@/modules/team/domain/membership";
import type { Guide } from "@/modules/knowledge/domain/guide";
import type { ContentReport, ModerationDecision } from "@/modules/community/domain/moderation";
import type { DemoRepositories } from "./demo-repositories";

type StateSetter<T> = Dispatch<SetStateAction<T>>;

interface TeamWorkflowPersistenceState {
  hydrated: boolean;
  setHydrated: StateSetter<boolean>;
  application: TeamApplication;
  setApplication: StateSetter<TeamApplication>;
  applications: TeamApplication[];
  setApplications: StateSetter<TeamApplication[]>;
  guide: Guide;
  setGuide: StateSetter<Guide>;
  reports: ContentReport[];
  setReports: StateSetter<ContentReport[]>;
  moderationDecisions: ModerationDecision[];
  setModerationDecisions: StateSetter<ModerationDecision[]>;
  membership: TeamMembership;
  setMembership: StateSetter<TeamMembership>;
  membershipAudits: MembershipAudit[];
  setMembershipAudits: StateSetter<MembershipAudit[]>;
  teamOnboardedMemberIds: string[];
  setTeamOnboardedMemberIds: StateSetter<string[]>;
}

export function useTeamWorkflowPersistence(
  repositories: Pick<DemoRepositories, "teamWorkflows" | "moderation">,
  state: TeamWorkflowPersistenceState,
): void {
  const {
    hydrated,
    setHydrated,
    application,
    setApplication,
    applications,
    setApplications,
    guide,
    setGuide,
    reports,
    setReports,
    moderationDecisions,
    setModerationDecisions,
    membership,
    setMembership,
    membershipAudits,
    setMembershipAudits,
    teamOnboardedMemberIds,
    setTeamOnboardedMemberIds,
  } = state;

  useEffect(() => {
    const saved = repositories.teamWorkflows.load();

    if (saved?.application?.id === "demo-application") {
      setApplication(saved.application);
    }

    if (Array.isArray(saved?.applications) && saved.applications.length > 0) {
      setApplications(saved.applications);
    } else if (saved?.application?.id === "demo-application") {
      setApplications((current) =>
        current.map((item) =>
          item.id === "demo-application" ? saved.application! : item,
        ),
      );
    }

    if (saved?.guide?.id === "demo-guide") {
      setGuide(
        saved.guide.authorId === "demo-author"
          ? { ...saved.guide, authorId: "demo-expert" }
          : saved.guide,
      );
    }

    if (saved?.membership?.memberId === "demo-expert") {
      setMembership(saved.membership);
    }

    if (Array.isArray(saved?.membershipAudits)) {
      setMembershipAudits(saved.membershipAudits);
    }

    if (Array.isArray(saved?.teamOnboardedMemberIds)) {
      setTeamOnboardedMemberIds(
        saved.teamOnboardedMemberIds.filter(
          (id): id is string => typeof id === "string",
        ),
      );
    }

    if (
      Array.isArray(saved?.reports) &&
      Array.isArray(saved.moderationDecisions)
    ) {
      repositories.moderation.restore(saved.reports, saved.moderationDecisions);
      setReports(repositories.moderation.list());
      setModerationDecisions(repositories.moderation.listDecisions());
    }

    setHydrated(true);
  }, [
    repositories.moderation,
    repositories.teamWorkflows,
    setApplication,
    setApplications,
    setGuide,
    setHydrated,
    setMembership,
    setMembershipAudits,
    setModerationDecisions,
    setReports,
    setTeamOnboardedMemberIds,
  ]);

  useEffect(() => {
    if (!hydrated) return;

    repositories.teamWorkflows.save({
      application,
      applications,
      guide,
      reports,
      moderationDecisions,
      membership,
      membershipAudits,
      teamOnboardedMemberIds,
    });
  }, [
    hydrated,
    application,
    applications,
    guide,
    reports,
    moderationDecisions,
    membership,
    membershipAudits,
    teamOnboardedMemberIds,
    repositories.teamWorkflows,
  ]);
}
