"use client";

import { useState } from "react";
import type { TeamApplication } from "@/modules/team/domain/application";
import type { TeamMembership, MembershipAudit } from "@/modules/team/domain/membership";
import type { TeamWorkflowRepository } from "../application/team-workflow-repository";
import { useMockTeamWorkflowPersistence } from "./use-mock-team-workflow-persistence";

export function useMockTeamState(repository: TeamWorkflowRepository, hydrated: boolean) {
  const [application, setApplication] = useState<TeamApplication>({
    id: "mock-application",
    applicantId: "mock-member",
    evidence: [],
    status: "draft",
  });
  const [applications, setApplications] = useState<TeamApplication[]>([
    {
      id: "mock-application",
      applicantId: "mock-member",
      evidence: [],
      status: "draft",
    },
    {
      id: "mock-application-2",
      applicantId: "mock-applicant-02",
      evidence: [
        "تحليل مباراة Ranked مع شرح القرارات",
        "مساهمات في نقاشات الـ Macro",
      ],
      status: "pending",
      history: [{
        action: "submitted",
        actorId: "mock-applicant-02",
        createdAt: "2026-12-08T12:00:00.000Z",
      }],
    },
    {
      id: "mock-application-3",
      applicantId: "mock-applicant-03",
      evidence: [
        "مجموعة أدلة تعليمية",
        "مراجعات لمحتوى لاعبين جدد",
      ],
      status: "pending",
      history: [{
        action: "submitted",
        actorId: "mock-applicant-03",
        createdAt: "2026-12-10T09:30:00.000Z",
      }],
    },
  ]);
  const [membership, setMembership] = useState<TeamMembership>({
    memberId: "mock-member",
    status: "active",
    // This account represents the combined Community and Knowledge contribution responsibility.
    // Other operational capabilities are exercised through isolated test fixtures.
    capabilities: ["content:moderate", "guide:author", "guide:review", "guide:publish"],
    contributionHistoryRetained: true,
  });
  const [membershipAudits, setMembershipAudits] = useState<MembershipAudit[]>([]);
  const [teamOnboardedMemberIds, setTeamOnboardedMemberIds] = useState<string[]>([]);

  const persistence = useMockTeamWorkflowPersistence(repository, {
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
