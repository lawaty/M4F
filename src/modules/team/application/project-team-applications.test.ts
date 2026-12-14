import { describe, expect, it } from "vitest";
import type { TeamApplication } from "../domain/application";
import type { Principal } from "../domain/capabilities";
import { projectTeamApplications } from "./project-team-applications";

const applications: TeamApplication[] = [
  {
    id: "application-1",
    applicantId: "member-1",
    evidence: ["portfolio"],
    status: "pending",
    reviewerNotes: [{ id: "note-1", authorId: "reviewer-1", body: "private note", createdAt: "2026-01-01" }],
  },
  {
    id: "application-2",
    applicantId: "member-2",
    evidence: ["work"],
    status: "pending",
    reviewerNotes: [{ id: "note-2", authorId: "reviewer-1", body: "another private note", createdAt: "2026-01-02" }],
  },
];

describe("project team applications [US-G02, US-G03]", () => {
  it("returns only the current applicant's record without reviewer notes", () => {
    const principal: Principal = { memberId: "member-1", authenticated: true, teamMember: false, capabilities: [] };
    const projection = projectTeamApplications(principal, applications, applications[0]);

    expect(projection.activeApplication).toEqual({
      id: "application-1",
      applicantId: "member-1",
      evidence: ["portfolio"],
      status: "pending",
    });
    expect(projection.visibleApplications).toEqual([{
      id: "application-1",
      applicantId: "member-1",
      evidence: ["portfolio"],
      status: "pending",
    }]);
  });

  it("allows an explicitly authorized reviewer to inspect all application records and notes", () => {
    const principal: Principal = {
      memberId: "reviewer-1",
      authenticated: true,
      teamMember: true,
      capabilities: ["application:review"],
    };
    const projection = projectTeamApplications(principal, applications, applications[0]);

    expect(projection.visibleApplications).toEqual(applications);
  });

  it("uses the supplied application when the current account has no matching record", () => {
    const principal: Principal = { memberId: "member-3", authenticated: true, teamMember: false, capabilities: [] };
    const projection = projectTeamApplications(principal, applications, applications[1]);

    expect(projection.activeApplication).toEqual({
      id: "application-2",
      applicantId: "member-2",
      evidence: ["work"],
      status: "pending",
    });
    expect(projection.visibleApplications).toEqual([]);
  });

  it("does not treat team membership without application review capability as reviewer access", () => {
    const principal: Principal = { memberId: "member-3", authenticated: true, teamMember: true, capabilities: ["guide:author"] };
    const projection = projectTeamApplications(principal, applications, applications[0]);

    expect(projection.visibleApplications).toEqual([]);
  });
});
