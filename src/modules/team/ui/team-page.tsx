"use client";
import { useEffect, useState } from "react";
import { useM4FData } from "@/platform/data/provider-context";
import { useDemoWorkflows, type DemoScenario } from "@/platform/demo/demo-workflows";
import { can } from "../domain/capabilities";
import { issueReputationPenalty, type ReputationDecision } from "../domain/reputation";
import { canViewTeamApplication } from "../domain/application";
import { changeCapability, changeMembership, type TeamMembership, type MembershipAudit } from "../domain/membership";
import type { TeamCapability } from "../domain/capabilities";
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
  coach: "مسؤول التدريب",
  "store-manager": "مسؤول المتجر",
  administrator: "مدير المنصة (تجريبي)"
};
export function TeamPage() {
 const { team } = useM4FData();
 const { scenario, principal, selectScenario, application, submit, resubmit, withdraw, decide, reports, moderationDecisions, moderate } = useDemoWorkflows();
 const canViewApplication = canViewTeamApplication(application, principal);
 const isApplicant = principal.authenticated && principal.memberId === application.applicantId;
 const [items,setItems]=useState<TeamPath[]|null>(null);
 const [evidence,setEvidence]=useState("");
 const [reason,setReason]=useState("");
 const [message,setMessage]=useState("");
 const [moderationReason,setModerationReason]=useState("");
 const [reputationReason,setReputationReason]=useState("");
 const [reputationEvidence,setReputationEvidence]=useState("");
 const [reputationDecision,setReputationDecision]=useState<ReputationDecision|null>(null);
 const [membership,setMembership]=useState<TeamMembership>({memberId:"demo-expert",status:"active",capabilities:["guide:author"],contributionHistoryRetained:true});
 const [membershipReason,setMembershipReason]=useState("");
 const [membershipAudit,setMembershipAudit]=useState<MembershipAudit|null>(null);
 const [selectedCapability,setSelectedCapability]=useState<TeamCapability>("guide:author");
 useEffect(()=>{let live=true;team.contributionPaths().then(x=>{if(live)setItems(x)}).catch(()=>{if(live)setItems([])});return()=>{live=false}},[team]);
 useEffect(()=>{setEvidence(application.evidence.join("\n"));},[application.evidence]);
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
  {canViewApplication&&<section className="workspace-card"><h2>طلب الانضمام لفريق M4F</h2><p>أضف روابط أعمال أو أمثلة مساهمة. لا توجد حدود نقاط أو شروط رقمية مخترعة في هذه النسخة.</p>
   {{isApplicant&&(application.status==="draft"||application.status==="more_information")?<><div className="workspace-form-field"><label htmlFor="application-evidence">الأدلة والخبرات (رابط أو وصف في كل سطر)</label><textarea id="application-evidence" value={evidence} onChange={e=>setEvidence(e.target.value)} placeholder={"رابط تحليل أو دليل كتبته\nمساهمة مجتمعية ذات صلة"} /></div><button className="workspace-button" onClick={application.status==="draft"?apply:()=>{try{resubmit(evidence.split("\n").map(x=>x.trim()).filter(Boolean));setMessage("تم تحديث الطلب وإعادته للمراجعة.");}catch(error){setMessage(error instanceof Error?error.message:"تعذر إعادة إرسال الطلب.");}}} disabled={!evidence.trim()}>{application.status==="draft"?"إرسال الطلب":"إعادة إرسال الطلب"}</button></>:<><div className="workspace-notice">حالة الطلب: {({pending:"قيد المراجعة",approved:"تمت الموافقة",rejected:"مرفوض",more_information:"مطلوب معلومات إضافية",withdrawn:"مسحوب",draft:"مسودة"} as const)[application.status]}</div><p>الأدلة: {application.evidence.join(" · ")}</p>{application.decisionReason&&<p>سبب القرار: {application.decisionReason}</p>}</>}{isApplicant&&(application.status==="pending"||application.status==="more_information")&&<button className="workspace-button secondary" onClick={()=>{try{withdraw();setMessage("تم سحب الطلب.");}catch(error){setMessage(error instanceof Error?error.message:"تعذر سحب الطلب.");}}}>سحب الطلب</button>}
   {application.status==="pending"&&can(principal,"application:review")&&<div className="workspace-review-panel"><div className="workspace-form-field"><label htmlFor="review-reason">سبب القرار (مطلوب للتدقيق)</label><textarea id="review-reason" value={reason} onChange={e=>setReason(e.target.value)} /></div><div className="workspace-review-actions"><button className="workspace-button" onClick={()=>review("approve")} disabled={!reason.trim()}>موافقة</button><button className="workspace-button secondary" onClick={()=>review("request_information")} disabled={!reason.trim()}>طلب معلومات</button><button className="workspace-button danger" onClick={()=>review("reject")} disabled={!reason.trim()}>رفض</button></div></div>}
   {message&&<p role="status" className="workspace-notice">{message}</p>}
   {application.status==="pending"&&!can(principal,"application:review")&&<p className="workspace-muted">طلبك قيد المراجعة. لا تظهر لك ملاحظات المراجعين الداخلية.</p>}
  </section>}
  {can(principal,"team:manage")&&<section className="workspace-card"><h2>إدارة عضوية الفريق والصلاحيات</h2><p>تُسجّل كل تغييرات العضوية والصلاحيات بسبب واضح. إنهاء العضوية لا يحذف تاريخ المساهمات.</p><div className="workspace-notice">العضو التجريبي: {membership.memberId} · الحالة: {membership.status} · الصلاحيات: {membership.capabilities.join("، ")||"لا توجد"}</div><div className="workspace-form-field"><label htmlFor="membership-reason">سبب التغيير</label><textarea id="membership-reason" value={membershipReason} onChange={e=>setMembershipReason(e.target.value)}/></div><div className="workspace-review-actions"><button className="workspace-button secondary" disabled={!membershipReason.trim()} onClick={()=>{try{const result=changeMembership(membership,principal,"suspend",membershipReason);setMembership(result.membership);setMembershipAudit(result.audit);}catch(e){setMessage(e instanceof Error?e.message:"تعذر تنفيذ الإجراء.");}}}>تعليق العضوية</button><button className="workspace-button" disabled={!membershipReason.trim()} onClick={()=>{try{const result=changeMembership(membership,principal,"reinstate",membershipReason);setMembership(result.membership);setMembershipAudit(result.audit);}catch(e){setMessage(e instanceof Error?e.message:"تعذر تنفيذ الإجراء.");}}}>إعادة التفعيل</button><button className="workspace-button danger" disabled={!membershipReason.trim()} onClick={()=>{try{const result=changeMembership(membership,principal,"revoke",membershipReason);setMembership(result.membership);setMembershipAudit(result.audit);}catch(e){setMessage(e instanceof Error?e.message:"تعذر تنفيذ الإجراء.");}}}>إنهاء العضوية</button></div><div className="workspace-form-field"><label htmlFor="membership-capability">الصلاحية</label><select id="membership-capability" value={selectedCapability} onChange={e=>setSelectedCapability(e.target.value as TeamCapability)}>{["guide:author","guide:review","guide:publish","application:review","reputation:review","content:moderate","coaching:manage","store:manage"].map(value=><option key={value} value={value}>{value}</option>)}</select></div><div className="workspace-review-actions"><button className="workspace-button" disabled={!membershipReason.trim()||membership.status!=="active"} onClick={()=>{try{const result=changeCapability(membership,principal,selectedCapability,"grant_capability",membershipReason);setMembership(result.membership);setMembershipAudit(result.audit);}catch(e){setMessage(e instanceof Error?e.message:"تعذر منح الصلاحية.");}}}>منح الصلاحية</button><button className="workspace-button secondary" disabled={!membershipReason.trim()} onClick={()=>{try{const result=changeCapability(membership,principal,selectedCapability,"revoke_capability",membershipReason);setMembership(result.membership);setMembershipAudit(result.audit);}catch(e){setMessage(e instanceof Error?e.message:"تعذر سحب الصلاحية.");}}}>سحب الصلاحية</button></div>{membershipAudit&&<p className="workspace-muted">سجل التدقيق: {membershipAudit.action} · {membershipAudit.actorId} · {membershipAudit.reason}</p>}</section>}
  {can(principal,"content:moderate")&&<section className="workspace-card"><h2>مراجعة بلاغات المحتوى</h2><p>لا توجد عقوبة تلقائية. يراجع المشرف كل بلاغ بشرياً ويسجل سبب القرار.</p>{reports.length===0?<div className="workspace-empty">لا توجد بلاغات حالياً.</div>:reports.map(report=>{const decision=moderationDecisions.find(item=>item.reportId===report.id);return <article className="workspace-list-item" key={report.id}><div><b>{report.reason}</b><small>المحتوى: {report.targetId} · المبلّغ: {report.reporterId} · الحالة: {report.status}</small>{decision&&<small>قرار {decision.action} بواسطة {decision.reviewerId}: {decision.reason}</small>}</div>{report.status==="open"&&<div className="workspace-review-panel"><div className="workspace-form-field"><label htmlFor={`moderation-reason-${report.id}`}>سبب القرار (مطلوب)</label><textarea id={`moderation-reason-${report.id}`} value={moderationReason} onChange={e=>setModerationReason(e.target.value)}/></div><div className="workspace-review-actions"><button className="workspace-button" disabled={!moderationReason.trim()} onClick={()=>{try{moderate(report.id,"dismiss",moderationReason);setModerationReason("");setMessage("تم حفظ قرار إغلاق البلاغ.");}catch(error){setMessage(error instanceof Error?error.message:"تعذر تنفيذ القرار.");}}}>رفض البلاغ</button><button className="workspace-button danger" disabled={!moderationReason.trim()} onClick={()=>{try{moderate(report.id,"remove",moderationReason);setModerationReason("");setMessage("تم حفظ قرار الإزالة.");}catch(error){setMessage(error instanceof Error?error.message:"تعذر تنفيذ القرار.");}}}>إزالة المحتوى</button><button className="workspace-button secondary" disabled={!moderationReason.trim()} onClick={()=>{try{moderate(report.id,"warn",moderationReason);setModerationReason("");setMessage("تم حفظ قرار التنبيه.");}catch(error){setMessage(error instanceof Error?error.message:"تعذر تنفيذ القرار.");}}}>تنبيه</button></div></div>}</article>})}</section>}
  {can(principal,"reputation:review")&&<section className="workspace-card"><h2>قرار سمعة بمراجعة بشرية</h2><p>لا توجد عقوبة تلقائية بسبب عدم الإعجاب أو الاختلاف. أي قرار يتطلب دليلاً وسبباً ومراجعاً مخولاً.</p><div className="workspace-form-field"><label htmlFor="reputation-evidence">الدليل</label><textarea id="reputation-evidence" value={reputationEvidence} onChange={e=>setReputationEvidence(e.target.value)}/></div><div className="workspace-form-field"><label htmlFor="reputation-reason">السبب</label><textarea id="reputation-reason" value={reputationReason} onChange={e=>setReputationReason(e.target.value)}/></div><button className="workspace-button danger" disabled={!reputationEvidence.trim()||!reputationReason.trim()} onClick={()=>{try{setReputationDecision(issueReputationPenalty({memberId:"demo-member",reviewer:principal,evidence:[reputationEvidence],reason:reputationReason,id:crypto.randomUUID(),createdAt:new Date().toISOString()}));setMessage("تم تسجيل قرار السمعة التجريبي.");}catch(error){setMessage(error instanceof Error?error.message:"تعذر تسجيل القرار.");}}}>تسجيل قرار يدوي</button>{reputationDecision&&<p className="workspace-muted">تم التسجيل بواسطة {reputationDecision.reviewerId}: {reputationDecision.reason}</p>}</section>}
  {message&&<p role="status" className="workspace-notice">{message}</p>}
  <h2 style={{fontSize:16}}>مسارات المساهمة</h2>
  {items===null?<div className="workspace-empty">جاري تحميل المسارات...</div>:items.length===0?<div className="workspace-empty">لا توجد مسارات متاحة حالياً.</div>:items.map(item=><article className="workspace-card" key={item.id}><h2>{item.title}</h2><p>{item.description}</p></article>)}
 </>;
}
