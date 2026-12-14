import type { MemberSummary } from "@/platform/data/contracts";

export const MOCK_MEMBER_DIRECTORY: MemberSummary[] = [
  { id: "mock-member", displayName: "Lawaty", handle: "@lawaty", avatarInitials: "ل", membershipLabel: "عضو المجتمع" },
  { id: "mock-expert", displayName: "M4F Expert", handle: "@m4f-expert", avatarInitials: "M", membershipLabel: "M4F Expert Team Member" },
  { id: "mock-guide-reviewer", displayName: "Guide Reviewer", handle: "@guide-reviewer", avatarInitials: "G", membershipLabel: "M4F Expert Team Member" },
  { id: "mock-publisher", displayName: "Guide Publisher", handle: "@guide-publisher", avatarInitials: "P", membershipLabel: "M4F Expert Team Member" },
  { id: "mock-coach", displayName: "M4F Coach", handle: "@m4f-coach", avatarInitials: "C", membershipLabel: "M4F Expert Team Member" },
  { id: "mock-applicant-02", displayName: "Applicant 02", handle: "@applicant-02", avatarInitials: "2", membershipLabel: "عضو" },
  { id: "mock-applicant-03", displayName: "Applicant 03", handle: "@applicant-03", avatarInitials: "3", membershipLabel: "عضو" }
];
