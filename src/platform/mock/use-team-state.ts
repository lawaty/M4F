"use client";

import { useState } from "react";
import type { TeamApplication } from "@/modules/team/domain/application";
import type { TeamMembership, MembershipAudit } from "@/modules/team/domain/membership";
import type { MockRepositories } from "./mock-repositories";
import { useTeamWorkflowPersistence } from "./use-team-workflow-persistence";

export function useMockTeamState(repositories: MockRepositories, hydrated: boolean) {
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
  const [membership, setMembership] = useState<TeamMembership>({
    memberId: "demo-member",
    status: "active",
    // One configured mock operator account can exercise privileged application surfaces.
    // Production members receive only capabilities explicitly granted by the backend.
    capabilities: ["guide:author", "guide:review", "guide:publish", "application:review", "reputation:review", "content:moderate", "coaching:manage", "store:manage", "team:manage"],
    contributionHistoryRetained: true,
  });
  const [membershipAudits, setMembershipAudits] = useState<MembershipAudit[]>([]);
  const [teamOnboardedMemberIds, setTeamOnboardedMemberIds] = useState<string[]>([]);

  const persistence = useTeamWorkflowPersistence(repositories.teamWorkflows, {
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

  return {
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
    ...persistence,
  };
}
