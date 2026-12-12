"use client";
import {useEffect,useState} from "react";
import {useM4FData} from "@/platform/data/provider-context";
import {useDemoWorkflows,type DemoScenario} from "@/platform/demo/demo-workflows";
import {can} from "@/modules/team/domain/capabilities";
import {acceptStoreQuote,createStoreQuoteRequest,declineStoreQuote,issueStoreQuote,type StoreQuote} from "../domain/quote";
import {completeDemoPayment,createOrderFromAcceptedQuote,fulfillPaidOrder,startDemoPayment,type DemoOrder} from "../domain/order";
import {DemoStoreRepository} from "../infrastructure/demo-store-repository";
import type {StoreProduct} from "@/platform/data/contracts";

const scenarioLabels:Record<DemoScenario,string>={visitor:"زائر",unverified:"حساب غير مؤكد",member:"عضو عادي","team-member":"عضو فريق","guide-author":"كاتب أدلة","application-reviewer":"مراجع طلبات","guide-reviewer":"مراجع أدلة","guide-publisher":"مسؤول نشر","reputation-reviewer":"مراجع سمعة",moderator:"مشرف محتوى",coach:"مسؤول التدريب","store-manager":"مسؤول المتجر",administrator:"مدير المنصة"};
const quoteLabels={requested:"بانتظار عرض سعر",quoted:"عرض السعر جاهز",accepted:"تم قبول العرض",declined:"تم رفض العرض",expired:"منتهي"};

