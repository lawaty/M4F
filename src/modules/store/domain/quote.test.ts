import { describe, expect, it } from "vitest";
import { acceptStoreQuote, createStoreQuoteRequest, declineStoreQuote, issueStoreQuote } from "./quote";
import type { Principal } from "@/modules/team/domain/capabilities";

const member: Principal = { memberId: "member", authenticated: true, teamMember: false, capabilities: [] };
const manager: Principal = { memberId: "manager", authenticated: true, teamMember: true, capabilities: ["store:manage"] };
const request = createStoreQuoteRequest({ id: "q1", memberId: "member", productId: "diamonds", recipient: { playerId: "12345678", serverId: "1234" }, quantity: 2, createdAt: "now" }, member);

describe("store quote lifecycle [US-I04]", () => {
  it("requires a verified owner to request a quote", () => {
    expect(() => createStoreQuoteRequest({ id: "q", memberId: "member", productId: "p", recipient: { playerId: "12345678", serverId: "1234" }, quantity: 1, createdAt: "now" }, { ...member, verified: false })).toThrow("verified_member_required");
    expect(() => createStoreQuoteRequest({ id: "q", memberId: "other", productId: "p", recipient: { playerId: "12345678", serverId: "1234" }, quantity: 1, createdAt: "now" }, member)).toThrow("verified_member_required");
  });
  it("requires both MLBB recipient identifiers before requesting a quote", () => {
    expect(() => createStoreQuoteRequest({ id: "q", memberId: "member", productId: "p", recipient: { playerId: "", serverId: "1234" }, quantity: 1, createdAt: "now" }, member)).toThrow("invalid_quote_request");
  });
  it("requires a store manager to issue a non-invented quote", () => {
    expect(() => issueStoreQuote(request, member, 10, "USD", "now")).toThrow("permission_denied");
    expect(() => issueStoreQuote(request, manager, -1, "USD", "now")).toThrow("invalid_store_quote");
    expect(issueStoreQuote(request, manager, 10, "usd", "now")).toMatchObject({ status: "quoted", unitPrice: 10, currency: "USD", quotedBy: "manager" });
  });
  it("allows only the quote owner to accept or decline a live quote", () => {
    const quoted = issueStoreQuote(request, manager, 10, "USD", "now");
    expect(() => acceptStoreQuote(quoted, { ...member, memberId: "other" })).toThrow("quote_owner_required");
    expect(acceptStoreQuote(quoted, member).status).toBe("accepted");
    expect(declineStoreQuote(quoted, member).status).toBe("declined");
  });
});
