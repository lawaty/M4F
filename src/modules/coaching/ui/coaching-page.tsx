"use client";
import {useEffect,useState} from "react";
import {useM4FData} from "@/platform/data/provider-context";
import {useDemoWorkflows,type DemoScenario} from "@/platform/demo/demo-workflows";
import {can} from "@/modules/team/domain/capabilities";
import {createCoachingRequest,transitionCoachingRequest,type CoachingRequest} from "../domain/coaching-request";
import {DemoCoachingRequestRepository} from "../infrastructure/demo-coaching-request-repository";
import type {BenefitSummary,CoachingOffering} from "@/platform/data/contracts";
import {WorkspaceSkeleton} from "@/platform/ui/workspace-skeleton";
import {WorkspaceError} from "@/platform/ui/workspace-error";

const scenarioLabels:Record<DemoScenario,string>={
 visitor:"زائر",unverified:"حساب غير مؤكد",member:"عضو عادي","team-member":"عضو فريق",
 "guide-author":"كاتب أدلة","application-reviewer":"مراجع طلبات","applicant-02":"متقدم لفريق M4F — 02","applicant-03":"متقدم لفريق M4F — 03","guide-reviewer":"مراجع أدلة",
 "guide-publisher":"مسؤول نشر","reputation-reviewer":"مراجع سمعة",moderator:"مشرف محتوى",
 coach:"مسؤول التدريب","store-manager":"مسؤول المتجر",administrator:"مدير المنصة"
};
const statusLabels={requested:"طلب جديد",accepted:"مقبول",scheduled:"موعد محدد",completed:"مكتمل",cancelled:"ملغي",declined:"مرفوض"};

