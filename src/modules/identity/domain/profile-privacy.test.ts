import { describe, expect, it } from "vitest";
import { canViewProfile, defaultProfilePrivacy, normalizeProfilePrivacy, publicProfileFields } from "./profile-privacy";

describe("profile privacy [US-J03]", () => {
  it("defaults to a public profile without exposing game identifiers or rank", () => {
    expect(defaultProfilePrivacy).toEqual({ visibility: "public", showPlayerId: false, showRank: false });
    expect(publicProfileFields({ playerId: "123", rank: "Mythic" }, defaultProfilePrivacy)).toMatchObject({ playerId: undefined, rank: undefined });
  });
  it("allows private profile access only to its owner", () => {
    const privacy = normalizeProfilePrivacy({ visibility: "private" });
    expect(canViewProfile(privacy, "owner", "owner")).toBe(true);
    expect(canViewProfile(privacy, "visitor", "owner")).toBe(false);
  });
  it("only exposes self-reported game fields when explicitly enabled", () => {
    const privacy = normalizeProfilePrivacy({ showPlayerId: true, showRank: true });
    expect(publicProfileFields({ playerId: "123", rank: "Mythic" }, privacy)).toEqual({ playerId: "123", rank: "Mythic" });
  });
});