export function StorePage(){
 const {store}=useM4FData();
 const {scenario,principal,selectScenario,notifications}=useDemoWorkflows();
 const [items,setItems]=useState<StoreProduct[]|null>(null);
 const [error,setError]=useState(false);
 const [selected,setSelected]=useState<StoreProduct|null>(null);
 const [quantity,setQuantity]=useState("1");
 const [quotes,setQuotes]=useState<StoreQuote[]>([]);
 const [orders,setOrders]=useState<DemoOrder[]>([]);
 const [repository]=useState(()=>new DemoStoreRepository());
 const [ready,setReady]=useState(false);
 const [unitPrice,setUnitPrice]=useState("");
 const [currency,setCurrency]=useState("USD");
 const [message,setMessage]=useState("");
 const manager=can(principal,"store:manage");

 useEffect(()=>{let live=true;store.catalogue().then(x=>{if(live)setItems(x)}).catch(()=>{if(live){setError(true);setItems([])}});return()=>{live=false}},[store]);
 useEffect(()=>{try{const raw=localStorage.getItem("m4f:store-workflows:v1");if(raw){const saved=JSON.parse(raw) as {quotes?:StoreQuote[];orders?:DemoOrder[]};repository.restore(saved.quotes||[],saved.orders||[]);}setQuotes(repository.listQuotes());setOrders(repository.listOrders());}catch{repository.restore([],[]);setQuotes([]);setOrders([]);}setReady(true);},[repository]);
 useEffect(()=>{if(!ready)return;try{localStorage.setItem("m4f:store-workflows:v1",JSON.stringify({quotes,orders}));}catch{setMessage("تعذر حفظ حالة المتجر محلياً.");}},[ready,quotes,orders]);
 function saveQuote(quote:StoreQuote){repository.saveQuote(quote);setQuotes(repository.listQuotes());}
 function saveOrder(order:DemoOrder){repository.saveOrder(order);setOrders(repository.listOrders());}
 function requestQuote(){if(!selected)return;if(!principal.authenticated||principal.verified===false){setMessage("يلزم تسجيل الدخول وتأكيد الحساب لطلب عرض سعر.");return;}try{const quote=createStoreQuoteRequest({id:crypto.randomUUID(),memberId:principal.memberId,productId:selected.id,quantity:Number(quantity),createdAt:new Date().toISOString()},principal);saveQuote(quote);setMessage("تم إرسال طلب عرض السعر. لا يوجد سعر مؤكد حتى يراجعه مسؤول المتجر.");setSelected(null);setQuantity("1");}catch(e){setMessage(e instanceof Error?e.message:"تعذر إرسال الطلب.");}}
 function issue(quote:StoreQuote){try{const updated=issueStoreQuote(quote,principal,Number(unitPrice),currency,new Date().toISOString());saveQuote(updated);void notifications.add({id:crypto.randomUUID(),memberId:quote.memberId,kind:"order_update",title:"عرض سعر جديد من متجر M4F",body:`${updated.unitPrice} ${updated.currency} لكل وحدة`,createdAt:new Date().toISOString(),readAt:null});setMessage("تم إصدار عرض السعر التجريبي.");setUnitPrice("");}catch(e){setMessage(e instanceof Error?e.message:"تعذر إصدار عرض السعر.");}}
 function accept(quote:StoreQuote){try{const updated=acceptStoreQuote(quote,principal);saveQuote(updated);saveOrder(createOrderFromAcceptedQuote(updated,crypto.randomUUID()));setMessage("تم قبول عرض السعر وإنشاء طلب تجريبي. لم يتم تحصيل أي مبلغ.");}catch(e){setMessage(e instanceof Error?e.message:"تعذر قبول عرض السعر.");}}
 function decline(quote:StoreQuote){try{saveQuote(declineStoreQuote(quote,principal));setMessage("تم رفض عرض السعر.");}catch(e){setMessage(e instanceof Error?e.message:"تعذر رفض العرض.");}}
 function startPayment(order:DemoOrder){try{saveOrder(startDemoPayment(order,principal));setMessage("تم بدء محاكاة الدفع. لا توجد بوابة دفع حقيقية.");}catch(e){setMessage(e instanceof Error?e.message:"تعذر بدء الدفع.");}}
 function finishPayment(order:DemoOrder){try{saveOrder(completeDemoPayment(order,principal));setMessage("تم تسجيل نجاح الدفع في المحاكي فقط.");}catch(e){setMessage(e instanceof Error?e.message:"تعذر إكمال الدفع.");}}
 function fulfill(order:DemoOrder){try{saveOrder(fulfillPaidOrder(order,principal));void notifications.add({id:crypto.randomUUID(),memberId:order.memberId,kind:"order_update",title:"تم تنفيذ طلبك",body:"تم تحديث حالة طلبك إلى مكتمل في المحاكي.",createdAt:new Date().toISOString(),readAt:null});setMessage("تم تحديث حالة التنفيذ.");}catch(e){setMessage(e instanceof Error?e.message:"تعذر تنفيذ الطلب.");}}
 const visibleQuotes=quotes.filter(quote=>manager||quote.memberId===principal.memberId);
 const visibleOrders=orders.filter(order=>manager||order.memberId===principal.memberId);
 return <>
  <header className="workspace-page-header"><div><span className="workspace-eyebrow">M4F STORE</span><h1>متجر M4F</h1><p>اطلب عرض سعر موثّقاً، ثم تابع الطلب من القبول حتى التنفيذ.</p></div></header>
  <section className="workspace-card"><h2>شخصية العرض التجريبي</h2><p>بدّل بين العضو ومسؤول المتجر لاختبار رحلة الطلب. الأسعار والدفع هنا محاكاة وليسا تكاملاً إنتاجياً.</p><div className="workspace-form-field"><label htmlFor="store-scenario">الشخصية الحالية</label><select id="store-scenario" value={scenario} onChange={e=>selectScenario(e.target.value as DemoScenario)}>{Object.entries(scenarioLabels).map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></div></section>
  <div className="workspace-notice">لا توجد أسعار ثابتة مفترضة. مسؤول المتجر وحده يصدر عرض السعر، والدفع في هذه النسخة محاكاة محلية لا تخصم أموالاً.</div>
  {selected&&<section className="workspace-card"><button className="onboarding-skip" onClick={()=>setSelected(null)}>إغلاق التفاصيل ×</button><h2>{selected.name}</h2><p>{selected.description}</p><span className="workspace-tag">{selected.category}</span><p>{selected.priceLabel}</p><div className="workspace-form-field"><label htmlFor="store-quantity">الكمية</label><input id="store-quantity" type="number" min="1" step="1" value={quantity} onChange={e=>setQuantity(e.target.value)}/></div><button className="workspace-button" onClick={requestQuote} disabled={!principal.authenticated||principal.verified===false||!Number.isInteger(Number(quantity))||Number(quantity)<1}>طلب عرض سعر</button></section>}
  {items===null?<div className="workspace-empty">جاري تحميل المنتجات...</div>:error?<div className="workspace-empty">تعذر تحميل الكتالوج. حاول مرة أخرى.</div>:items.length===0?<div className="workspace-empty">لا توجد منتجات متاحة حالياً.</div>:<div className="workspace-product-grid">{items.map(item=><article className="workspace-product" key={item.id}><div className="workspace-product-art">◇</div><span className="workspace-muted">{item.category}</span><h3>{item.name}</h3><p>{item.description}</p><span className="workspace-muted">{item.priceLabel}</span><div style={{marginTop:12}}><button className="workspace-button" onClick={()=>setSelected(item)}>طلب المنتج</button></div></article>)}</div>}
  <section className="workspace-card"><h2>{manager?"طلبات عروض الأسعار":"عروض الأسعار الخاصة بك"}</h2>{!ready?<div className="workspace-empty">جاري تحميل الطلبات...</div>:visibleQuotes.length===0?<div className="workspace-empty">لا توجد طلبات أسعار حالياً.</div>:visibleQuotes.map(quote=><article className="workspace-list-item" key={quote.id}><div><b>{items?.find(item=>item.id===quote.productId)?.name||quote.productId}</b><small>{quote.memberId} · الكمية {quote.quantity} · {quoteLabels[quote.status]}</small>{quote.status!=="requested"&&<small>السعر: {quote.unitPrice} {quote.currency} · بواسطة {quote.quotedBy}</small>}</div>{manager&&quote.status==="requested"&&<div className="workspace-review-panel"><label htmlFor={"quote-price-"+quote.id}>سعر الوحدة المؤكد</label><input id={"quote-price-"+quote.id} type="number" min="0" step="0.01" value={unitPrice} onChange={e=>setUnitPrice(e.target.value)}/><label htmlFor={"quote-currency-"+quote.id}>العملة</label><select id={"quote-currency-"+quote.id} value={currency} onChange={e=>setCurrency(e.target.value)}><option>USD</option><option>EGP</option><option>EUR</option></select><button className="workspace-button" disabled={!unitPrice.trim()||!Number.isFinite(Number(unitPrice))||Number(unitPrice)<0} onClick={()=>issue(quote)}>إصدار عرض السعر</button></div>}{!manager&&quote.memberId===principal.memberId&&quote.status==="quoted"&&<div className="workspace-review-actions"><button className="workspace-button" onClick={()=>accept(quote)}>قبول وإنشاء الطلب</button><button className="workspace-button secondary" onClick={()=>decline(quote)}>رفض العرض</button></div>}</article>)}</section>
  <section className="workspace-card"><h2>{manager?"الطلبات والتنفيذ":"طلباتك"}</h2>{!ready?<div className="workspace-empty">جاري تحميل الطلبات...</div>:visibleOrders.length===0?<div className="workspace-empty">لم يتم إنشاء طلبات بعد.</div>:visibleOrders.map(order=><article className="workspace-list-item" key={order.id}><div><b>{items?.find(item=>item.id===order.productId)?.name||order.productId}</b><small>{order.memberId} · الكمية {order.quantity} · {order.unitPrice} {order.currency} للوحدة</small><small>الدفع: {order.payment} · التنفيذ: {order.fulfillment}</small></div><div className="workspace-review-actions">{!manager&&order.memberId===principal.memberId&&order.payment==="not_started"&&<button className="workspace-button" onClick={()=>startPayment(order)}>بدء محاكاة الدفع</button>}{!manager&&order.memberId===principal.memberId&&order.payment==="pending"&&<button className="workspace-button" onClick={()=>finishPayment(order)}>تأكيد نجاح الدفع التجريبي</button>}{manager&&order.payment==="paid"&&order.fulfillment!=="fulfilled"&&<button className="workspace-button" onClick={()=>fulfill(order)}>تأكيد تنفيذ الطلب</button>}</div></article>)}</section>
  <p className="workspace-muted">هذا التدفق لا يتصل بمزود شحن أو دفع، ولا يمثل تأكيداً مالياً حقيقياً. كل الحالات مخزنة محلياً في هذا المتصفح.</p>
  {message&&<p role="status" className="workspace-notice">{message}</p>}
 </>;
}