export function CoachingPage(){
 const {coaching,benefits}=useM4FData();
 const {scenario,principal,selectScenario,notifications}=useDemoWorkflows();
 const [items,setItems]=useState<CoachingOffering[]|null>(null);
 const [benefitItems,setBenefitItems]=useState<BenefitSummary[]|null>(null);
 const [benefitError,setBenefitError]=useState(false);
 const [loadError,setLoadError]=useState(false);
 const [retry,setRetry]=useState(0);
 const [open,setOpen]=useState(false);
 const [goal,setGoal]=useState("");
 const [role,setRole]=useState("Jungle");
 const [heroes,setHeroes]=useState("");
 const [availability,setAvailability]=useState("");
 const [scheduleDrafts,setScheduleDrafts]=useState<Record<string,string>>({});
 const [requests,setRequests]=useState<CoachingRequest[]>([]);
 const [selectedRequestId,setSelectedRequestId]=useState<string|null>(null);
 const [requestRepository]=useState(()=>new DemoCoachingRequestRepository());
 const [requestsLoaded,setRequestsLoaded]=useState(false);
 const [message,setMessage]=useState("");
 const manager=can(principal,"coaching:manage");

 useEffect(()=>{let live=true;setLoadError(false);setItems(null);coaching.offerings().then(x=>{if(live)setItems(x)}).catch(()=>{if(live){setLoadError(true);setItems([])}});return()=>{live=false}},[coaching,retry]);
 useEffect(()=>{let live=true;setBenefitError(false);setBenefitItems(null);benefits.summary().then(x=>{if(live)setBenefitItems(x)}).catch(()=>{if(live)setBenefitError(true)});return()=>{live=false}},[benefits]);
 useEffect(()=>{try{setRequests(requestRepository.list());}catch{setRequests([])}setRequestsLoaded(true);},[requestRepository]);
 useEffect(()=>{if(!requestsLoaded)return;try{requestRepository.save(requests);}catch{setMessage("تعذر حفظ طلبات التدريب محلياً.");}},[requests,requestsLoaded,requestRepository]);

 function submit(){
  if(!principal.authenticated||principal.verified===false){setMessage("يلزم تسجيل الدخول وتأكيد الحساب لطلب التدريب.");return;}
  try{const request=createCoachingRequest({id:crypto.randomUUID(),memberId:principal.memberId,goal,role,heroes:heroes.split(",").map(x=>x.trim()).filter(Boolean),availability});setRequests(v=>[request,...v]);setMessage("تم تسجيل طلبك محلياً. لم يتم إرسال الطلب إلى مدرب فعلي.");setOpen(false);setGoal("");setHeroes("");setAvailability("");}
  catch(error){setMessage(error instanceof Error?error.message:"تعذر إنشاء الطلب.");}
 }
 function transition(request:CoachingRequest,next:CoachingRequest["status"],actor:"member"|"provider",scheduledAt?:string){
  try{const updated=transitionCoachingRequest(request,next,actor,scheduledAt);setRequests(current=>current.map(item=>item.id===request.id?updated:item));if(actor==="provider")void notifications.add({id:crypto.randomUUID(),memberId:request.memberId,kind:"system",title:"تحديث طلب التدريب",body:next==="scheduled"&&updated.scheduledAt?`تم تحديد موعد جلستك: ${new Date(updated.scheduledAt).toLocaleString("ar-EG")}`:({accepted:"تم قبول طلبك.",scheduled:"تم تحديد موعد لجلستك.",completed:"تم إكمال جلسة التدريب.",declined:"تعذر قبول طلب التدريب."} as const)[next as "accepted"|"scheduled"|"completed"|"declined"],createdAt:new Date().toISOString(),readAt:null});setMessage("تم تحديث حالة طلب التدريب.");}
  catch(error){setMessage(error instanceof Error?error.message:"تعذر تحديث الطلب.");}
 }
 const visibleRequests=requests.filter(request=>manager||request.memberId===principal.memberId);
 const selectedRequest=visibleRequests.find(request=>request.id===selectedRequestId)||null;

 return <>
  <header className="workspace-page-header"><div><span className="workspace-eyebrow">PERSONAL COACHING</span><h1>التدريب الشخصي</h1><p>جلسات مخصصة تساعدك تطور قراراتك وأداءك داخل اللعبة.</p></div><button className="workspace-button" onClick={()=>setOpen(v=>!v)} disabled={!principal.authenticated||principal.verified===false}>طلب تدريب</button></header>
  <section className="workspace-card"><h2>شخصية العرض التجريبي</h2><p>بدّل بين اللاعب ومسؤول التدريب لاختبار دورة الطلب. هذا محاكي محلي وليس نظام هوية إنتاجياً.</p><div className="workspace-form-field"><label htmlFor="coaching-scenario">الشخصية الحالية</label><select id="coaching-scenario" value={scenario} onChange={e=>selectScenario(e.target.value as DemoScenario)}>{Object.entries(scenarioLabels).map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></div></section>
  <section className="workspace-feature"><h2>مش كورسات عامة — تدريب مرتبط بهدفك.</h2><p>اكتشف مجالات التدريب واطلب مساعدة تناسب دورك ومستواك والأهداف التي تعمل عليها. الأهلية والمزايا تُقرأ من Benefits Engine ولا تُحسب هنا.</p></section>
  <section className="workspace-notice" aria-live="polite"><b>الأهلية والمزايا:</b> {benefitError?"تعذر التحقق من إعدادات المزايا؛ لن نفترض وجود خصم أو أهلية.":benefitItems===null?"جاري التحقق من إعدادات المزايا...":benefitItems.length===0||benefitItems.every(item=>item.availability==="not_configured")?"لم تُعتمد قواعد الأهلية أو مزايا التدريب بعد. يمكنك إرسال طلب استفسار تجريبي، لكنه ليس حجزاً مؤكداً.":benefitItems.filter(item=>item.availability==="available").map(item=>item.title).join("، ")||"لا توجد مزايا تدريب متاحة لحسابك حالياً."}</section>
  {open&&<section className="workspace-card"><h2>طلب جلسة تدريب</h2><div className="workspace-form-field"><label htmlFor="coaching-goal">هدفك من التدريب</label><textarea id="coaching-goal" value={goal} onChange={e=>setGoal(e.target.value)} placeholder="مثلاً: تحسين قرارات الـ Jungle في منتصف المباراة"/></div><div className="workspace-form-field"><label htmlFor="coaching-role">دورك الأساسي</label><select id="coaching-role" value={role} onChange={e=>setRole(e.target.value)}>{["Jungle","Mid Lane","Gold Lane","EXP Lane","Roamer"].map(x=><option key={x}>{x}</option>)}</select></div><div className="workspace-form-field"><label htmlFor="coaching-heroes">الأبطال (افصل بينهم بفاصلة)</label><input id="coaching-heroes" value={heroes} onChange={e=>setHeroes(e.target.value)}/></div><div className="workspace-form-field"><label htmlFor="coaching-availability">الأوقات المناسبة</label><input id="coaching-availability" value={availability} onChange={e=>setAvailability(e.target.value)} placeholder="مثلاً: مساء الخميس والجمعة"/></div><button className="workspace-button" onClick={submit} disabled={!goal.trim()||!availability.trim()}>إرسال طلب تجريبي</button></section>}
  {items===null?<WorkspaceSkeleton label="جاري تحميل مجالات التدريب..."/>:loadError?<WorkspaceError message="تعذر تحميل عروض التدريب." onRetry={()=>setRetry(value=>value+1)}/>:items.length===0?<div className="workspace-empty">لا توجد عروض تدريب متاحة حالياً.</div>:items.map(item=><article className="workspace-card coaching-offering-card" key={item.id}><div className="workspace-list-item"><div><b>{item.title}</b><small>{item.description}</small></div><span className="workspace-tag">{item.format}</span></div><button className="workspace-button secondary" disabled={!principal.authenticated||principal.verified===false} onClick={()=>{setGoal(current=>current.trim()?current:`أرغب في تدريب مخصص ضمن: ${item.title}`);setOpen(true);}}>طلب تدريب في هذا المجال</button></article>)}
  {selectedRequest&&<section className="workspace-card coaching-request-detail" aria-live="polite"><div className="workspace-list-item"><div><span className="workspace-eyebrow">REQUEST DETAILS</span><h2>تفاصيل طلب التدريب</h2><span className="workspace-tag">{statusLabels[selectedRequest.status]}</span></div><button className="workspace-button secondary" onClick={()=>setSelectedRequestId(null)}>إغلاق التفاصيل</button></div><div className="workspace-product-grid"><div><span className="workspace-muted">اللاعب</span><b>{selectedRequest.memberId}</b></div><div><span className="workspace-muted">الدور الأساسي</span><b>{selectedRequest.role}</b></div><div><span className="workspace-muted">الأبطال</span><b>{selectedRequest.heroes.join("، ")||"لم يحدد"}</b></div><div><span className="workspace-muted">الأوقات المناسبة</span><b>{selectedRequest.availability}</b></div>{selectedRequest.scheduledAt&&<div><span className="workspace-muted">الموعد المحدد</span><b>{new Date(selectedRequest.scheduledAt).toLocaleString("ar-EG")}</b></div>}</div><h3>هدف التدريب</h3><p>{selectedRequest.goal}</p><h3>ماذا بعد؟</h3><p>{selectedRequest.status==="requested"?"ينتظر الطلب مراجعة مسؤول التدريب.":selectedRequest.status==="accepted"?"تم قبول الطلب؛ الخطوة التالية تحديد موعد مناسب.":selectedRequest.status==="scheduled"?"تم تحديد الموعد؛ بعد الجلسة يمكن لمسؤول التدريب تسجيل اكتمالها.":selectedRequest.status==="completed"?"اكتملت هذه الرحلة التجريبية.":selectedRequest.status==="cancelled"?"ألغى اللاعب الطلب.": "لم يتم قبول الطلب."}</p><p className="workspace-muted">لا يتضمن هذا النموذج تقويماً أو محادثة أو رابط جلسة فعلية.</p></section>}
  <section className="workspace-card"><h2>{manager?"طلبات التدريب — قائمة المدرب":"طلباتي للتدريب"}</h2>{!requestsLoaded?<WorkspaceSkeleton label="جاري تحميل الطلبات..."/>:visibleRequests.length===0?<div className="workspace-empty">لا توجد طلبات تدريب حالياً.</div>:visibleRequests.map(request=><article className="workspace-list-item" key={request.id}><div><b>{request.goal}</b><small>{request.memberId} · {request.role} · {request.heroes.join("، ")||"لم يحدد أبطالاً"}</small><small>{request.availability} · {statusLabels[request.status]}{request.scheduledAt?" · "+new Date(request.scheduledAt).toLocaleString("ar-EG"):""}</small><button className="workspace-button secondary" onClick={()=>setSelectedRequestId(request.id)}>عرض تفاصيل الطلب</button></div><div className="workspace-review-actions">{manager&&request.status==="requested"&&<><button className="workspace-button" onClick={()=>transition(request,"accepted","provider")}>قبول الطلب</button><button className="workspace-button danger" onClick={()=>transition(request,"declined","provider")}>رفض الطلب</button></>}{manager&&request.status==="accepted"&&<div className="workspace-review-panel"><label htmlFor={"coaching-schedule-"+request.id}>موعد الجلسة</label><input id={"coaching-schedule-"+request.id} type="datetime-local" value={scheduleDrafts[request.id]||""} onChange={e=>setScheduleDrafts(current=>({...current,[request.id]:e.target.value}))}/><button className="workspace-button" disabled={!(scheduleDrafts[request.id]||"")||Number.isNaN(new Date(scheduleDrafts[request.id]).getTime())||new Date(scheduleDrafts[request.id]).getTime()<=Date.now()} onClick={()=>{transition(request,"scheduled","provider",new Date(scheduleDrafts[request.id]).toISOString());setScheduleDrafts(current=>{const next={...current};delete next[request.id];return next;});}}>تأكيد الموعد</button></div>}{manager&&request.status==="scheduled"&&<button className="workspace-button" onClick={()=>transition(request,"completed","provider")}>إنهاء الجلسة</button>}{!manager&&request.memberId===principal.memberId&&(request.status==="requested"||request.status==="accepted"||request.status==="scheduled")&&<button className="workspace-button secondary" onClick={()=>transition(request,"cancelled","member")}>إلغاء الطلب</button>}</div></article>)}</section>
  <p className="workspace-muted">حالات الطلب محفوظة في هذا المتصفح فقط. لا يوجد مدرب فعلي أو نظام جدولة أو دفع متصل.</p>
  {message&&<p role="status" className="workspace-notice">{message}</p>}
 </>;
}
