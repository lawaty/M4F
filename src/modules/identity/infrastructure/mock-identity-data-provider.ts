import type { IdentityDataProvider } from "@/platform/data/contracts";
import { MOCK_MEMBER_DIRECTORY } from "./mock-member-directory";

const member = {
  id: "mock-member",
  displayName: "M4F Member",
  handle: "@member",
  avatarInitials: "ل",
  membershipLabel: "عضو في المجتمع",
};

export const mockIdentityDataProvider: IdentityDataProvider = {
  async currentMember() { return member; },
  async directory() { return MOCK_MEMBER_DIRECTORY.map((item) => ({ ...item })); },
};
