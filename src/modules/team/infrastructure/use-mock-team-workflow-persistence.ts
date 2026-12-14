"use client";

import { useEffect, useState, type Dispatch, type SetStateAction } from "react";

import type { TeamApplication } from "@/modules/team/domain/application";
import type { TeamMembership, MembershipAudit } from "@/modules/team/domain/membership";
import type { TeamWorkflowRepository } from "@/modules/team/application/team-workflow-repository";

type Setter<T> = Dispatch<SetStateAction<T>>;

interface TeamWorkflowState {
  hydrated: boolean;
  setApplication: Setter<TeamApplication>;
  application: TeamApplication;
  setApplications: Setter<TeamApplication[]>;
  applications: TeamApplication[];
  setMembership: Setter<TeamMembership>;
  membership: TeamMembership;
  setMembershipAudits: Setter<MembershipAudit[]>;
  membershipAudits: MembershipAudit[];
  setTeamOnboardedMemberIds: Setter<string[]>;
  teamOnboardedMemberIds: string[];
}

export function useMockTeamWorkflowPersistence(
  repository: TeamWorkflowRepository,
  state: TeamWorkflowState,
) {
  const {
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
  } = state;
  const [ready, setReady] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    setReady(false);
    setLoadError(false);
    try {
      const saved = repository.load();
      if (saved?.application?.id === "mock-application") {
        setApplication(saved.application);
      }
      if (Array.isArray(saved?.applications) && saved.applications.length > 0) {
        setApplications(saved.applications);
      } else if (saved?.application?.id === "mock-application") {
        setApplications((current) =>
          current.map((item) =>
            item.id === "mock-application" ? saved.application! : item,
          ),
        );
      }
      if (saved?.membership?.memberId === "mock-member") {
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
    } catch {
      setLoadError(true);
    }
    setReady(true);
  }, [
    repository,
    retryCount,
    setApplication,
    setApplications,
    setMembership,
    setMembershipAudits,
    setTeamOnboardedMemberIds,
  ]);

  useEffect(() => {
    if (!hydrated || !ready || loadError) return;
    try {
      repository.save({
        application,
        applications,
        membership,
        membershipAudits,
        teamOnboardedMemberIds,
      });
      setSaveError(false);
    } catch {
      setSaveError(true);
    }
  }, [
    hydrated,
    ready,
    loadError,
    application,
    applications,
    membership,
    membershipAudits,
    teamOnboardedMemberIds,
    repository,
  ]);

  return {
    loadError,
    saveError,
    retry: () => {
      setReady(false);
      setLoadError(false);
      setSaveError(false);
      setRetryCount((value) => value + 1);
    },
  };
}
