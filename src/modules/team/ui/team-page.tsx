"use client";
import { useEffect, useState } from "react";
import { useM4FData } from "@/platform/data/provider-context";
import { useDemoWorkflows, type DemoScenario } from "@/platform/demo/demo-workflows";
import { can } from "../domain/capabilities";
import type { TeamPath } from "@/platform/data/contracts";
const scenarioLabels: Record<DemoScenario,string> = {
  visitor: "زائر غير مسجّل",
  unverified: "حساب غير مؤكّد",
  member: "عضو عادي",
  "team-member": "عضو فريق بدون صلاحيات خاصة",
  "guide-author": "عضو فريق — كاتب أدلة",
  "application-reviewer": "مراجع طلبات",
  "guide-reviewer": "مراجع أدلة",
  "guide-publisher": "مسؤول نشر الأدلة",
  "reputation-reviewer": "مراجع السمعة",
  moderator: "مشرف محتوى",
  administrator: "مدير المنصة (تجريبي)"
};
export function TeamPage() {
 const { team } = useM4FData();
 const { scenario, principal, selectScenario, application, submit, decide } = useDemoWorkflows();
 const [items,setItems]=useState<TeamPath[]|null>(null);
 const [evidence,setEvidence]=useState("");
 const [reason,setReason]=useState("");
 const [message,setMessage]=useState("");
 useEffect(()=>{let live=true;team.contributionPaths().then(x=>{if(live)setItems(x)}).catch(()=>{if(live)setItems([])});return()=>{live=false}},[team]);
 function apply(){try{submit(evidence.split("\n").map(x=>x.trim()).filter(Boolean));setMessage("تم إرسال الطلب للمراجعة في بيئة العرض التجريبية.");}catch(error){setMessage(error instanceof Error?error.message:"تعذر إرسال الطلب.");}}
 function review(action:"approve"|"reject"|"request_information"){try{decide(action,reason);setMessage("تم تسجيل القرار التجريبي مع اسم المراجع والسبب.");}catch(error){setMessage(error instanceof Error?error.message:"تعذر تسجيل القرار.");}}
 return <>
  <header className="workspace-page-header"><div><span className="workspace-eyebrow">M4F EXPERT TEAM</span><h1>فريق خبراء M4F</h1><p>العضوية اعتماد تنظيمي، والصلاحيات تُمنح بشكل مستقل حسب المسؤولية.</p></div></header>
  <section className="workspace-feature"><h2>الخبرة مسؤولية، والعضوية موافقة تنظيمية.</h2><p>الخبرة والأعمال السابقة تؤهلك للتقديم، لكنها لا تضمن القبول. كل طلب يخضع لمراجعة بشرية يدوية. عضوية الفريق لا تمنح تلقائياً صلاحية كتابة الأدلة أو مراجعتها أو نشرها أو إدارة الفريق.</p></section>
  <section className="workspace-card">
   <h2>سيناريو المستخدم التجريبي</h2><p>بدّل الشخصية لاختبار اختلاف الصلاحيات. هذا محاكي محلي وليس نظام هوية إنتاجياً.</p>
   <div className="workspace-form-field"><label htmlFor="demo-scenario">الشخصية الحالية</label><select id="demo-scenario" value={scenario} onChange={e=>selectScenario(e.target.value as DemoScenario)}>{Object.entries(scenarioLabels).map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></div>
   <div className="workspace-muted">المعرّف: {principal.memberId} · الصلاحيات: {principal.capabilities.length?principal.capabilities.join("، "):"لا توجد صلاحيات فريق"}</div>
  </section>
  <section className="workspace-card"><h2>طلب الانضمام لفريق M4F</h2><p>أضف روابط أعمال أو أمثلة مساهمة. لا توجد حدود نقاط أو شروط رقمية مخترعة في هذه النسخة.</p>
   {application.status==="draft"?<><div className="workspace-form-field"><label htmlFor="application-evidence">الأدلة والخبرات (رابط أو وصف في كل سطر)</label><textarea id="application-evidence" value={evidence} onChange={e=>setEvidence(e.target.value)} placeholder={"رابط تحليل أو دليل كتبته\nمساهمة مجتمعية ذات صلة"} /></div><button className="workspace-button" onClick={apply} disabled={!evidence.trim()}>إرسال الطلب</button></>:<><div className="workspace-notice">حالة الطلب: {({pending:"قيد المراجعة",approved:"تمت الموافقة",rejected:"مرفوض",more_information:"مطلوب معلومات إضافية",withdrawn:"مسحوب",draft:"مسودة"} as const)[application.status]}</div><p>الأدلة: {application.evidence.join(" · ")}</p>{application.decisionReason&&<p>سبب القرار: {application.decisionReason}</p>}</>}
   {application.status==="pending"&&can(principal,"application:review")&&<div className="workspace-review-panel"><div className="workspace-form-field"><label htmlFor="review-reason">سبب القرار (مطلوب للتدقيق)</label><textarea id="review-reason" value={reason} onChange={e=>setReason(e.target.value)} /></div><div className="workspace-review-actions"><button className="workspace-button" onClick={()=>review("approve")} disabled={!reason.trim()}>موافقة</button><button className="workspace-button secondary" onClick={()=>review("request_information")} disabled={!reason.trim()}>طلب معلومات</button><button className="workspace-button danger" onClick={()=>review("reject")} disabled={!reason.trim()}>رفض</button></div></div>}
   {message&&<p role="status" className="workspace-notice">{message}</p>}
   {application.status==="pending"&&!can(principal,"application:review")&&<p className="workspace-muted">هذا الطلب خاص بالمراجع المخوّل. لا يمكن لهذه الشخصية الاطلاع على قرار المراجعة أو اتخاذه.</p>}
  </section>
  <h2 style={{fontSize:16}}>مسارات المساهمة</h2>
  {items===null?<div className="workspace-empty">جاري تحميل المسارات...</div>:items.length===0?<div className="workspace-empty">لا توجد مسارات متاحة حالياً.</div>:items.map(item=><article className="workspace-card" key={item.id}><h2>{item.title}</h2><p>{item.description}</p></article>)}
 </>;
}
