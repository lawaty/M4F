"use client";
import Link from "next/link";
import {useEffect,useRef,useState} from "react";
import {useDemoWorkflows} from "@/platform/demo/demo-workflows";
import {markAllNotificationsRead,markNotificationRead,type M4FNotification} from "../domain/notification";

const labels:Record<M4FNotification["kind"],string>={reply:"رد جديد",accepted_answer:"إجابة مقبولة",guide_update:"دليل رسمي",team_application:"طلب الفريق",order_update:"طلب متجر",system:"تحديث"};
function relativeTime(value:string){
 const date=new Date(value);
 if(Number.isNaN(date.getTime()))return value;
 const minutes=Math.max(0,Math.floor((Date.now()-date.getTime())/60000));
 if(minutes<1)return "الآن";
 if(minutes<60)return `منذ ${minutes} دقيقة`;
 const hours=Math.floor(minutes/60);
 if(hours<24)return `منذ ${hours} ساعة`;
 return `منذ ${Math.floor(hours/24)} يوم`;
}
export function NotificationsPopover(){
 const {notifications,principal}=useDemoWorkflows();
 const [open,setOpen]=useState(false);
 const [items,setItems]=useState<M4FNotification[]>([]);
 const [loading,setLoading]=useState(false);
 const [error,setError]=useState(false);
 const root=useRef<HTMLDivElement>(null);
 const unread=items.filter(item=>!item.readAt).length;
 useEffect(()=>{
  if(!principal.authenticated){setItems([]);setLoading(false);return;}
  let active=true;
  const load=()=>{setLoading(true);setError(false);notifications.list(principal.memberId).then(data=>{
    if(!active)return;setItems(data.filter(item=>item.memberId===principal.memberId));setLoading(false);
   }).catch(()=>{if(active){setError(true);setLoading(false)}});};
  load();
  window.addEventListener("m4f:notifications-changed",load);
  window.addEventListener("storage",load);
  return()=>{active=false;window.removeEventListener("m4f:notifications-changed",load);window.removeEventListener("storage",load)};
 },[principal.authenticated,principal.memberId,notifications]);
 useEffect(()=>{
  if(!open)return;
  const outside=(event:PointerEvent)=>{if(!root.current?.contains(event.target as Node))setOpen(false)};
  const escape=(event:KeyboardEvent)=>{if(event.key==="Escape")setOpen(false)};
  document.addEventListener("pointerdown",outside);document.addEventListener("keydown",escape);
  return()=>{document.removeEventListener("pointerdown",outside);document.removeEventListener("keydown",escape)};
 },[open]);
 async function persist(next:M4FNotification[]){
  setItems(next);setError(false);
  try{await notifications.save(next);localStorage.setItem(`m4f:notifications:${principal.memberId}:v1`,JSON.stringify(next));}
  catch{setError(true)}
 }
 function markOne(id:string){void persist(items.map(item=>item.id===id?markNotificationRead(item,new Date().toISOString()):item));}
 function markAll(){void persist(markAllNotificationsRead(items,new Date().toISOString()));}
 return <div className="notifications-popover" ref={root}>
  <button type="button" className="notifications-trigger" aria-label="الإشعارات" aria-haspopup="dialog" aria-expanded={open} onClick={()=>setOpen(value=>!value)}>
   ♧{unread>0&&<span className="notifications-count">{unread>99?"99+":unread}</span>}
  </button>
  {open&&<section className="notifications-panel" role="dialog" aria-label="الإشعارات">
   <div className="notifications-panel-head"><b>الإشعارات</b>{unread>0&&<button type="button" onClick={markAll}>قراءة الكل</button>}</div>
   {!principal.authenticated?<div className="notifications-empty">سجّل الدخول لمتابعة إشعاراتك.<p><Link href="/login" onClick={()=>setOpen(false)}>تسجيل الدخول</Link></p></div>
    :loading?<><p className="workspace-loading-label">جاري تحميل الإشعارات</p>{[1,2,3].map(index=><div className="notifications-item" key={index}><span className="workspace-skeleton" style={{width:36,height:36,borderRadius:20}}/><div className="notifications-item-content"><span className="workspace-skeleton workspace-skeleton-line medium"/><span className="workspace-skeleton workspace-skeleton-line long"/></div></div>)}</>
    :error?<div className="notifications-empty">تعذر تحميل الإشعارات. <button type="button" className="notifications-item-action" onClick={()=>setOpen(false)}>إغلاق وإعادة المحاولة</button></div>
    :items.length===0?<div className="notifications-empty">لا توجد إشعارات جديدة حالياً.</div>
    :items.slice(0,8).map(item=><article className={item.readAt?"notifications-item":"notifications-item unread"} key={item.id}>
      <div className="notifications-item-content"><b>{item.title||labels[item.kind]}</b><p>{item.body}</p><time>{relativeTime(item.createdAt)}</time></div>
      {!item.readAt&&<button type="button" className="notifications-item-action" onClick={()=>markOne(item.id)}>قراءة</button>}
     </article>)}
   <Link className="notifications-panel-footer" href="/profile" onClick={()=>setOpen(false)}>إدارة الحساب والتفضيلات</Link>
  </section>}
 </div>;
}
