"use client";
import {useEffect,useState} from "react";
import {useM4FData} from "@/platform/data/provider-context";
import {createCoachingRequest,transitionCoachingRequest,type CoachingRequest} from "../domain/coaching-request";
import {useDemoWorkflows} from "@/platform/demo/demo-workflows";
import type {CoachingOffering} from "@/platform/data/contracts";
export function CoachingPage(){
 const {coaching}=useM4FData();
 const {principal}=useDemoWorkflows();
 const [items,setItems]=useState<CoachingOffering[]|null>(null);
 const [loadError,setLoadError]=useState(false);
 const [open,setOpen]=useState(false);
 const [goal,setGoal]=useState("");
 const [role,setRole]=useState("Jungle");
 const [heroes,setHeroes]=useState("");
 const [availability,setAvailability]=useState("");
 const [requests,setRequests]=useState<CoachingRequest[]>([]);
 const [message,setMessage]=useState("");
 const [requestsLoadedFor,setRequestsLoadedFor]=useState<string|null>(null);
 useEffect(()=>{let live=true;coaching.offerings().then(x=>{if(live)setItems(x)}).catch(()=>{if(live){setLoadError(true);setItems([])}}).catch(()=>{if(live)setItems([])});return()=>{live=false}},[coaching]);
 useEffect(()=>{setRequestsLoadedFor(null);try{const raw=localStorage.getItem(`m4f:coaching-requests:${principal.memberId}:v1`);setRequests(raw?JSON.parse(raw) as CoachingRequest[]:[]);}catch{setRequests([])}setRequestsLoadedFor(principal.memberId);},[principal.memberId]);
 useEffect(()=>{if(requestsLoadedFor!==principal.memberId)return;try{localStorage.setItem(`m4f:coaching-requests:${principal.memberId}:v1`,JSON.stringify(requests));}catch{setMessage("تعذر حفظ طلبات التدريب محلياً.");}},[requests,requestsLoadedFor,principal.memberId]);
 function submit(){if(!principal.authenticated||principal.verified===false){setMessage("يلزم تسجيل الدخول وتأكيد الحساب لطلب التدريب.");return;}try{const request=createCoachingRequest({id:crypto.randomUUID(),memberId:principal.memberId,goal,role,heroes:heroes.split(",").map(x=>x.trim()).filter(Boolean),availability});setRequests(v=>[request,...v]);setMessage("تم تسجيل طلبك محلياً. لم يتم تأكيد حجز أو إرسال الطلب إلى مدرب فعلي.");setOpen(false);setGoal("");setHeroes("");setAvailability("");}catch(error){setMessage(error instanceof Error?error.message:"تعذر إنشاء الطلب.");}}
 return <>
  <header className="workspace-page-header"><div><span className="workspace-eyebrow">PERSONAL COACHING</span><h1>التدريب الشخصي</h1><p>جلسات مخصصة تساعدك تطور قراراتك وأداءك داخل اللعبة.</p></div><button className="workspace-button" onClick={()=>setOpen(v=>!v)}>طلب تدريب</button></header>
  <section className="workspace-feature"><h2>مش كورسات عامة — تدريب مرتبط بهدفك.</h2><p>اكتشف مجالات التدريب واطلب مساعدة تناسب دورك ومستواك والأهداف التي تعمل عليها. الأهلية والمزايا تُقرأ من Benefits Engine ولا تُحسب هنا.</p></section>
  {open&&!principal.authenticated&&<section className="workspace-notice">سجّل الدخول لطلب التدريب. <a href="/login">تسجيل الدخول</a></section>}
  {open&&principal.authenticated&&<section className="workspace-card"><h2>طلب جلسة تدريب</h2><div className="workspace-form-field"><label htmlFor="coaching-goal">هدفك من التدريب</label><textarea id="coaching-goal" value={goal} onChange={e=>setGoal(e.target.value)} placeholder="مثلاً: تحسين قرارات الـ Jungle في منتصف المباراة"/></div><div className="workspace-form-field"><label htmlFor="coaching-role">دورك الأساسي</label><select id="coaching-role" value={role} onChange={e=>setRole(e.target.value)}>{["Jungle","Mid Lane","Gold Lane","EXP Lane","Roamer"].map(x=><option key={x}>{x}</option>)}</select></div><div className="workspace-form-field"><label htmlFor="coaching-heroes">الأبطال (افصل بينهم بفاصلة)</label><input id="coaching-heroes" value={heroes} onChange={e=>setHeroes(e.target.value)}/></div><div className="workspace-form-field"><label htmlFor="coaching-availability">الأوقات المناسبة</label><input id="coaching-availability" value={availability} onChange={e=>setAvailability(e.target.value)} placeholder="مثلاً: مساء الخميس والجمعة"/></div><button className="workspace-button" onClick={submit}>إرسال طلب تجريبي</button></section>}
  {items===null?<div className="workspace-empty">جاري تحميل مجالات التدريب...</div>:loadError?<div className="workspace-empty">تعذر تحميل عروض التدريب.</div>:items.length===0?<div className="workspace-empty">لا توجد عروض تدريب متاحة حالياً.</div>:items.map(item=><article className="workspace-card" key={item.id}><div className="workspace-list-item"><div><b>{item.title}</b><small>{item.description}</small></div><span className="workspace-tag">{item.format}</span></div></article>)}
  {requests.map(request=><article className="workspace-card" key={request.id}><b>طلب تدريب · {({requested:"مُرسل",accepted:"مقبول",scheduled:"مجدول",completed:"مكتمل",cancelled:"ملغي"} as const)[request.status]}</b><p>{request.goal} · {request.role} · {request.availability}</p><span className="workspace-muted">محفوظ على هذا المتصفح فقط — لا يوجد مدرب فعلي متصل.</span>{request.status==="requested"&&request.memberId===principal.memberId&&<button className="workspace-button secondary" onClick={()=>{try{setRequests(v=>v.map(item=>item.id===request.id?transitionCoachingRequest(item,"cancelled","member"):item));}catch(error){setMessage(error instanceof Error?error.message:"تعذر إلغاء الطلب.");}}}>إلغاء الطلب</button>}</article>)}
  {message&&<p role="status" className="workspace-notice">{message}</p>}
 </>;
}
