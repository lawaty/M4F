"use client";

import type { StoreProduct } from "@/platform/data/contracts";
import type { StoreOrder } from "../domain/order";
import { calculateOrderTotal } from "../domain/order";
import { WorkspaceSkeleton } from "@/platform/ui/workspace-skeleton";
import { WorkspaceError } from "@/platform/ui/workspace-error";

interface StoreOrderListProps {
  manager: boolean;
  memberId: string;
  ready: boolean;
  loadError: boolean;
  onRetry(): void;
  visibleOrders: StoreOrder[];
  items: StoreProduct[] | null;
  onSelectOrder(orderId: string): void;
  onStartPayment(order: StoreOrder): void;
  onFinishPayment(order: StoreOrder): void;
  onFailPayment(order: StoreOrder): void;
  onFulfill(order: StoreOrder, status: "pending" | "fulfilled" | "failed"): void;
}

function formatAmount(value: number, currency: string) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 2 }).format(value);
}

const paymentLabels = {
  not_started: "لم يبدأ",
  pending: "قيد المحاكاة",
  paid: "تم الدفع التجريبي",
  failed: "فشل الدفع التجريبي",
  refunded: "مسترد",
};

const fulfillmentLabels = {
  not_started: "لم يبدأ",
  pending: "قيد التنفيذ",
  fulfilled: "تم التنفيذ",
  failed: "تعذر التنفيذ",
};

export function StoreOrderList({
  manager,
  memberId,
  ready,
  loadError,
  onRetry,
  visibleOrders,
  items,
  onSelectOrder,
  onStartPayment,
  onFinishPayment,
  onFailPayment,
  onFulfill,
}: StoreOrderListProps) {
  return   <section className="workspace-card"><h2>{manager?"الطلبات والتنفيذ":"طلباتك"}</h2>{!ready?<WorkspaceSkeleton label="جاري تحميل الطلبات..."/>:loadError?<WorkspaceError message="تعذر استعادة سجل الطلبات المحفوظ. لم يتم عرض سجل فارغ بديلاً عنه." onRetry={onRetry}/>:visibleOrders.length===0?<div className="workspace-empty">لم يتم إنشاء طلبات بعد.</div>:visibleOrders.map(order=><article className="workspace-list-item" key={order.id}><div><b>{items?.find(item=>item.id===order.productId)?.name||order.productId}</b><small>{order.memberId} · الكمية {order.quantity} · {formatAmount(order.unitPrice,order.currency)} للوحدة</small><button className="workspace-button secondary" onClick={()=>onSelectOrder(order.id)}>عرض تفاصيل الطلب</button><small>إجمالي الطلب: <b>{formatAmount(calculateOrderTotal(order),order.currency)}</b></small><small>الدفع: {paymentLabels[order.payment]} · التنفيذ: {fulfillmentLabels[order.fulfillment]}</small></div><div className="workspace-review-actions">{!manager&&order.memberId===memberId&&(order.payment==="not_started"||order.payment==="failed")&&<button className="workspace-button" onClick={()=>onStartPayment(order)}>{order.payment==="failed"?"إعادة محاولة الدفع التجريبي":"بدء محاكاة الدفع"}</button>}{!manager&&order.memberId===principal.memberId&&order.payment==="pending"&&<><button className="workspace-button" onClick={()=>onFinishPayment(order)}>تأكيد نجاح الدفع التجريبي</button><button className="workspace-button secondary" onClick={()=>onFailPayment(order)}>محاكاة فشل الدفع</button></>}{manager&&order.payment==="paid"&&order.fulfillment==="not_started"&&<><button className="workspace-button secondary" onClick={()=>onFulfill(order,"pending")}>بدء التنفيذ</button><button className="workspace-button danger" onClick={()=>onFulfill(order,"failed")}>تعذر التنفيذ</button></>}{manager&&order.payment==="paid"&&order.fulfillment==="pending"&&<><button className="workspace-button" onClick={()=>onFulfill(order,"fulfilled")}>تأكيد التنفيذ</button><button className="workspace-button danger" onClick={()=>onFulfill(order,"failed")}>تعذر التنفيذ</button></>}{manager&&order.payment==="paid"&&order.fulfillment==="failed"&&<button className="workspace-button secondary" onClick={()=>onFulfill(order,"pending")}>إعادة محاولة التنفيذ</button>}</div></article>)}</section>;
}
