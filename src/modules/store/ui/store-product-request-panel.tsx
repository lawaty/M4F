"use client";

import Link from "next/link";
import type { StoreProduct } from "@/platform/data/contracts";

interface StoreProductRequestPanelProps {
  product: StoreProduct | null;
  quantity: string;
  onQuantityChange(value: string): void;
  playerId: string;
  onPlayerIdChange(value: string): void;
  serverId: string;
  onServerIdChange(value: string): void;
  authenticated: boolean;
  verified?: boolean;
  workflowLoadError: boolean;
  onClose(): void;
  onRequestQuote(): void;
}

export function StoreProductRequestPanel({
  product,
  quantity,
  onQuantityChange,
  playerId,
  onPlayerIdChange,
  serverId,
  onServerIdChange,
  authenticated,
  verified,
  workflowLoadError,
  onClose,
  onRequestQuote,
}: StoreProductRequestPanelProps) {
  if (!product) return null;

  return   <section className="workspace-card"><button className="onboarding-skip" onClick={()=>onClose()}>إغلاق التفاصيل ×</button><h2>{product.name}</h2><p>{product.description}</p><span className="workspace-tag">{product.category}</span><p>{product.priceLabel}</p><div className="workspace-form-field"><label htmlFor="store-quantity">الكمية</label><input id="store-quantity" type="number" min="1" step="1" value={quantity} onChange={e=>onQuantityChange(e.target.value)}/></div><div className="workspace-form-field"><label htmlFor="store-player-id">MLBB Player ID</label><input id="store-player-id" inputMode="numeric" pattern="[0-9]*" value={recipientPlayerId} onChange={e=>onPlayerIdChange(e.target.value)} placeholder="مثلاً 12345678"/></div><div className="workspace-form-field"><label htmlFor="store-server-id">Server ID</label><input id="store-server-id" inputMode="numeric" pattern="[0-9]*" value={recipientServerId} onChange={e=>onServerIdChange(e.target.value)} placeholder="مثلاً 1234"/></div><p className="workspace-muted">راجع Player ID وServer ID قبل الإرسال. سيُستخدمان لتحديد حساب الاستلام في هذا الطلب التجريبي.</p>{authenticated&&verified!==false?<button className="workspace-button" onClick={requestQuote} disabled={workflowLoadError||!Number.isInteger(Number(quantity))||Number(quantity)<1||!recipientPlayerId.trim()||!recipientServerId.trim()}>طلب عرض سعر</button>:<Link className="workspace-button" href={authenticated?"/verify?next=%2Fstore":"/login?next=%2Fstore"}>{authenticated?"تأكيد الحساب لطلب عرض سعر":"سجّل الدخول لطلب عرض سعر"}</Link>}</section>};
}
