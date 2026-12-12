"use client";
import { useEffect, useRef, useState } from "react";
import { useM4FData } from "@/platform/data/provider-context";
import { useGuideWorkflows, type DemoScenario } from "@/platform/demo/demo-workflows";
import { can } from "@/modules/team/domain/capabilities";
import { useGuideAuthoringActions } from "./use-guide-authoring-actions";
import type { OfficialGuide } from "@/platform/data/contracts";
import { useGuideRequestWorkflow } from "./use-guide-request-workflow";
import {WorkspaceSkeleton} from "@/platform/ui/workspace-skeleton";
import {WorkspaceError} from "@/platform/ui/workspace-error";
import { useGuideWorkspaceState } from "./use-guide-workspace-state";
const scenarioNames: Record<DemoScenario,string> = {
  visitor:"زائر",unverified:"حساب غير مؤكد",member:"عضو عادي","team-member":"عضو فريق",
  "guide-author":"كاتب أدلة","application-reviewer":"مراجع طلبات","applicant-02":"متقدم لفريق M4F — 02","applicant-03":"متقدم لفريق M4F — 03","guide-reviewer":"مراجع أدلة",
  "guide-publisher":"مسؤول نشر","reputation-reviewer":"مراجع سمعة",moderator:"مشرف محتوى",coach:"مسؤول التدريب","store-manager":"مسؤول المتجر",administrator:"مدير المنصة"
};
export function GuidesPage(){
 const {guides} = useM4FData();
 const {scenario,principal,selectScenario,notifications,guideRequests:requestRepository,guideWorkspace}=useGuideWorkflows();
 const [items,setItems]=useState<OfficialGuide[]|null>(null);
 const [loadError,setLoadError]=useState(false);
 const [retry,setRetry]=useState(0);
 const [title,setTitle]=useState("دليل تحسين الـ Jungle Rotation");
 const [body,setBody]=useState("اشرح المسار، التوقيت، والأهداف مع أمثلة عملية.");
 const [reason,setReason]=useState("");
 const [message,setMessage]=useState("");
 const { drafts: authoringGuides, setDrafts: setAuthoringGuides, ready: authoringReady, externalDrafts: authoringConflict, setExternalDrafts: setAuthoringConflict, savedGuideIds, toggleSavedGuide } = useGuideWorkspaceState(guideWorkspace,principal.memberId,principal.authenticated,principal.verified,setMessage);
 const {
  requests,
  requestsReady,
  requestTitle,
  setRequestTitle,
  requestDescription,
  setRequestDescription,
  requestCategory,
  setRequestCategory,
  requestResponse,
  setRequestResponse,
  submitRequest,
  updateRequest,
 } = useGuideRequestWorkflow({
  repository: requestRepository,
  principal,
  notifications,
  onMessage: setMessage,
 });
 const [selectedGuide,setSelectedGuide]=useState<OfficialGuide|null>(null);
 const guideDialog=useRef<HTMLElement>(null);
 const guideReturnFocus=useRef<HTMLElement|null>(null);
 const guideWasOpen=useRef(false);
 const [selectedDraftId,setSelectedDraftId]=useState<string|null>(null);
 useEffect(()=>{if(!selectedGuide){if(guideWasOpen.current)guideReturnFocus.current?.focus();guideWasOpen.current=false;return;}guideWasOpen.current=true;guideDialog.current?.querySelector<HTMLElement>("button:not([disabled]),a[href]")?.focus();const keyboard=(event:KeyboardEvent)=>{if(event.key==="Escape"){event.preventDefault();setSelectedGuide(null);return;}if(event.key!=="Tab"||!guideDialog.current)return;const controls=Array.from(guideDialog.current.querySelectorAll<HTMLElement>("button:not([disabled]),a[href],[tabindex='0']")).filter(item=>item.offsetParent!==null);if(!controls.length)return;const first=controls[0],last=controls[controls.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}};document.addEventListener("keydown",keyboard);return()=>document.removeEventListener("keydown",keyboard);},[selectedGuide]);
 useEffect(()=>{let live=true;setLoadError(false);setItems(null);guides.publishedGuides().then(x=>{if(live)setItems(x)}).catch(()=>{if(live){setLoadError(true);setItems([])}});return()=>{live=false}},[guides,retry]);
 const visibleDrafts=authoringGuides.filter(item=>can(principal,"guide:review")||can(principal,"guide:publish")||item.authorId===principal.memberId);
 const selectedDraft=visibleDrafts.find(item=>item.id===selectedDraftId)||visibleDrafts[0]||null;
 const isDraftDirty=Boolean(selectedDraft&&(title!==selectedDraft.title||body!==selectedDraft.body));
 const {
  createDraft,
  saveDraft,
  submitDraft,
  reviewDraft,
  publishDraft,
  retireDraft,
 } = useGuideAuthoringActions({
  principal,
  selectedDraft,
  title,
  body,
  reason,
  setReason,
  setDrafts: setAuthoringGuides,
  setSelectedDraftId,
  setTitle,
  setBody,
  hasConflict: Boolean(authoringConflict),
  isDraftDirty,
  onMessage: setMessage,
  notifications,
 });
 useEffect(()=>{if(!isDraftDirty)return;const warn=(event:BeforeUnloadEvent)=>{event.preventDefault();event.returnValue="";};window.addEventListener("beforeunload",warn);return()=>window.removeEventListener("beforeunload",warn);},[isDraftDirty]);
 useEffect(()=>{if(selectedDraft){setSelectedDraftId(selectedDraft.id);setTitle(selectedDraft.title);setBody(selectedDraft.body);}else{setTitle("");setBody("");}},[selectedDraft?.id]);



 function run(action:()=>void){try{action();setMessage("تم تنفيذ الإجراء في بيئة العرض التجريبية.");}catch(error){setMessage(error instanceof Error?error.message:"تعذر تنفيذ الإجراء.");}}
 return <>
  <section className="workspace-card">{authoringConflict&&<div className="workspace-notice" role="alert"><b>تم اكتشاف تغييرات في مساحة الأدلة من تبويب آخر.</b><p>اختر النسخة التي تريد الاحتفاظ بها قبل متابعة التحرير لتجنب الكتابة فوق تحديثات زميلك أو تبويبك الآخر.</p><div className="workspace-review-actions"><button className="workspace-button" onClick={()=>{setAuthoringGuides(authoringConflict);setAuthoringConflict(null);setMessage("تم تحميل النسخة الأحدث من مساحة الأدلة.");}}>تحميل التحديث الآخر</button><button className="workspace-button secondary" onClick={()=>{try{guideWorkspace.saveDrafts(authoringGuides);setAuthoringConflict(null);setMessage("تم الاحتفاظ بنسخة هذا التبويب.");}catch{setMessage("تعذر حفظ النسخة الحالية.");}}}>الاحتفاظ بنسخة هذا التبويب</button></div></div>}<div className="workspace-list-item"><div><h2>مساحة إعداد الأدلة الرسمية</h2><p>كل دليل له مسوداته وإصداراته وسجل مراجعته المستقل. صلاحيات الكاتب والمراجع والناشر منفصلة.</p></div>{can(principal,"guide:author")&&<button className="workspace-button" onClick={createDraft} disabled={Boolean(authoringConflict)}>＋ دليل جديد</button>}</div><div className="workspace-form-field"><label htmlFor="guide-scenario">الشخصية التجريبية</label><select id="guide-scenario" value={scenario} onChange={e=>selectScenario(e.target.value as DemoScenario)}>{Object.entries(scenarioNames).map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></div>{!authoringReady?<WorkspaceSkeleton label="جاري تحميل مساحة الأدلة..."/>:visibleDrafts.length===0?<div className="workspace-empty">{can(principal,"guide:author")?"أنشئ أول مسودة رسمية لتبدأ رحلة النشر.":"لا توجد أدلة في قائمة العمل المتاحة لهذه الشخصية."}</div>:<><div className="workspace-form-field"><label htmlFor="guide-draft-select">الدليل / المسودة</label><select id="guide-draft-select" value={selectedDraft?.id||""} disabled={Boolean(authoringConflict)} onChange={e=>{if(isDraftDirty&&!window.confirm("لديك تعديلات غير محفوظة. هل تريد تجاهلها والانتقال إلى مسودة أخرى؟"))return;setSelectedDraftId(e.target.value);const found=visibleDrafts.find(item=>item.id===e.target.value);if(found){setTitle(found.title);setBody(found.body);}}}>{visibleDrafts.map(item=><option key={item.id} value={item.id}>{item.title||"مسودة بلا عنوان"} · {({draft:"مسودة",in_review:"قيد المراجعة",changes_requested:"تحتاج تعديلات",approved:"معتمد",published:"منشور",retired:"متقاعد"} as const)[item.status]} · {item.authorId}</option>)}</select></div>{selectedDraft&&<><div className="workspace-notice">{isDraftDirty&&<b> · توجد تعديلات غير محفوظة</b>} الحالة: {({draft:"مسودة",in_review:"قيد المراجعة",changes_requested:"تحتاج تعديلات",approved:"معتمد",published:"منشور",retired:"متقاعد"} as const)[selectedDraft.status]} · الإصدار {selectedDraft.revision} · المؤلف {selectedDraft.authorId}</div>{can(principal,"guide:author")&&principal.memberId===selectedDraft.authorId&&(selectedDraft.status==="draft"||selectedDraft.status==="changes_requested")&&<><div className="workspace-form-field"><label htmlFor="guide-title">عنوان الدليل</label><input id="guide-title" value={title} disabled={Boolean(authoringConflict)} onChange={e=>setTitle(e.target.value)}/></div><div className="workspace-form-field"><label htmlFor="guide-body">محتوى الدليل</label><textarea id="guide-body" rows={12} value={body} disabled={Boolean(authoringConflict)} onChange={e=>setBody(e.target.value)}/></div><div className="workspace-review-actions"><button className="workspace-button secondary" onClick={saveDraft} disabled={Boolean(authoringConflict)}>حفظ المسودة</button><button className="workspace-button" onClick={submitDraft} disabled={Boolean(authoringConflict)||!title.trim()||!body.trim()}>إرسال الإصدار للمراجعة</button></div></>}{can(principal,"guide:review")&&selectedDraft.status==="in_review"&&principal.memberId!==selectedDraft.authorId&&<><article className="workspace-card"><h3>{selectedDraft.title}</h3><div className="guide-article-body">{selectedDraft.body.split(/\n{2,}/).map((part,index)=><p key={index}>{part}</p>)}</div></article><div className="workspace-form-field"><label htmlFor="guide-review-reason">ملاحظات المراجعة (مطلوبة)</label><textarea id="guide-review-reason" value={reason} onChange={e=>setReason(e.target.value)}/></div><div className="workspace-review-actions"><button className="workspace-button" disabled={Boolean(authoringConflict)||!reason.trim()} onClick={()=>reviewDraft("approve")}>اعتماد</button><button className="workspace-button secondary" disabled={Boolean(authoringConflict)||!reason.trim()} onClick={()=>reviewDraft("request_changes")}>طلب تعديلات</button></div></>}{can(principal,"guide:publish")&&selectedDraft.status==="approved"&&<button className="workspace-button" onClick={publishDraft} disabled={Boolean(authoringConflict)}>نشر النسخة المعتمدة</button>}{can(principal,"guide:publish")&&selectedDraft.status==="published"&&<button className="workspace-button danger" onClick={retireDraft} disabled={Boolean(authoringConflict)}>إحالة الدليل للتقاعد</button>}{selectedDraft.reviewReason&&<p className="workspace-muted">آخر ملاحظة: {selectedDraft.reviewReason} · المراجع: {selectedDraft.reviewedBy}</p>}{!!selectedDraft.revisions?.length&&(selectedDraft.status==="published"||can(principal,"guide:review")||can(principal,"guide:publish")||selectedDraft.authorId===principal.memberId)&&<div className="workspace-subsection"><h3>سجل الإصدارات</h3>{selectedDraft.revisions.map(revision=><article className="workspace-list-item" key={revision.revision}><div><b>الإصدار {revision.revision} · {revision.title}</b><small>{revision.submittedAt||"وقت الإرسال غير مسجل"} · بواسطة {revision.submittedBy}</small><p>{revision.body}</p></div></article>)}</div>}</>}</>}</section>
  <header className="workspace-page-header"><div><span className="workspace-eyebrow">OFFICIAL KNOWLEDGE</span><h1>أدلة M4F الرسمية</h1><p>محتوى معرفي يراجعه فريق M4F قبل النشر.</p></div></header>
  <section className="workspace-feature"><span className="workspace-eyebrow">M4F FIELD GUIDE</span><h2>المعرفة الموثوقة تبدأ من هنا.</h2><p>الأدلة الرسمية موارد مستقلة عن منشورات المجتمع، لها مؤلف ومراجع وإصدارات واضحة.</p></section>
  <section className="workspace-card"><h2>اطلب دليلاً من فريق M4F</h2><p>اقترح موضوعاً تحتاجه. سيراجع الفريق الطلب، وقد يقبله أو يطلب توضيحاً عبر تحديث حالته.</p>{!principal.authenticated?<p className="workspace-muted">سجّل الدخول لإرسال طلب دليل.</p>:principal.verified===false?<p className="workspace-muted">يجب تأكيد الحساب أولاً.</p>:<><div className="workspace-form-field"><label htmlFor="guide-request-title">عنوان الطلب</label><input id="guide-request-title" value={requestTitle} onChange={e=>setRequestTitle(e.target.value)} placeholder="مثلاً: دليل قراءة الـ Draft"/></div><div className="workspace-form-field"><label htmlFor="guide-request-category">التصنيف</label><select id="guide-request-category" value={requestCategory} onChange={e=>setRequestCategory(e.target.value)}>{["Gameplay","Jungle","Draft","Macro","Ranked","Team Play","Other"].map(x=><option key={x}>{x}</option>)}</select></div><div className="workspace-form-field"><label htmlFor="guide-request-description">ما الذي تريد أن يغطيه الدليل؟</label><textarea id="guide-request-description" value={requestDescription} onChange={e=>setRequestDescription(e.target.value)}/></div><button className="workspace-button" onClick={submitRequest} disabled={!requestTitle.trim()||!requestDescription.trim()}>إرسال الطلب</button></>}</section>
  <section className="workspace-card"><h2>{can(principal,"guide:review")?"طلبات الأدلة — قائمة المراجعة":"طلباتي للأدلة"}</h2>{!requestsReady?<WorkspaceSkeleton label="جاري تحميل الطلبات..."/>:!principal.authenticated?<div className="workspace-empty">سجّل الدخول لعرض طلباتك.</div>:requests.filter(item=>can(principal,"guide:review")||item.requesterId===principal.memberId).length===0?<div className="workspace-empty">لا توجد طلبات حالياً.</div>:requests.filter(item=>can(principal,"guide:review")||item.requesterId===principal.memberId).map(request=><article className="workspace-list-item" key={request.id}><div><b>{request.title}</b><small>{request.category} · {request.requesterId} · {({requested:"قيد المراجعة",accepted:"قيد الإعداد",declined:"مرفوض",completed:"مكتمل",cancelled:"ملغي"} as const)[request.status]}</small><p>{request.description}</p>{request.response&&<small>آخر تحديث: {request.response}</small>}</div>{can(principal,"guide:review")&&request.status==="requested"&&<div className="workspace-review-panel"><label htmlFor={"guide-request-response-"+request.id}>رد المراجع (مطلوب)</label><textarea id={"guide-request-response-"+request.id} value={requestResponse} onChange={e=>setRequestResponse(e.target.value)}/><div className="workspace-review-actions"><button className="workspace-button" disabled={!requestResponse.trim()} onClick={()=>updateRequest(request,"accept")}>قبول</button><button className="workspace-button secondary" disabled={!requestResponse.trim()} onClick={()=>updateRequest(request,"decline")}>رفض</button></div></div>}{can(principal,"guide:review")&&request.status==="accepted"&&<div className="workspace-review-panel"><label htmlFor={"guide-request-complete-"+request.id}>ملاحظة الإكمال</label><textarea id={"guide-request-complete-"+request.id} value={requestResponse} onChange={e=>setRequestResponse(e.target.value)}/><button className="workspace-button" disabled={!requestResponse.trim()} onClick={()=>updateRequest(request,"complete")}>تحديد كمكتمل</button></div>}{request.requesterId===principal.memberId&&request.status==="requested"&&<button className="workspace-button secondary" onClick={()=>updateRequest(request,"cancel")}>إلغاء الطلب</button>}</article>)}</section>
  <div className="workspace-page-header"><h2>مكتبة الأدلة المنشورة</h2><span className="workspace-muted">{items?.length??"—"} دليل</span></div>
  {items===null?<WorkspaceSkeleton label="جاري تحميل الأدلة..."/>:loadError?<WorkspaceError message="تعذر تحميل الأدلة." onRetry={()=>setRetry(value=>value+1)}/>:items.length===0?<div className="workspace-empty">لا توجد أدلة منشورة بعد. يمكن لفريق المحتوى إنشاء أول دليل.</div>:items.map(item=><article className="workspace-card guide-library-card" key={item.id}><div className="workspace-list-item"><div><b>{item.title}</b><small>{item.summary}</small></div><span className="workspace-tag">{item.category}</span></div><div className="guide-meta-row"><span>◷ {item.readingMinutes} دقائق قراءة</span><span>✦ دليل رسمي منشور</span></div><div className="workspace-review-actions"><button className="workspace-button" onClick={event=>{guideReturnFocus.current=event.currentTarget;setSelectedGuide(item);}}>عرض التفاصيل</button><button className="workspace-button secondary" disabled={!principal.authenticated||principal.verified===false} onClick={()=>toggleSavedGuide(item.id)}>{savedGuideIds.includes(item.id)?"إزالة من المحفوظات":"حفظ الدليل"}</button></div></article>)}
  {selectedGuide&&<div className="guide-detail-backdrop" role="presentation" onClick={()=>setSelectedGuide(null)}><section ref={guideDialog} tabIndex={-1} className="guide-detail-panel" role="dialog" aria-modal="true" aria-labelledby="guide-detail-title" onClick={event=>event.stopPropagation()}><button className="guide-detail-close" onClick={()=>setSelectedGuide(null)} aria-label="إغلاق التفاصيل">×</button><span className="workspace-eyebrow">OFFICIAL M4F GUIDE</span><span className="workspace-tag">{selectedGuide.category}</span><h2 id="guide-detail-title">{selectedGuide.title}</h2><p>{selectedGuide.summary}</p><div className="guide-meta-row"><span>◷ {selectedGuide.readingMinutes} دقائق قراءة</span><span>✦ محتوى راجعه فريق M4F</span></div><div className="guide-article-body">{selectedGuide.body?selectedGuide.body.split(/\n{2,}/).map((section,index)=>section.startsWith("## ")?<h3 key={index}>{section.slice(3)}</h3>:<p key={index}>{section.split("\n").map((line,lineIndex)=><span key={lineIndex}>{line}{lineIndex<section.split("\n").length-1&&<br/>}</span>)}</p>):<p>المحتوى الكامل لهذا الدليل غير متاح حالياً.</p>}</div><div className="guide-meta-row"><span>المؤلف: {selectedGuide.author||"فريق M4F"}</span><span>مراجعة: {selectedGuide.reviewedBy||"فريق مراجعة الأدلة"}</span><span>الإصدار {selectedGuide.revision||1}</span></div><div className="workspace-review-actions"><button className="workspace-button secondary" disabled={!principal.authenticated||principal.verified===false} onClick={()=>toggleSavedGuide(selectedGuide.id)}>{savedGuideIds.includes(selectedGuide.id)?"إزالة من المحفوظات":"حفظ الدليل"}</button><button className="workspace-button" onClick={()=>setSelectedGuide(null)}>العودة للمكتبة</button></div></section></div>}
 </>;
}
