"use client";
import { useEffect, useState } from "react";
import { useM4FData } from "@/platform/data/provider-context";
import { useDemoWorkflows, type DemoScenario } from "@/platform/demo/demo-workflows";
import { can } from "@/modules/team/domain/capabilities";
import type { OfficialGuide } from "@/platform/data/contracts";
const scenarioNames: Record<DemoScenario,string> = {
  visitor:"زائر",unverified:"حساب غير مؤكد",member:"عضو عادي","team-member":"عضو فريق",
  "guide-author":"كاتب أدلة","application-reviewer":"مراجع طلبات","guide-reviewer":"مراجع أدلة",
  "guide-publisher":"مسؤول نشر","reputation-reviewer":"مراجع سمعة",moderator:"مشرف محتوى",administrator:"مدير المنصة"
};
export function GuidesPage(){
 const {guides}=useM4FData();
 const {scenario,principal,selectScenario,guide,submitGuideDraft,reviewGuideDraft,publishApprovedGuide}=useDemoWorkflows();
 const [items,setItems]=useState<OfficialGuide[]|null>(null);
 const [loadError,setLoadError]=useState(false);
 const [title,setTitle]=useState("دليل تحسين الـ Jungle Rotation");
 const [body,setBody]=useState("اشرح المسار، التوقيت، والأهداف مع أمثلة عملية.");
 const [reason,setReason]=useState("");
 const [message,setMessage]=useState("");
 useEffect(()=>{let live=true;guides.publishedGuides().then(x=>{if(live)setItems(x)}).catch(()=>{if(live){setLoadError(true);setItems([])}});return()=>{live=false}},[guides]);
 function run(action:()=>void){try{action();setMessage("تم تنفيذ الإجراء في بيئة العرض التجريبية.");}catch(error){setMessage(error instanceof Error?error.message:"تعذر تنفيذ الإجراء.");}}
 return <>
  <header className="workspace-page-header"><div><span className="workspace-eyebrow">OFFICIAL KNOWLEDGE</span><h1>أدلة M4F الرسمية</h1><p>محتوى معرفي يراجعه فريق M4F قبل النشر.</p></div></header>
  <section className="workspace-feature"><span className="workspace-eyebrow">M4F FIELD GUIDE</span><h2>المعرفة الموثوقة تبدأ من هنا.</h2><p>الأدلة الرسمية موارد مستقلة عن منشورات المجتمع، لها مؤلف ومراجع وإصدارات واضحة.</p></section>
  <section className="workspace-card"><h2>محاكاة دورة إعداد الدليل</h2><p>جرّب صلاحيات منفصلة: الكاتب يرسل المسودة، المراجع يراجعها، والناشر ينشر النسخة المعتمدة. عضوية الفريق وحدها لا تمنح هذه الصلاحيات.</p>
   <div className="workspace-form-field"><label htmlFor="guide-scenario">الشخصية التجريبية</label><select id="guide-scenario" value={scenario} onChange={e=>selectScenario(e.target.value as DemoScenario)}>{Object.entries(scenarioNames).map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></div>
   <div className="workspace-notice">حالة المسودة: {({draft:"مسودة",in_review:"قيد المراجعة",changes_requested:"تحتاج تعديلات",approved:"معتمدة",published:"منشورة",retired:"متقاعدة"} as const)[guide.status]} · الإصدار {guide.revision}</div>
   {can(principal,"guide:author")&&(guide.status==="draft"||guide.status==="changes_requested")&&<><div className="workspace-form-field"><label htmlFor="guide-title">عنوان الدليل</label><input id="guide-title" value={title} onChange={e=>setTitle(e.target.value)}/></div><div className="workspace-form-field"><label htmlFor="guide-body">محتوى الدليل</label><textarea id="guide-body" value={body} onChange={e=>setBody(e.target.value)}/></div><button className="workspace-button" onClick={()=>run(()=>submitGuideDraft(title,body))}>إرسال للمراجعة</button></>}
   {can(principal,"guide:review")&&guide.status==="in_review"&&<><div className="workspace-form-field"><label htmlFor="guide-review-reason">ملاحظات المراجعة (مطلوبة)</label><textarea id="guide-review-reason" value={reason} onChange={e=>setReason(e.target.value)}/></div><div className="workspace-review-actions"><button className="workspace-button" disabled={!reason.trim()} onClick={()=>run(()=>reviewGuideDraft("approve",reason))}>اعتماد</button><button className="workspace-button secondary" disabled={!reason.trim()} onClick={()=>run(()=>reviewGuideDraft("request_changes",reason))}>طلب تعديلات</button></div></>}
   {can(principal,"guide:publish")&&guide.status==="approved"&&<button className="workspace-button" onClick={()=>run(publishApprovedGuide)}>نشر النسخة المعتمدة</button>}
   {guide.reviewReason&&<p className="workspace-muted">آخر ملاحظة: {guide.reviewReason} · المراجع: {guide.reviewedBy}</p>}
   {message&&<p role="status" className="workspace-notice">{message}</p>}
  </section>
  {guide.status==="published"&&<article className="workspace-card"><span className="workspace-tag">نُشر في هذه الجلسة التجريبية</span><h2>{guide.title}</h2><p>{guide.body}</p><small className="workspace-muted">الإصدار {guide.revision} · المراجعة: {guide.reviewedBy}</small></article>}
  <div className="workspace-page-header"><h2>مكتبة الأدلة المنشورة</h2><span className="workspace-muted">{items?.length??"—"} دليل</span></div>
  {items===null?<div className="workspace-empty">جاري تحميل الأدلة...</div>:loadError?<div className="workspace-empty">تعذر تحميل الأدلة. حاول مرة أخرى.</div>:items.length===0?<div className="workspace-empty">لا توجد أدلة منشورة بعد. يمكن لفريق المحتوى إنشاء أول دليل.</div>:items.map(item=><article className="workspace-card" key={item.id}><div className="workspace-list-item"><div><b>{item.title}</b><small>{item.summary}</small></div><span className="workspace-tag">{item.category}</span></div><span className="workspace-muted">{item.readingMinutes} دقائق قراءة · منشور رسمي</span></article>)}
 </>;
}
