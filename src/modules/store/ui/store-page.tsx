"use client";

import Link from "next/link";
import {useM4FData} from "@/platform/data/provider-context";
import {useStoreWorkflows} from "@/platform/application/workflow-contexts";

import { useStoreWorkflow } from "./use-store-workflow";
import { StoreCatalogue } from "./store-catalogue";
import { StoreOrderList } from "./store-order-list";
import { StoreQuoteList } from "./store-quote-list";
import { StoreOrderDetail } from "./store-order-detail";
import { StoreProductRequestPanel } from "./store-product-request-panel";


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
  <StoreProductRequestPanel
   product={selected}
   quantity={quantity}
   onQuantityChange={setQuantity}
   playerId={recipientPlayerId}
   onPlayerIdChange={setRecipientPlayerId}
   serverId={recipientServerId}
   onServerIdChange={setRecipientServerId}
   authenticated={principal.authenticated}
   verified={principal.verified}
   workflowLoadError={workflowLoadError}
   onClose={()=>setSelected(null)}
   onRequestQuote={requestQuote}
  />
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
  <StoreOrderDetail order={selectedOrder} items={items} onClose={()=>setSelectedOrderId(null)}/>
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
