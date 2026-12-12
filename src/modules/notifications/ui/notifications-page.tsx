"use client";
import {useEffect,useState} from "react";
import {useDemoWorkflows} from "@/platform/demo/demo-workflows";
import {markAllNotificationsRead,markNotificationRead,type M4FNotification} from "../domain/notification";
const labels={reply:"رد",accepted_answer:"إجابة مقبولة",guide_update:"دليل رسمي",team_application:"طلب الفريق",order_update:"طلب متجر",system:"النظام"};
export function NotificationsPage(){
 const {notifications,principal}=useDemoWorkflows();
 const [items,setItems]=useState<M4FNotification[]>([]);
 const [loading,setLoading]=useState(true);
 const [error,setError]=useState(false);
 useEffect(()=>{let live=true;if(!principal.authenticated){setItems([]);setLoading(false);return()=>{live=false}}Promise.resolve().then(async()=>{const raw=localStorage.getItem(`m4f:notifications:${principal.memberId}:v1`)||(principal.memberId==="demo-member"?localStorage.getItem("m4f:notifications:v1"):null);if(raw)return JSON.parse(raw) as M4FNotification[];return notifications.list(principal.memberId)}).then(data=>{if(live){setItems(data.filter(item=>item.memberId===principal.memberId));setLoading(false)}}).catch(()=>{if(live){setError(true);setLoading(false)}});return()=>{live=false}},[notifications,principal]);
 async function save(next:M4FNotification[]){setItems(next);try{await notifications.save(next);localStorage.setItem(`m4f:notifications:${principal.memberId}:v1`,JSON.stringify(next));}catch{setError(true);}}
 function markOne(id:string){save(items.map(item=>item.id===id?markNotificationRead(item,new Date().toISOString()):item));}
 function markAll(){save(markAllNotificationsRead(items,new Date().toISOString()));}
 const unread=items.filter(item=>!item.readAt).length;
 return <><header className="workspace-page-header"><div><span className="workspace-eyebrow">YOUR UPDATES</span><h1>الإشعارات</h1><p>تابع الردود وتحديثات الأدلة والطلبات.</p></div>{unread>0&&<button className="workspace-button" onClick={markAll}>تحديد الكل كمقروء</button>}</header>{!principal.authenticated?<div className="workspace-empty">سجّل الدخول لعرض إشعاراتك.</div>:loading?<div className="workspace-empty">جاري تحميل الإشعارات...</div>:error?<div className="workspace-empty">تعذر تحميل الإشعارات أو حفظ التغيير.</div>:items.length===0?<div className="workspace-empty">لا توجد إشعارات حالياً.</div>:items.map(item=><article className={item.readAt?"workspace-card notification-read":"workspace-card notification-unread"} key={item.id}><div className="workspace-list-item"><div><span className="workspace-tag">{labels[item.kind]}</span><b>{item.title}</b><small>{item.body}</small><small>{item.createdAt}</small></div>{!item.readAt&&<button className="workspace-button" onClick={()=>markOne(item.id)}>تحديد كمقروء</button>}</div></article>)}</>;
}
