import { describe, expect, it } from "vitest";
import { acceptStoreQuote, createStoreQuoteRequest, declineStoreQuote, issueStoreQuote, updateStoreRecipient } from "./quote";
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
    expect(() => createStoreQuoteRequest({ id: "q", memberId: "member", productId: "p", recipient: { playerId: "1234x", serverId: "1234" }, quantity: 1, createdAt: "now" }, member)).toThrow("invalid_quote_request");
    expect(() => updateStoreRecipient(request,member,{playerId:"123x",serverId:"1234"})).toThrow("invalid_quote_recipient");
    expect(() => createStoreQuoteRequest({ id: "q", memberId: "member", productId: "p", recipient: { playerId: "", serverId: "1234" }, quantity: 1, createdAt: "now" }, member)).toThrow("invalid_quote_request");
  });
  it("lets the owner correct recipient details before a quote is issued only", () => { expect(updateStoreRecipient(request,member,{playerId:"87654321",serverId:"9876"}).recipient).toEqual({playerId:"87654321",serverId:"9876"}); const quoted=issueStoreQuote(request,manager,10,"USD","now"); expect(()=>updateStoreRecipient(quoted,member,{playerId:"1",serverId:"2"})).toThrow("recipient_locked_after_quote"); expect(()=>updateStoreRecipient(request,{...member,memberId:"other"},{playerId:"1",serverId:"2"})).toThrow("quote_owner_required"); });
  it("requires a store manager to issue a non-invented quote", () => {
    expect(() => issueStoreQuote(request, member, 10, "USD", "now")).toThrow("permission_denied");
    expect(() => issueStoreQuote(request, manager, -1, "USD", "now")).toThrow("invalid_store_quote");
    expect(() => issueStoreQuote(request, manager, 10, "US", "now")).toThrow("invalid_store_quote");
    expect(() => issueStoreQuote({ ...request, recipient: undefined } as unknown as typeof request, manager, 10, "USD", "now")).toThrow("invalid_store_quote");
    expect(issueStoreQuote(request, manager, 10, "usd", "now")).toMatchObject({ status: "quoted", unitPrice: 10, currency: "USD", quotedBy: "manager" });
  });
  it("allows only the quote owner to accept or decline a live quote", () => {
    const quoted = issueStoreQuote(request, manager, 10, "USD", "now");
    expect(() => acceptStoreQuote(quoted, { ...member, memberId: "other" })).toThrow("quote_owner_required");
    expect(acceptStoreQuote(quoted, member).status).toBe("accepted");
    expect(declineStoreQuote(quoted, member).status).toBe("declined");
  });
});
