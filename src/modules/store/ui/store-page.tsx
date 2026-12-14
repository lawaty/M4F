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

const quoteLabels={requested:"بانتظار عرض سعر",quoted:"عرض السعر جاهز",accepted:"تم قبول العرض",declined:"تم رفض العرض",expired:"منتهي"};
const paymentLabels={not_started:"لم يبدأ",pending:"قيد المحاكاة",paid:"تم الدفع التجريبي",failed:"فشل الدفع التجريبي",refunded:"مسترد"};
const fulfillmentLabels={not_started:"لم يبدأ",pending:"قيد التنفيذ",fulfilled:"تم التنفيذ",failed:"تعذر التنفيذ"};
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
  <section className="workspace-card"><h2>{manager?"طلبات عروض الأسعار":"عروض الأسعار الخاصة بك"}</h2>{!ready?<WorkspaceSkeleton label="جاري تحميل الطلبات..."/>:workflowLoadError?<WorkspaceError message="تعذر استعادة الطلبات المحفوظة. لم يتم عرضها كقائمة فارغة أو استبدالها." onRetry={retryWorkflow}/>:visibleQuotes.length===0?<div className="workspace-empty">لا توجد طلبات أسعار حالياً.</div>:visibleQuotes.map(quote=><article className="workspace-list-item" key={quote.id}><div><b>{items?.find(item=>item.id===quote.productId)?.name||quote.productId}</b><small>{quote.memberId} · الكمية {quote.quantity} · {quoteLabels[quote.status]}</small><small>حساب الاستلام: Player ID {quote.recipient?.playerId||"غير محدد"} · Server ID {quote.recipient?.serverId||"غير محدد"}</small>{!manager&&quote.memberId===principal.memberId&&quote.status==="requested"&&<div className="workspace-review-panel"><p className="workspace-muted">يمكنك تصحيح بيانات الاستلام حتى يصدر مسؤول المتجر عرض السعر.</p><label htmlFor={"recipient-player-"+quote.id}>Player ID</label><input id={"recipient-player-"+quote.id} inputMode="numeric" pattern="[0-9]*" value={(recipientDrafts[quote.id]||quote.recipient||{playerId:"",serverId:""}).playerId} onChange={event=>setRecipientDrafts(current=>({...current,[quote.id]:{...(current[quote.id]||quote.recipient||{playerId:"",serverId:""}),playerId:event.target.value}}))}/><label htmlFor={"recipient-server-"+quote.id}>Server ID</label><input id={"recipient-server-"+quote.id} inputMode="numeric" pattern="[0-9]*" value={(recipientDrafts[quote.id]||quote.recipient||{playerId:"",serverId:""}).serverId} onChange={event=>setRecipientDrafts(current=>({...current,[quote.id]:{...(current[quote.id]||quote.recipient||{playerId:"",serverId:""}),serverId:event.target.value}}))}/><button className="workspace-button secondary" onClick={()=>updateRecipient(quote)}>حفظ بيانات الاستلام</button></div>}{quote.status!=="requested"&&quote.unitPrice!==null&&quote.currency&&<><small>سعر الوحدة: {formatAmount(quote.unitPrice,quote.currency)} · الإجمالي قبل التأكيد: {formatAmount(calculateOrderTotal({quantity:quote.quantity,unitPrice:quote.unitPrice}),quote.currency)}</small><small>بواسطة {quote.quotedBy} · {quote.quotedAt?new Date(quote.quotedAt).toLocaleString("en-GB"): "وقت الإصدار غير مسجل"}</small></>}</div>{manager&&quote.status==="requested"&&<div className="workspace-review-panel"><label htmlFor={"quote-price-"+quote.id}>سعر الوحدة المؤكد</label><input id={"quote-price-"+quote.id} type="number" min="0" step="0.01" value={quotePriceDrafts[quote.id]||""} onChange={e=>setQuotePriceDrafts(current=>({...current,[quote.id]:e.target.value}))}/><label htmlFor={"quote-currency-"+quote.id}>العملة</label><select id={"quote-currency-"+quote.id} value={quoteCurrencyDrafts[quote.id]||"USD"} onChange={e=>setQuoteCurrencyDrafts(current=>({...current,[quote.id]:e.target.value}))}><option>USD</option><option>EGP</option><option>EUR</option></select><button className="workspace-button" disabled={!(quotePriceDrafts[quote.id]||"").trim()||!Number.isFinite(Number(quotePriceDrafts[quote.id]))||Number(quotePriceDrafts[quote.id])<0} onClick={()=>issue(quote)}>إصدار عرض السعر</button></div>}{!manager&&quote.memberId===principal.memberId&&quote.status==="quoted"&&<div className="workspace-review-actions"><button className="workspace-button" onClick={()=>accept(quote)}>قبول وإنشاء الطلب</button><button className="workspace-button secondary" onClick={()=>decline(quote)}>رفض العرض</button></div>}</article>)}</section>
  {selectedOrder&&<section className="workspace-card store-order-detail" aria-live="polite"><div className="workspace-list-item"><div><span className="workspace-eyebrow">ORDER DETAILS</span><h2>تفاصيل الطلب</h2><small dir="ltr">{selectedOrder.id}</small></div><button className="workspace-button secondary" onClick={()=>setSelectedOrderId(null)}>إغلاق التفاصيل</button></div><div className="workspace-product-grid"><div><span className="workspace-muted">المنتج</span><b>{items?.find(item=>item.id===selectedOrder.productId)?.name||selectedOrder.productId}</b></div><div><span className="workspace-muted">صاحب الطلب</span><b>{selectedOrder.memberId}</b></div><div><span className="workspace-muted">حساب الاستلام</span><b>Player ID {selectedOrder.recipient?.playerId||"غير محدد"} · Server ID {selectedOrder.recipient?.serverId||"غير محدد"}</b></div><div><span className="workspace-muted">الكمية</span><b>{selectedOrder.quantity}</b></div><div><span className="workspace-muted">سعر الوحدة</span><b>{formatAmount(selectedOrder.unitPrice,selectedOrder.currency)}</b></div><div><span className="workspace-muted">الإجمالي</span><b>{formatAmount(calculateOrderTotal(selectedOrder),selectedOrder.currency)}</b></div></div><h3>تقدم الطلب</h3><ol className="store-order-timeline"><li className="complete"><b>تم قبول عرض السعر</b><small>تم إنشاء الطلب من عرض السعر المقبول.</small></li><li className={selectedOrder.payment!=="not_started"?"complete":""}><b>الدفع</b><small>{({not_started:"لم تبدأ المحاكاة",pending:"بانتظار نتيجة الدفع التجريبي",paid:"تم تسجيل الدفع التجريبي",failed:"فشلت محاولة الدفع التجريبية",refunded:"تم تسجيل الاسترداد"} as const)[selectedOrder.payment]}</small></li><li className={selectedOrder.fulfillment==="fulfilled"?"complete":""}><b>التنفيذ</b><small>{({not_started:"لم يبدأ التنفيذ",pending:"الطلب قيد التنفيذ",fulfilled:"تم تنفيذ الطلب",failed:"تعذر التنفيذ"} as const)[selectedOrder.fulfillment]}</small></li></ol><p className="workspace-muted">هذه حالة محلية توضيحية وليست إثبات دفع أو شحن.</p></section>}
  <StoreOrderList
   manager={manager}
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
