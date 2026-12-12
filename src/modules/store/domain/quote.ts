import { requireCapability, type Principal } from "@/modules/team/domain/capabilities";

export type StoreQuoteStatus = "requested" | "quoted" | "accepted" | "declined" | "expired";
export type StoreRecipient = { playerId: string; serverId: string };
export type StoreQuote = {
  id: string;
  memberId: string;
  productId: string;
  recipient: StoreRecipient;
  quantity: number;
  status: StoreQuoteStatus;
  createdAt: string;
  unitPrice: number | null;
  currency: string | null;
  quotedBy?: string;
  quotedAt?: string;
};

export function createStoreQuoteRequest(input: { id: string; memberId: string; productId: string; recipient: StoreRecipient; quantity: number; createdAt: string }, principal: Principal): StoreQuote {
  if (!principal.authenticated || principal.verified === false || principal.memberId !== input.memberId) throw new Error("verified_member_required");
  if (!input.productId || !/^\d+$/.test(input.recipient?.playerId.trim()||"") || !/^\d+$/.test(input.recipient?.serverId.trim()||"") || !Number.isInteger(input.quantity) || input.quantity < 1) throw new Error("invalid_quote_request");
  return { ...input, status: "requested", unitPrice: null, currency: null };
}

export function updateStoreRecipient(quote: StoreQuote, member: Principal, recipient: StoreRecipient): StoreQuote {
  if (!member.authenticated || member.verified === false || member.memberId !== quote.memberId) throw new Error("quote_owner_required");
  if (quote.status !== "requested") throw new Error("recipient_locked_after_quote");
  const playerId = recipient.playerId.trim();
  const serverId = recipient.serverId.trim();
  if (!/^\d+$/.test(playerId) || !/^\d+$/.test(serverId)) throw new Error("invalid_quote_recipient");
  return { ...quote, recipient: { playerId, serverId } };
}

export function issueStoreQuote(quote: StoreQuote, manager: Principal, unitPrice: number, currency: string, quotedAt: string): StoreQuote {
  requireCapability(manager, "store:manage");
  if (quote.status !== "requested" || !Number.isFinite(unitPrice) || unitPrice < 0 || !/^[A-Za-z]{3}$/.test(currency.trim()) || !/^\\d+$/.test(quote.recipient?.playerId?.trim()||"") || !/^\\d+$/.test(quote.recipient?.serverId?.trim()||"")) throw new Error("invalid_store_quote");
  return { ...quote, status: "quoted", unitPrice, currency: currency.trim().toUpperCase(), quotedBy: manager.memberId, quotedAt };
}

export function acceptStoreQuote(quote: StoreQuote, member: Principal): StoreQuote {
  if (!member.authenticated || member.verified === false || member.memberId !== quote.memberId) throw new Error("quote_owner_required");
  if (quote.status !== "quoted" || quote.unitPrice === null || !quote.currency) throw new Error("quote_not_available");
  return { ...quote, status: "accepted" };
}

export function declineStoreQuote(quote: StoreQuote, member: Principal): StoreQuote {
  if (!member.authenticated || member.memberId !== quote.memberId) throw new Error("quote_owner_required");
  if (quote.status !== "quoted") throw new Error("quote_not_available");
  return { ...quote, status: "declined" };
}
