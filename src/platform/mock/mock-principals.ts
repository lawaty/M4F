import type { Principal } from "@/modules/team/domain/capabilities";

export type MockPrincipalFixtureKey =
  | "visitor"
  | "unverified"
  | "member"
  | "team-member"
  | "guide-author"
  | "application-reviewer"
  | "applicant-02"
  | "applicant-03"
  | "guide-reviewer"
  | "guide-publisher"
  | "reputation-reviewer"
  | "moderator"
  | "coach"
  | "store-manager"
  | "administrator";

export const mockPrincipals: Record<MockPrincipalFixtureKey, Principal> = {
  visitor: { memberId: "visitor", authenticated: false, teamMember: false, capabilities: [] },
  unverified: { memberId: "unverified-member", authenticated: true, verified: false, teamMember: false, capabilities: [] },
  member: { memberId: "demo-member", authenticated: true, teamMember: false, capabilities: [] },
  "team-member": { memberId: "demo-team-member", authenticated: true, teamMember: true, capabilities: [] },
  "guide-author": { memberId: "demo-expert", authenticated: true, teamMember: true, capabilities: ["guide:author"] },
  "application-reviewer": { memberId: "demo-reviewer", authenticated: true, teamMember: true, capabilities: ["application:review"] },
  "applicant-02": { memberId: "demo-applicant-02", authenticated: true, teamMember: false, capabilities: [] },
  "applicant-03": { memberId: "demo-applicant-03", authenticated: true, teamMember: false, capabilities: [] },
  "guide-reviewer": { memberId: "demo-guide-reviewer", authenticated: true, teamMember: true, capabilities: ["guide:review"] },
  "guide-publisher": { memberId: "demo-publisher", authenticated: true, teamMember: true, capabilities: ["guide:publish"] },
  "reputation-reviewer": { memberId: "demo-reputation-reviewer", authenticated: true, teamMember: true, capabilities: ["reputation:review"] },
  moderator: { memberId: "demo-moderator", authenticated: true, teamMember: true, capabilities: ["content:moderate"] },
  coach: { memberId: "demo-coach", authenticated: true, teamMember: true, capabilities: ["coaching:manage"] },
  "store-manager": { memberId: "demo-store-manager", authenticated: true, teamMember: true, capabilities: ["store:manage"] },
  administrator: { memberId: "demo-admin", authenticated: true, teamMember: true, capabilities: ["application:review", "guide:author", "guide:review", "guide:publish", "reputation:review", "content:moderate", "coaching:manage", "store:manage", "team:manage"] },
};
