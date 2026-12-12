"use client";
import {useEffect,useState} from "react";
import {useM4FData} from "@/platform/data/provider-context";
import type {StoreProduct} from "@/platform/data/contracts";
export function StorePage(){
 const {store}=useM4FData();
 const [items,setItems]=useState<StoreProduct[]|null>(null);
 const [error,setError]=useState(false);
 const [selected,setSelected]=useState<StoreProduct|null>(null);
 useEffect(()=>{let live=true;store.catalogue().then(x=>{if(live)setItems(x)}).catch(()=>{if(live){setError(true);setItems([])}});return()=>{live=false}},[store]);
 return <><header className="workspace-page-header"><div><span className="workspace-eyebrow">M4F STORE</span><h1>متجر M4F</h1><p>كتالوج موحد وتجربة شراء مرتبطة بهويتك ومزاياك.</p></div></header><div className="workspace-notice">الأسعار والطلبات والدفع غير متصلة بمزود خارجي. لن نعرض سعراً أو نؤكد طلباً قبل وصول عرض سعر موثّق.</div>
 {selected&&<section className="workspace-card"><button className="onboarding-skip" onClick={()=>setSelected(null)}>إغلاق التفاصيل ×</button><h2>{selected.name}</h2><p>{selected.description}</p><span className="workspace-tag">{selected.category}</span><p>{selected.priceLabel}</p><button className="workspace-button" disabled title="يلزم ربط مزود أسعار ودفع">الشراء غير متاح حالياً</button></section>}
 {items===null?<div className="workspace-empty">جاري تحميل المنتجات...</div>:error?<div className="workspace-empty">تعذر تحميل الكتالوج. حاول مرة أخرى.</div>:items.length===0?<div className="workspace-empty">لا توجد منتجات متاحة حالياً.</div>:<div className="workspace-product-grid">{items.map(item=><article className="workspace-product" key={item.id}><div className="workspace-product-art">◇</div><span className="workspace-muted">{item.category}</span><h3>{item.name}</h3><p>{item.description}</p><span className="workspace-muted">{item.priceLabel}</span><div style={{marginTop:12}}><button className="workspace-button" onClick={()=>setSelected(item)}>تفاصيل المنتج</button></div></article>)}</div>}</>;
}
