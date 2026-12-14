"use client";

import Link from "next/link";
import {useM4FData} from "@/platform/data/provider-context";
import {useStoreWorkflows} from "@/platform/application/workflow-contexts";

import { calculateOrderTotal } from "../domain/order";
import {WorkspaceSkeleton} from "@/platform/ui/workspace-skeleton";
import {WorkspaceError} from "@/platform/ui/workspace-error";
import { useStoreWorkflow } from "./use-store-workflow";
import { StoreCatalogue } from "./store-catalogue";
import { StoreOrderList } from "./store-order-list";
import { StoreQuoteList } from "./store-quote-list";

const quoteLabels={requested:"بانتظار عرض سعر",quoted:"عرض السعر جاهز",accepted:"تم قبول العرض",declined:"تم رفض العرض",expired:"منتهي"};
function formatAmount(value:number,currency:string){return new Intl.NumberFormat("en-US",{style:"currency",currency,maximumFractionDigits:2}).format(value);}

export function StorePage(){
 const {store}=useM4FData();
 const {principal,notifications,storeRepository:repository}=useStoreWorkflows();
 const {
  items,error,retry,setRetry,selected,setSelected,quantity,setQuantity,
  recipientPlayerId,setRecipientPlayerId,recipientServerId,setRecipientServerId,
  selectedOrderId,setSelectedOrderId,ready,quotePriceDrafts,setQuotePriceDrafts,
  quoteCurrencyDrafts,setQuoteCurrencyDrafts,recipientDrafts,setRecipientDrafts,
  message,manager,visibleQuotes,visibleOrders,selectedOrder,workflowLoadError,retryWorkflow,
  requestQuote,updateRecipient,issue,accept,decline,startPayment,finishPayment,
  failPayment,fulfill,
 }=useStoreWorkflow({store,repository,principal,notifications});
 return <>
  <header className="workspace-page-header"><div><span className="workspace-eyebrow">M4F STORE</span><h1>متجر M4F</h1><p>اطلب عرض سعر موثّقاً، ثم تابع الطلب من القبول حتى التنفيذ.</p></div></header>
  <div className="workspace-notice">لا توجد أسعار ثابتة مفترضة. مسؤول المتجر وحده يصدر عرض السعر، والدفع في هذه النسخة محاكاة محلية لا تخصم أموالاً.</div>
  {selected&&<section className="workspace-card"><button className="onboarding-skip" onClick={()=>setSelected(null)}>إغلاق التفاصيل ×</button><h2>{selected.name}</h2><p>{selected.description}</p><span className="workspace-tag">{selected.category}</span><p>{selected.priceLabel}</p><div className="workspace-form-field"><label htmlFor="store-quantity">الكمية</label><input id="store-quantity" type="number" min="1" step="1" value={quantity} onChange={e=>setQuantity(e.target.value)}/></div><div className="workspace-form-field"><label htmlFor="store-player-id">MLBB Player ID</label><input id="store-player-id" inputMode="numeric" pattern="[0-9]*" value={recipientPlayerId} onChange={e=>setRecipientPlayerId(e.target.value)} placeholder="مثلاً 12345678"/></div><div className="workspace-form-field"><label htmlFor="store-server-id">Server ID</label><input id="store-server-id" inputMode="numeric" pattern="[0-9]*" value={recipientServerId} onChange={e=>setRecipientServerId(e.target.value)} placeholder="مثلاً 1234"/></div><p className="workspace-muted">راجع Player ID وServer ID قبل الإرسال. سيُستخدمان لتحديد حساب الاستلام في هذا الطلب التجريبي.</p>{principal.authenticated&&principal.verified!==false?<button className="workspace-button" onClick={requestQuote} disabled={workflowLoadError||!Number.isInteger(Number(quantity))||Number(quantity)<1||!recipientPlayerId.trim()||!recipientServerId.trim()}>طلب عرض سعر</button>:<Link className="workspace-button" href={principal.authenticated?"/verify?next=%2Fstore":"/login?next=%2Fstore"}>{principal.authenticated?"تأكيد الحساب لطلب عرض سعر":"سجّل الدخول لطلب عرض سعر"}</Link>}</section>}
  <StoreCatalogue items={items} error={error} onRetry={()=>setRetry(value=>value+1)} onSelect={setSelected}/>
  <StoreQuoteList
   manager={manager}
   memberId={principal.memberId}
   ready={ready}
   loadError={workflowLoadError}
   onRetry={retryWorkflow}
   visibleQuotes={visibleQuotes}
   items={items}
   recipientDrafts={recipientDrafts}
   onRecipientDraftChange={(id,value)=>setRecipientDrafts(current=>({...current,[id]:value}))}
   onUpdateRecipient={updateRecipient}
   quotePriceDrafts={quotePriceDrafts}
   onQuotePriceDraftChange={(id,value)=>setQuotePriceDrafts(current=>({...current,[id]:value}))}
   quoteCurrencyDrafts={quoteCurrencyDrafts}
   onQuoteCurrencyDraftChange={(id,value)=>setQuoteCurrencyDrafts(current=>({...current,[id]:value}))}
   onIssue={issue}
   onAccept={accept}
   onDecline={decline}
  />
  {selectedOrder&&<section className="workspace-card store-order-detail" aria-live="polite"><div className="workspace-list-item"><div><span className="workspace-eyebrow">ORDER DETAILS</span><h2>تفاصيل الطلب</h2><small dir="ltr">{selectedOrder.id}</small></div><button className="workspace-button secondary" onClick={()=>setSelectedOrderId(null)}>إغلاق التفاصيل</button></div><div className="workspace-product-grid"><div><span className="workspace-muted">المنتج</span><b>{items?.find(item=>item.id===selectedOrder.productId)?.name||selectedOrder.productId}</b></div><div><span className="workspace-muted">صاحب الطلب</span><b>{selectedOrder.memberId}</b></div><div><span className="workspace-muted">حساب الاستلام</span><b>Player ID {selectedOrder.recipient?.playerId||"غير محدد"} · Server ID {selectedOrder.recipient?.serverId||"غير محدد"}</b></div><div><span className="workspace-muted">الكمية</span><b>{selectedOrder.quantity}</b></div><div><span className="workspace-muted">سعر الوحدة</span><b>{formatAmount(selectedOrder.unitPrice,selectedOrder.currency)}</b></div><div><span className="workspace-muted">الإجمالي</span><b>{formatAmount(calculateOrderTotal(selectedOrder),selectedOrder.currency)}</b></div></div><h3>تقدم الطلب</h3><ol className="store-order-timeline"><li className="complete"><b>تم قبول عرض السعر</b><small>تم إنشاء الطلب من عرض السعر المقبول.</small></li><li className={selectedOrder.payment!=="not_started"?"complete":""}><b>الدفع</b><small>{({not_started:"لم تبدأ المحاكاة",pending:"بانتظار نتيجة الدفع التجريبي",paid:"تم تسجيل الدفع التجريبي",failed:"فشلت محاولة الدفع التجريبية",refunded:"تم تسجيل الاسترداد"} as const)[selectedOrder.payment]}</small></li><li className={selectedOrder.fulfillment==="fulfilled"?"complete":""}><b>التنفيذ</b><small>{({not_started:"لم يبدأ التنفيذ",pending:"الطلب قيد التنفيذ",fulfilled:"تم تنفيذ الطلب",failed:"تعذر التنفيذ"} as const)[selectedOrder.fulfillment]}</small></li></ol><p className="workspace-muted">هذه حالة محلية توضيحية وليست إثبات دفع أو شحن.</p></section>}
  <StoreOrderList
   manager={manager}
   memberId={principal.memberId}
   ready={ready}
   loadError={workflowLoadError}
   onRetry={retryWorkflow}
   visibleOrders={visibleOrders}
   items={items}
   onSelectOrder={setSelectedOrderId}
   onStartPayment={startPayment}
   onFinishPayment={finishPayment}
   onFailPayment={failPayment}
   onFulfill={fulfill}
  />
  <p className="workspace-muted">هذا التدفق لا يتصل بمزود شحن أو دفع، ولا يمثل تأكيداً مالياً حقيقياً. كل الحالات مخزنة محلياً في هذا المتصفح.</p>
  {message&&<p role="status" className="workspace-notice">{message}</p>}
 </>;
}
