"use client";

import type { StoreProduct } from "@/platform/data/contracts";
import type { StoreOrder } from "../domain/order";
import { calculateOrderTotal } from "../domain/order";

interface StoreOrderDetailProps {
  order: StoreOrder | null;
  items: StoreProduct[] | null;
  onClose(): void;
}

function formatAmount(value: number, currency: string) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 2 }).format(value);
}

export function StoreOrderDetail({ order, items, onClose }: StoreOrderDetailProps) {
  if (!order) return null;

  return   <section className="workspace-card store-order-detail" aria-live="polite"><div className="workspace-list-item"><div><span className="workspace-eyebrow">ORDER DETAILS</span><h2>تفاصيل الطلب</h2><small dir="ltr">{order.id}</small></div><button className="workspace-button secondary" onClick={()=>onClose()}>إغلاق التفاصيل</button></div><div className="workspace-product-grid"><div><span className="workspace-muted">المنتج</span><b>{items?.find(item=>item.id===order.productId)?.name||order.productId}</b></div><div><span className="workspace-muted">صاحب الطلب</span><b>{order.memberId}</b></div><div><span className="workspace-muted">حساب الاستلام</span><b>Player ID {order.recipient?.playerId||"غير محدد"} · Server ID {order.recipient?.serverId||"غير محدد"}</b></div><div><span className="workspace-muted">الكمية</span><b>{order.quantity}</b></div><div><span className="workspace-muted">سعر الوحدة</span><b>{formatAmount(order.unitPrice,order.currency)}</b></div><div><span className="workspace-muted">الإجمالي</span><b>{formatAmount(calculateOrderTotal(order),order.currency)}</b></div></div><h3>تقدم الطلب</h3><ol className="store-order-timeline"><li className="complete"><b>تم قبول عرض السعر</b><small>تم إنشاء الطلب من عرض السعر المقبول.</small></li><li className={order.payment!=="not_started"?"complete":""}><b>الدفع</b><small>{({not_started:"لم تبدأ المحاكاة",pending:"بانتظار نتيجة الدفع التجريبي",paid:"تم تسجيل الدفع التجريبي",failed:"فشلت محاولة الدفع التجريبية",refunded:"تم تسجيل الاسترداد"} as const)[order.payment]}</small></li><li className={order.fulfillment==="fulfilled"?"complete":""}><b>التنفيذ</b><small>{({not_started:"لم يبدأ التنفيذ",pending:"الطلب قيد التنفيذ",fulfilled:"تم تنفيذ الطلب",failed:"تعذر التنفيذ"} as const)[order.fulfillment]}</small></li></ol><p className="workspace-muted">هذه حالة محلية توضيحية وليست إثبات دفع أو شحن.</p></section>};
}
