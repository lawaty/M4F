"use client";

import type { StoreProduct } from "@/platform/data/contracts";
import type { StoreQuote } from "../domain/quote";
import { calculateOrderTotal } from "../domain/order";
import { WorkspaceSkeleton } from "@/platform/ui/workspace-skeleton";
import { WorkspaceError } from "@/platform/ui/workspace-error";

interface StoreQuoteListProps {
  manager: boolean;
  memberId: string;
  ready: boolean;
  loadError: boolean;
  onRetry(): void;
  visibleQuotes: StoreQuote[];
  items: StoreProduct[] | null;
  recipientDrafts: Record<string, { playerId: string; serverId: string }>;
  onRecipientDraftChange(id: string, value: { playerId: string; serverId: string }): void;
  onUpdateRecipient(quote: StoreQuote): void;
  quotePriceDrafts: Record<string, string>;
  onQuotePriceDraftChange(id: string, value: string): void;
  quoteCurrencyDrafts: Record<string, string>;
  onQuoteCurrencyDraftChange(id: string, value: string): void;
  onIssue(quote: StoreQuote): void;
  onAccept(quote: StoreQuote): void;
  onDecline(quote: StoreQuote): void;
}

function formatAmount(value: number, currency: string) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 2 }).format(value);
}

const quoteLabels = {
  requested: "بانتظار عرض سعر",
  quoted: "عرض السعر جاهز",
  accepted: "تم قبول العرض",
  declined: "تم رفض العرض",
  expired: "منتهي",
};

export function StoreQuoteList({
  manager,
  memberId,
  ready,
  loadError,
  onRetry,
  visibleQuotes,
  items,
  recipientDrafts,
  onRecipientDraftChange,
  onUpdateRecipient,
  quotePriceDrafts,
  onQuotePriceDraftChange,
  quoteCurrencyDrafts,
  onQuoteCurrencyDraftChange,
  onIssue,
  onAccept,
  onDecline,
}: StoreQuoteListProps) {
  return <section className="workspace-card"><h2>{manager?"طلبات عروض الأسعار":"عروض الأسعار الخاصة بك"}</h2>{!ready?<WorkspaceSkeleton label="جاري تحميل الطلبات..."/>:loadError?<WorkspaceError message="تعذر استعادة الطلبات المحفوظة. لم يتم عرضها كقائمة فارغة أو استبدالها." onRetry={onRetry}/>:visibleQuotes.length===0?<div className="workspace-empty">لا توجد طلبات أسعار حالياً.</div>:visibleQuotes.map(quote=><article className="workspace-list-item" key={quote.id}><div><b>{items?.find(item=>item.id===quote.productId)?.name||quote.productId}</b><small>{quote.memberId} · الكمية {quote.quantity} · {quoteLabels[quote.status]}</small><small>حساب الاستلام: Player ID {quote.recipient?.playerId||"غير محدد"} · Server ID {quote.recipient?.serverId||"غير محدد"}</small>{!manager&&quote.memberId===memberId&&quote.status==="requested"&&<div className="workspace-review-panel"><p className="workspace-muted">يمكنك تصحيح بيانات الاستلام حتى يصدر مسؤول المتجر عرض السعر.</p><label htmlFor={"recipient-player-"+quote.id}>Player ID</label><input id={"recipient-player-"+quote.id} inputMode="numeric" pattern="[0-9]*" value={(recipientDrafts[quote.id]||quote.recipient||{playerId:"",serverId:""}).playerId} onChange={event=>onRecipientDraftChange(quote.id,{...(recipientDrafts[quote.id]||quote.recipient||{playerId:"",serverId:""}),playerId:event.target.value})}/><label htmlFor={"recipient-server-"+quote.id}>Server ID</label><input id={"recipient-server-"+quote.id} inputMode="numeric" pattern="[0-9]*" value={(recipientDrafts[quote.id]||quote.recipient||{playerId:"",serverId:""}).serverId} onChange={event=>onRecipientDraftChange(quote.id,{...(recipientDrafts[quote.id]||quote.recipient||{playerId:"",serverId:""}),serverId:event.target.value})}/><button className="workspace-button secondary" onClick={()=>onUpdateRecipient(quote)}>حفظ بيانات الاستلام</button></div>}{quote.status!=="requested"&&quote.unitPrice!==null&&quote.currency&&<><small>سعر الوحدة: {formatAmount(quote.unitPrice,quote.currency)} · الإجمالي قبل التأكيد: {formatAmount(calculateOrderTotal({quantity:quote.quantity,unitPrice:quote.unitPrice}),quote.currency)}</small><small>بواسطة {quote.quotedBy} · {quote.quotedAt?new Date(quote.quotedAt).toLocaleString("en-GB"): "وقت الإصدار غير مسجل"}</small></>}</div>{manager&&quote.status==="requested"&&<div className="workspace-review-panel"><label htmlFor={"quote-price-"+quote.id}>سعر الوحدة المؤكد</label><input id={"quote-price-"+quote.id} type="number" min="0" step="0.01" value={quotePriceDrafts[quote.id]||""} onChange={e=>onQuotePriceDraftChange(quote.id,e.target.value)}/><label htmlFor={"quote-currency-"+quote.id}>العملة</label><select id={"quote-currency-"+quote.id} value={quoteCurrencyDrafts[quote.id]||"USD"} onChange={e=>onQuoteCurrencyDraftChange(quote.id,e.target.value)}><option>USD</option><option>EGP</option><option>EUR</option></select><button className="workspace-button" disabled={!(quotePriceDrafts[quote.id]||"").trim()||!Number.isFinite(Number(quotePriceDrafts[quote.id]))||Number(quotePriceDrafts[quote.id])<0} onClick={()=>onIssue(quote)}>إصدار عرض السعر</button></div>}{!manager&&quote.memberId===memberId&&quote.status==="quoted"&&<div className="workspace-review-actions"><button className="workspace-button" onClick={()=>onAccept(quote)}>قبول وإنشاء الطلب</button><button className="workspace-button secondary" onClick={()=>onDecline(quote)}>رفض العرض</button></div>}</article>)}</section>;
}
