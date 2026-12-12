"use client";
import Link from "next/link";
import {useEffect,useRef,useState} from "react";
import {useDemoWorkflows} from "@/platform/demo/demo-workflows";
import {markAllNotificationsRead,markNotificationRead,type M4FNotification} from "../domain/notification";
import {safeReturnPath} from "@/modules/identity/domain/return-path";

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
 const [filter,setFilter]=useState<"all"|"unread">("all");
 const [reloadVersion,setReloadVersion]=useState(0);
 const root=useRef<HTMLDivElement>(null);
 const trigger=useRef<HTMLButtonElement>(null);
 const panel=useRef<HTMLElement>(null);
 const wasOpen=useRef(false);
 const unread=items.filter(item=>!item.readAt).length;
 const visibleItems=filter==="unread"?items.filter(item=>!item.readAt):items;
 const destination=(item:M4FNotification)=>item.targetPath?safeReturnPath(item.targetPath):(item.kind==="guide_update"?"/guides":item.kind==="team_application"?"/team":item.kind==="order_update"?"/store":item.kind==="reply"||item.kind==="accepted_answer"?"/":"/profile");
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
 },[principal.authenticated,principal.memberId,notifications,reloadVersion]);
 useEffect(()=>{
  if(!open){if(wasOpen.current)trigger.current?.focus();wasOpen.current=false;return;}
  wasOpen.current=true;
  const first=panel.current?.querySelector<HTMLElement>("button:not([disabled]),a[href],[tabindex='0']");
  first?.focus();
  const outside=(event:PointerEvent)=>{if(!root.current?.contains(event.target as Node))setOpen(false)};
  const keyboard=(event:KeyboardEvent)=>{
   if(event.key==="Escape"){event.preventDefault();setOpen(false);return;}
   if(event.key!=="Tab"||!panel.current)return;
   const controls=Array.from(panel.current.querySelectorAll<HTMLElement>("button:not([disabled]),a[href],[tabindex='0']")).filter(item=>item.offsetParent!==null);
   if(!controls.length)return;
   const firstControl=controls[0],lastControl=controls[controls.length-1];
   if(event.shiftKey&&document.activeElement===firstControl){event.preventDefault();lastControl.focus();}
   else if(!event.shiftKey&&document.activeElement===lastControl){event.preventDefault();firstControl.focus();}
  };
  document.addEventListener("pointerdown",outside);document.addEventListener("keydown",keyboard);
  return()=>{document.removeEventListener("pointerdown",outside);document.removeEventListener("keydown",keyboard)};
 },[open]);
 async function persist(next:M4FNotification[]){
  setItems(next);setError(false);
  try{await notifications.save(next);localStorage.setItem(`m4f:notifications:${principal.memberId}:v1`,JSON.stringify(next));}
  catch{setError(true)}
 }
 function markOne(id:string){void persist(items.map(item=>item.id===id?markNotificationRead(item,new Date().toISOString()):item));}
 function markAll(){void persist(markAllNotificationsRead(items,new Date().toISOString()));}
 return <div className="notifications-popover" ref={root}>
  <button ref={trigger} type="button" className="notifications-trigger" aria-label="الإشعارات" aria-haspopup="dialog" aria-controls="notifications-panel" aria-expanded={open} onClick={()=>setOpen(value=>!value)}>
   ♧{unread>0&&<span className="notifications-count" role="status" aria-live="polite" aria-label={unread+" إشعارات غير مقروءة"}>{unread>99?"99+":unread}</span>}
  </button>
  {open&&<section id="notifications-panel" ref={panel} className="notifications-panel" role="dialog" aria-modal="true" aria-labelledby="notifications-title">
   <div className="notifications-panel-head"><b id="notifications-title">الإشعارات</b><button type="button" aria-label="إغلاق الإشعارات" onClick={()=>setOpen(false)}>×</button>{unread>0&&<button type="button" onClick={markAll}>قراءة الكل</button>}</div><div className="notifications-filters"><button type="button" className={filter==="all"?"active":""} aria-pressed={filter==="all"} onClick={()=>setFilter("all")}>الكل ({items.length})</button><button type="button" className={filter==="unread"?"active":""} aria-pressed={filter==="unread"} onClick={()=>setFilter("unread")}>غير مقروءة ({unread})</button></div>
   {!principal.authenticated?<div className="notifications-empty">سجّل الدخول لمتابعة إشعاراتك.<p><Link href="/login" onClick={()=>setOpen(false)}>تسجيل الدخول</Link></p></div>
    :loading?<><p className="workspace-loading-label">جاري تحميل الإشعارات</p>{[1,2,3].map(index=><div className="notifications-item" key={index}><span className="workspace-skeleton" style={{width:36,height:36,borderRadius:20}}/><div className="notifications-item-content"><span className="workspace-skeleton workspace-skeleton-line medium"/><span className="workspace-skeleton workspace-skeleton-line long"/></div></div>)}</>
    :error?<div className="notifications-empty">تعذر تحميل الإشعارات. <button type="button" className="notifications-item-action" onClick={()=>setReloadVersion(value=>value+1)}>إعادة المحاولة</button></div>
    :visibleItems.length===0?<div className="notifications-empty">{filter==="unread"?"لا توجد إشعارات غير مقروءة.":"لا توجد إشعارات حالياً."}</div>
    :visibleItems.map(item=><article className={item.readAt?"notifications-item":"notifications-item unread"} key={item.id}>
      <div className="notifications-item-content"><Link href={destination(item)} onClick={()=>{if(!item.readAt)markOne(item.id);setOpen(false)}}>{item.title||labels[item.kind]}</Link><p>{item.body}</p><time>{relativeTime(item.createdAt)}</time></div>
      {!item.readAt&&<button type="button" className="notifications-item-action" onClick={()=>markOne(item.id)}>قراءة</button>}
     </article>)}
   <Link className="notifications-panel-footer" href="/profile" onClick={()=>setOpen(false)}>إدارة الحساب والتفضيلات</Link>
  </section>}
 </div>;
}
