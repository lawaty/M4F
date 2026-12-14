"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useM4FData } from "@/platform/data/provider-context";
import { useGuideWorkflows } from "@/platform/application/workflow-contexts";
import { can } from "@/modules/team/domain/capabilities";
import { useGuideAuthoringActions } from "./use-guide-authoring-actions";
import type { OfficialGuide } from "@/platform/data/contracts";
import { useGuideRequestWorkflow } from "./use-guide-request-workflow";
import {WorkspaceSkeleton} from "@/platform/ui/workspace-skeleton";
import {WorkspaceError} from "@/platform/ui/workspace-error";
import { useGuideWorkspaceState } from "./use-guide-workspace-state";
import { projectPublishedGuides } from "../application/published-guide-projection";
import { GuideLibrary } from "./guide-library";
import { GuideReaderDialog } from "./guide-reader-dialog";
export function GuidesPage(){
 const {guides} = useM4FData();
 const {principal,notifications,guideRequests:requestRepository,guideWorkspace}=useGuideWorkflows();
 const [items,setItems]=useState<OfficialGuide[]|null>(null);
 const [loadError,setLoadError]=useState(false);
 const [retry,setRetry]=useState(0);
 const [title,setTitle]=useState("دليل تحسين الـ Jungle Rotation");
 const [body,setBody]=useState("اشرح المسار، التوقيت، والأهداف مع أمثلة عملية.");
 const [category,setCategory]=useState("General");
 const [topics,setTopics]=useState("");
 const [hero,setHero]=useState("");
 const [role,setRole]=useState("");
 const [patchVersion,setPatchVersion]=useState("");
 const [reason,setReason]=useState("");
 const [message,setMessage]=useState("");
 const { drafts: authoringGuides, setDrafts: setAuthoringGuides, ready: authoringReady, loadError: authoringLoadError, retryLoad: retryAuthoringLoad, externalDrafts: authoringConflict, setExternalDrafts: setAuthoringConflict, savedGuideIds, savedLoadError, retrySaved: retrySavedGuides, toggleSavedGuide } = useGuideWorkspaceState(guideWorkspace,principal.memberId,principal.authenticated,principal.verified,setMessage);
 const {
  requests,
  requestsReady,
  requestsLoadError,
  retryRequests,
  requestTitle,
  setRequestTitle,
  requestDescription,
  setRequestDescription,
  requestCategory,
  setRequestCategory,
  requestResponses,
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
 const closeSelectedGuide=useCallback(()=>setSelectedGuide(null),[]);
 const guideReturnFocus=useRef<HTMLElement|null>(null);
 const guideWasOpen=useRef(false);
 const [selectedDraftId,setSelectedDraftId]=useState<string|null>(null);
 useEffect(()=>{if(selectedGuide){guideWasOpen.current=true;return;}if(guideWasOpen.current){guideReturnFocus.current?.focus();guideWasOpen.current=false;}},[selectedGuide]);
 useEffect(()=>{let live=true;setLoadError(false);setItems(null);guides.publishedGuides().then(x=>{if(live)setItems(x)}).catch(()=>{if(live){setLoadError(true);setItems([])}});return()=>{live=false}},[guides,retry]);
 const visibleDrafts=authoringGuides.filter(item=>can(principal,"guide:review")||can(principal,"guide:publish")||item.authorId===principal.memberId);
 const selectedDraft=visibleDrafts.find(item=>item.id===selectedDraftId)||visibleDrafts[0]||null;
 const publishedGuides=useMemo(()=>items?projectPublishedGuides(items,authoringGuides):[],[items,authoringGuides]);
 useEffect(()=>{
  const guideId=new URLSearchParams(window.location.search).get("guide");
  if(!guideId||!publishedGuides.length)return;
  const target=publishedGuides.find(item=>item.id===guideId);
  if(target){guideReturnFocus.current=document.activeElement instanceof HTMLElement?document.activeElement:null;setSelectedGuide(target);}
 },[publishedGuides]);
 const isDraftDirty=Boolean(selectedDraft&&(title!==selectedDraft.title||body!==selectedDraft.body||category!==(selectedDraft.category||"General")||topics!==(selectedDraft.topics||[]).join(", ")||hero!==(selectedDraft.hero||"")||role!==(selectedDraft.role||"")||patchVersion!==(selectedDraft.patchVersion||"")));
 const {
  createDraft,
  createRevisionDraft,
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
  category,
  topics,
  hero,
  role,
  patchVersion,
  reason,
  setReason,
  setDrafts: setAuthoringGuides,
  setSelectedDraftId,
  setTitle,
  setBody,
  setCategory,
  setTopics,
  setHero,
  setRole,
  setPatchVersion,
  hasConflict: Boolean(authoringConflict),
  isDraftDirty,
  onMessage: setMessage,
  notifications,
 });
 useEffect(()=>{if(!isDraftDirty)return;const warn=(event:BeforeUnloadEvent)=>{event.preventDefault();event.returnValue="";};window.addEventListener("beforeunload",warn);return()=>window.removeEventListener("beforeunload",warn);},[isDraftDirty]);
 useEffect(()=>{if(selectedDraft){setSelectedDraftId(selectedDraft.id);setTitle(selectedDraft.title);setBody(selectedDraft.body);setCategory(selectedDraft.category||"General");setTopics((selectedDraft.topics||[]).join(", "));setHero(selectedDraft.hero||"");setRole(selectedDraft.role||"");setPatchVersion(selectedDraft.patchVersion||"");}else{setTitle("");setBody("");setCategory("General");setTopics("");setHero("");setRole("");setPatchVersion("");}},[selectedDraft?.id]);



 return <>
  <section className="workspace-card">{authoringConflict&&<div className="workspace-notice" role="alert"><b>تم اكتشاف تغييرات في مساحة الأدلة من تبويب آخر.</b><p>اختر النسخة التي تريد الاحتفاظ بها قبل متابعة التحرير لتجنب الكتابة فوق تحديثات زميلك أو تبويبك الآخر.</p><div className="workspace-review-actions"><button className="workspace-button" onClick={()=>{setAuthoringGuides(authoringConflict);setAuthoringConflict(null);setMessage("تم تحميل النسخة الأحدث من مساحة الأدلة.");}}>تحميل التحديث الآخر</button><button className="workspace-button secondary" onClick={()=>{try{guideWorkspace.saveDrafts(authoringGuides);setAuthoringConflict(null);setMessage("تم الاحتفاظ بنسخة هذا التبويب.");}catch{setMessage("تعذر حفظ النسخة الحالية.");}}}>الاحتفاظ بنسخة هذا التبويب</button></div></div>}<div className="workspace-list-item"><div><h2>مساحة إعداد الأدلة الرسمية</h2><p>كل دليل له مسوداته وإصداراته وسجل مراجعته المستقل. صلاحيات الكاتب والمراجع والناشر منفصلة.</p></div>{can(principal,"guide:author")&&<button className="workspace-button" onClick={createDraft} disabled={Boolean(authoringConflict)||authoringLoadError}>＋ دليل جديد</button>}</div>{!authoringReady?<WorkspaceSkeleton label="جاري تحميل مساحة الأدلة..."/>:authoringLoadError?<WorkspaceError message="تعذر استعادة مسودات الأدلة المحفوظة. لم يتم استبدالها بمساحة فارغة." onRetry={retryAuthoringLoad}/>:visibleDrafts.length===0?<div className="workspace-empty">{can(principal,"guide:author")?"أنشئ أول مسودة رسمية لتبدأ رحلة النشر.":"لا توجد أدلة في قائمة العمل المتاحة لهذه الشخصية."}</div>:<><div className="workspace-form-field"><label htmlFor="guide-draft-select">الدليل / المسودة</label><select id="guide-draft-select" value={selectedDraft?.id||""} disabled={Boolean(authoringConflict)} onChange={e=>{if(isDraftDirty&&!window.confirm("لديك تعديلات غير محفوظة. هل تريد تجاهلها والانتقال إلى مسودة أخرى؟"))return;setSelectedDraftId(e.target.value);const found=visibleDrafts.find(item=>item.id===e.target.value);if(found){setTitle(found.title);setBody(found.body);setCategory(found.category||"General");setTopics((found.topics||[]).join(", "));setHero(found.hero||"");setRole(found.role||"");setPatchVersion(found.patchVersion||"");}}}>{visibleDrafts.map(item=><option key={item.id} value={item.id}>{item.title||"مسودة بلا عنوان"} · {({draft:"مسودة",in_review:"قيد المراجعة",changes_requested:"تحتاج تعديلات",approved:"معتمد",published:"منشور",retired:"متقاعد",rejected:"مرفوض"} as const)[item.status]} · {item.authorId}</option>)}</select></div>{selectedDraft&&<><div className="workspace-notice">{isDraftDirty&&<b> · توجد تعديلات غير محفوظة</b>} الحالة: {({draft:"مسودة",in_review:"قيد المراجعة",changes_requested:"تحتاج تعديلات",approved:"معتمد",published:"منشور",retired:"متقاعد",rejected:"مرفوض"} as const)[selectedDraft.status]} · الإصدار {selectedDraft.revision} · المؤلف {selectedDraft.authorId}</div>{can(principal,"guide:author")&&principal.memberId===selectedDraft.authorId&&(selectedDraft.status==="draft"||selectedDraft.status==="changes_requested")&&<><div className="workspace-form-field"><label htmlFor="guide-title">عنوان الدليل</label><input id="guide-title" value={title} disabled={Boolean(authoringConflict)||authoringLoadError} onChange={e=>setTitle(e.target.value)}/></div><div className="workspace-form-field"><label htmlFor="guide-body">محتوى الدليل</label><textarea id="guide-body" rows={12} value={body} disabled={Boolean(authoringConflict)||authoringLoadError} onChange={e=>setBody(e.target.value)}/></div><div className="workspace-form-field"><label htmlFor="guide-category">تصنيف الدليل</label><select id="guide-category" value={category} disabled={Boolean(authoringConflict)||authoringLoadError} onChange={e=>setCategory(e.target.value)}>{["General","Gameplay","Jungle","Draft","Macro","Ranked","Team Play"].map(value=><option key={value}>{value}</option>)}</select></div><div className="workspace-form-field"><label htmlFor="guide-topics">المواضيع المرتبطة (افصل بينها بفاصلة)</label><input id="guide-topics" value={topics} disabled={Boolean(authoringConflict)||authoringLoadError} onChange={e=>setTopics(e.target.value)} placeholder="Jungle, Rotation, Turtle"/></div><div className="workspace-form-field"><label htmlFor="guide-hero">البطل المرتبط (اختياري)</label><input id="guide-hero" value={hero} disabled={Boolean(authoringConflict)||authoringLoadError} onChange={e=>setHero(e.target.value)} placeholder="مثلاً Ling"/></div><div className="workspace-form-field"><label htmlFor="guide-role">المركز / Role (اختياري)</label><select id="guide-role" value={role} disabled={Boolean(authoringConflict)||authoringLoadError} onChange={e=>setRole(e.target.value)}><option value="">غير محدد</option>{["Jungle","Mid Lane","Gold Lane","EXP Lane","Roamer"].map(value=><option key={value}>{value}</option>)}</select></div><div className="workspace-form-field"><label htmlFor="guide-patch-version">إصدار اللعبة / Patch (اختياري)</label><input id="guide-patch-version" value={patchVersion} disabled={Boolean(authoringConflict)||authoringLoadError} onChange={e=>setPatchVersion(e.target.value)} placeholder="أدخل الإصدار إذا كان مؤكداً"/></div><div className="workspace-review-actions"><button className="workspace-button secondary" onClick={saveDraft} disabled={Boolean(authoringConflict)}>حفظ المسودة</button><button className="workspace-button" onClick={submitDraft} disabled={Boolean(authoringConflict)||!title.trim()||!body.trim()}>إرسال الإصدار للمراجعة</button></div></>}{can(principal,"guide:review")&&selectedDraft.status==="in_review"&&principal.memberId!==selectedDraft.authorId&&<><article className="workspace-card"><h3>{selectedDraft.title}</h3><div className="guide-meta-row"><span>{selectedDraft.category||"General"}</span>{(selectedDraft.topics||[]).map(topic=><span key={topic}>#{topic}</span>)}{selectedDraft.hero&&<span>{selectedDraft.hero}</span>}{selectedDraft.role&&<span>{selectedDraft.role}</span>}{selectedDraft.patchVersion&&<span>نسخة اللعبة: {selectedDraft.patchVersion}</span>}</div><div className="guide-article-body">{selectedDraft.body.split(/\n{2,}/).map((part,index)=><p key={index}>{part}</p>)}</div></article><div className="workspace-form-field"><label htmlFor="guide-review-reason">ملاحظات المراجعة (مطلوبة)</label><textarea id="guide-review-reason" value={reason} onChange={e=>setReason(e.target.value)}/></div><div className="workspace-review-actions"><button className="workspace-button" disabled={Boolean(authoringConflict)||!reason.trim()} onClick={()=>reviewDraft("approve")}>اعتماد</button><button className="workspace-button secondary" disabled={Boolean(authoringConflict)||!reason.trim()} onClick={()=>reviewDraft("request_changes")}>طلب تعديلات</button><button className="workspace-button danger" disabled={Boolean(authoringConflict)||!reason.trim()} onClick={()=>reviewDraft("reject")}>رفض الدليل</button></div></>}{can(principal,"guide:publish")&&selectedDraft.status==="approved"&&<button className="workspace-button" onClick={publishDraft} disabled={Boolean(authoringConflict)||authoringLoadError}>نشر النسخة المعتمدة</button>}{can(principal,"guide:author")&&selectedDraft.status==="published"&&<button className="workspace-button secondary" onClick={createRevisionDraft} disabled={Boolean(authoringConflict)||authoringLoadError}>إنشاء إصدار جديد</button>}{can(principal,"guide:publish")&&selectedDraft.status==="published"&&<button className="workspace-button danger" onClick={retireDraft} disabled={Boolean(authoringConflict)||authoringLoadError}>إحالة الدليل للتقاعد</button>}{selectedDraft.reviewReason&&<p className="workspace-muted">آخر ملاحظة: {selectedDraft.reviewReason} · المراجع: {selectedDraft.reviewedBy}</p>}{!!selectedDraft.revisions?.length&&(selectedDraft.status==="published"||can(principal,"guide:review")||can(principal,"guide:publish")||selectedDraft.authorId===principal.memberId)&&<div className="workspace-subsection"><h3>سجل الإصدارات</h3>{selectedDraft.revisions.map(revision=><article className="workspace-list-item" key={revision.revision}><div><b>الإصدار {revision.revision} · {revision.title}</b><small>{revision.submittedAt||"وقت الإرسال غير مسجل"} · بواسطة {revision.submittedBy}</small><small>{revision.category||"General"} · {(revision.topics||[]).join("، ")||"بلا مواضيع"}{revision.hero?" · "+revision.hero:""}{revision.role?" · "+revision.role:""}{revision.patchVersion?" · "+revision.patchVersion:""}</small><p>{revision.body}</p></div></article>)}</div>}</>}</>}</section>
  <header className="workspace-page-header"><div><span className="workspace-eyebrow">OFFICIAL KNOWLEDGE</span><h1>أدلة M4F الرسمية</h1><p>محتوى معرفي يراجعه فريق M4F قبل النشر.</p></div></header>
  <section className="workspace-feature"><span className="workspace-eyebrow">M4F FIELD GUIDE</span><h2>المعرفة الموثوقة تبدأ من هنا.</h2><p>الأدلة الرسمية موارد مستقلة عن منشورات المجتمع، لها مؤلف ومراجع وإصدارات واضحة.</p></section>
  <section className="workspace-card"><h2>اطلب دليلاً من فريق M4F</h2><p>اقترح موضوعاً تحتاجه. سيراجع الفريق الطلب، وقد يقبله أو يطلب توضيحاً عبر تحديث حالته.</p>{!principal.authenticated?<p className="workspace-muted"><Link href="/login?next=%2Fguides">سجّل الدخول</Link> لإرسال طلب دليل.</p>:principal.verified===false?<p className="workspace-muted"><Link href="/verify?next=%2Fguides">أكد حسابك</Link> أولاً لإرسال طلب دليل.</p>:<><div className="workspace-form-field"><label htmlFor="guide-request-title">عنوان الطلب</label><input id="guide-request-title" value={requestTitle} onChange={e=>setRequestTitle(e.target.value)} placeholder="مثلاً: دليل قراءة الـ Draft"/></div><div className="workspace-form-field"><label htmlFor="guide-request-category">التصنيف</label><select id="guide-request-category" value={requestCategory} onChange={e=>setRequestCategory(e.target.value)}>{["Gameplay","Jungle","Draft","Macro","Ranked","Team Play","Other"].map(x=><option key={x}>{x}</option>)}</select></div><div className="workspace-form-field"><label htmlFor="guide-request-description">ما الذي تريد أن يغطيه الدليل؟</label><textarea id="guide-request-description" value={requestDescription} onChange={e=>setRequestDescription(e.target.value)}/></div><button className="workspace-button" onClick={submitRequest} disabled={requestsLoadError||!requestTitle.trim()||!requestDescription.trim()}>إرسال الطلب</button></>}</section>
  <section className="workspace-card"><h2>{can(principal,"guide:review")?"طلبات الأدلة — قائمة المراجعة":"طلباتي للأدلة"}</h2>{!requestsReady?<WorkspaceSkeleton label="جاري تحميل الطلبات..."/>:requestsLoadError?<WorkspaceError message="تعذر استعادة طلبات الأدلة المحفوظة." onRetry={retryRequests}/>:!principal.authenticated?<div className="workspace-empty">سجّل الدخول لعرض طلباتك.</div>:requests.filter(item=>can(principal,"guide:review")||item.requesterId===principal.memberId).length===0?<div className="workspace-empty">لا توجد طلبات حالياً.</div>:requests.filter(item=>can(principal,"guide:review")||item.requesterId===principal.memberId).map(request=><article className="workspace-list-item" key={request.id}><div><b>{request.title}</b><small>{request.category} · {request.requesterId} · {({requested:"قيد المراجعة",accepted:"قيد الإعداد",declined:"مرفوض",completed:"مكتمل",cancelled:"ملغي"} as const)[request.status]}</small><p>{request.description}</p>{request.response&&<small>آخر تحديث: {request.response}</small>}</div>{can(principal,"guide:review")&&request.status==="requested"&&<div className="workspace-review-panel"><label htmlFor={"guide-request-response-"+request.id}>رد المراجع (مطلوب)</label><textarea id={"guide-request-response-"+request.id} value={requestResponses[request.id]||""} onChange={e=>setRequestResponse(request.id,e.target.value)}/><div className="workspace-review-actions"><button className="workspace-button" disabled={!(requestResponses[request.id]||"").trim()} onClick={()=>updateRequest(request,"accept",requestResponses[request.id]||"")}>قبول</button><button className="workspace-button secondary" disabled={!(requestResponses[request.id]||"").trim()} onClick={()=>updateRequest(request,"decline",requestResponses[request.id]||"")}>رفض</button></div></div>}{can(principal,"guide:review")&&request.status==="accepted"&&<div className="workspace-review-panel"><label htmlFor={"guide-request-complete-"+request.id}>ملاحظة الإكمال</label><textarea id={"guide-request-complete-"+request.id} value={requestResponses[request.id]||""} onChange={e=>setRequestResponse(request.id,e.target.value)}/><button className="workspace-button" disabled={!(requestResponses[request.id]||"").trim()} onClick={()=>updateRequest(request,"complete",requestResponses[request.id]||"")}>تحديد كمكتمل</button></div>}{request.requesterId===principal.memberId&&request.status==="requested"&&<button className="workspace-button secondary" onClick={()=>updateRequest(request,"cancel")}>إلغاء الطلب</button>}</article>)}</section>
  {savedLoadError&&<p role="alert" className="workspace-notice">تعذر استعادة قائمة الأدلة المحفوظة. <button className="workspace-button secondary" onClick={retrySavedGuides}>إعادة المحاولة</button></p>}
  <div className="workspace-page-header"><h2>مكتبة الأدلة المنشورة</h2><span className="workspace-muted">{items===null?"—":publishedGuides.length} دليل</span></div>
  {loadError&&publishedGuides.length>0&&<p role="alert" className="workspace-notice">تعذر تحميل بعض الأدلة العامة؛ يتم عرض الإصدارات المنشورة المحفوظة في مساحة العمل المحلية.</p>}
  {items===null?<WorkspaceSkeleton label="جاري تحميل الأدلة..."/>:loadError&&publishedGuides.length===0?<WorkspaceError message="تعذر تحميل الأدلة." onRetry={()=>setRetry(value=>value+1)}/>:publishedGuides.length===0?<div className="workspace-empty">لا توجد أدلة منشورة بعد. يمكن لفريق المحتوى إنشاء أول دليل.</div>:<GuideLibrary
   items={publishedGuides}
   savedGuideIds={savedGuideIds}
   canSave={principal.authenticated&&principal.verified!==false}
   saveHref={principal.authenticated?"/verify?next=%2Fguides":"/login?next=%2Fguides"}
   onOpen={(item,trigger)=>{guideReturnFocus.current=trigger;setSelectedGuide(item);}}
   onToggleSaved={toggleSavedGuide}
  />}
  {selectedGuide&&<GuideReaderDialog guide={selectedGuide} isSaved={savedGuideIds.includes(selectedGuide.id)} canSave={principal.authenticated&&principal.verified!==false} saveHref={principal.authenticated?"/verify?next=%2Fguides":"/login?next=%2Fguides"} onToggleSaved={()=>toggleSavedGuide(selectedGuide.id)} onClose={closeSelectedGuide}/> }
 </>;
}
