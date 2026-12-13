"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useM4FData } from "@/platform/data/provider-context";
import { useTeamWorkflows, useModerationWorkflows } from "@/platform/demo/demo-workflows";
import { can } from "../domain/capabilities";
import { useTeamGovernanceActions } from "./use-team-governance-actions";
import { canViewTeamApplication } from "../domain/application";
import type { TeamCapability } from "../domain/capabilities";
import {WorkspaceSkeleton} from "@/platform/ui/workspace-skeleton";
import {WorkspaceError} from "@/platform/ui/workspace-error";
import { useTeamGovernanceData } from "./use-team-governance-data";
import { useTeamContributionPaths } from "./use-team-contribution-paths";
import { TeamRosterPanel } from "./team-roster-panel";
import { TeamApplicationReviewQueue } from "./team-application-review-queue";
export function TeamPage() {
 const { team } = useM4FData();
 const { principal, application, applications, reviewApplication, addReviewerNote, submit, resubmit, withdraw, decide, membership, teamOnboardedMemberIds, completeTeamOnboarding, teamGovernance } = useTeamWorkflows();
 const { reports, moderationDecisions, moderate } = useModerationWorkflows();
 const canViewApplication = canViewTeamApplication(application, principal);
 const isApplicant = principal.authenticated && principal.memberId === application.applicantId;
 const { items, loadError, setRetry } = useTeamContributionPaths(team);
 const [evidence,setEvidence]=useState("");
 const [reason,setReason]=useState("");
 const [applicationReviewReasons,setApplicationReviewReasons]=useState<Record<string,string>>({});
 const [reviewerNoteDrafts,setReviewerNoteDrafts]=useState<Record<string,string>>({});
 const [message,setMessage]=useState("");
 const { reputationDecisions, setReputationDecisions, roster, setRoster, rosterAudits, setRosterAudits, rosterReady } = useTeamGovernanceData(teamGovernance,membership,setMessage);
 const [moderationReason,setModerationReason]=useState("");
 const [reputationReason,setReputationReason]=useState("");
 const [reversalReason,setReversalReason]=useState("");
 const [reputationEvidence,setReputationEvidence]=useState("");
 const [reputationMemberId,setReputationMemberId]=useState("demo-member");
 const [membershipReason,setMembershipReason]=useState("");
 const [newMemberId,setNewMemberId]=useState("");
 const [selectedRosterMemberId,setSelectedRosterMemberId]=useState("demo-expert");
 const [selectedCapability,setSelectedCapability]=useState<TeamCapability>("guide:author");
 const [acceptedConduct,setAcceptedConduct]=useState(false);
 const {
  reverseDecision,
  changeMembership,
  changeCapability,
  addMember,
  issuePenalty,
 } = useTeamGovernanceActions({
  principal,
  setReputationDecisions,
  roster,
  setRoster,
  setRosterAudits,
  setReversalReason,
  setNewMemberId,
  setSelectedRosterMemberId,
  onMessage: setMessage,
 });

 useEffect(()=>{setEvidence(application.evidence.join("\n"));},[application.evidence]);


 function apply(){try{submit(evidence.split("\n").map(x=>x.trim()).filter(Boolean));setMessage("تم إرسال الطلب للمراجعة في بيئة العرض التجريبية.");}catch(error){setMessage(error instanceof Error?error.message:"تعذر إرسال الطلب.");}}
 function review(action:"approve"|"reject"|"request_information"){try{decide(action,reason);setMessage("تم تسجيل القرار التجريبي مع اسم المراجع والسبب.");}catch(error){setMessage(error instanceof Error?error.message:"تعذر تسجيل القرار.");}}

 return <>
  <header className="workspace-page-header"><div><span className="workspace-eyebrow">M4F EXPERT TEAM</span><h1>فريق خبراء M4F</h1><p>العضوية اعتماد تنظيمي، والصلاحيات تُمنح بشكل مستقل حسب المسؤولية.</p></div></header>
  <section className="workspace-feature"><h2>الخبرة مسؤولية، والعضوية موافقة تنظيمية.</h2><p>الخبرة والأعمال السابقة تؤهلك للتقديم، لكنها لا تضمن القبول. كل طلب يخضع لمراجعة بشرية يدوية. عضوية الفريق لا تمنح تلقائياً صلاحية كتابة الأدلة أو مراجعتها أو نشرها أو إدارة الفريق.</p></section>
  {!principal.authenticated?<section className="workspace-card"><h2>مهتم بالانضمام؟</h2><p>أنشئ حساباً وأكمل تأكيده وملف اللاعب قبل إرسال طلبك. لا توجد شروط رقمية أو ضمان قبول مفترضة.</p><Link className="workspace-button" href={"/register?next="+encodeURIComponent("/team")}>إنشاء حساب للمتابعة</Link></section>:principal.verified===false?<section className="workspace-card"><h2>أكد حسابك أولاً</h2><p>يلزم حساب مؤكد قبل إرسال طلب الانضمام.</p><Link className="workspace-button" href="/verify?next=%2Fteam">الانتقال لتأكيد الحساب</Link></section>:null}
"use client";
import { useEffect, useState } from "react";
import { useM4FData } from "@/platform/data/provider-context";
import { useTeamWorkflows, useModerationWorkflows } from "@/platform/demo/demo-workflows";
import { can } from "../domain/capabilities";
import { useTeamGovernanceActions } from "./use-team-governance-actions";
import { canViewTeamApplication } from "../domain/application";
import type { TeamCapability } from "../domain/capabilities";
import {WorkspaceSkeleton} from "@/platform/ui/workspace-skeleton";
import {WorkspaceError} from "@/platform/ui/workspace-error";
import { useTeamGovernanceData } from "./use-team-governance-data";
import { useTeamContributionPaths } from "./use-team-contribution-paths";
import { TeamRosterPanel } from "./team-roster-panel";
import { TeamApplicationReviewQueue } from "./team-application-review-queue";
export function TeamPage() {
 const { team } = useM4FData();
 const { principal, application, applications, reviewApplication, addReviewerNote, submit, resubmit, withdraw, decide, membership, teamOnboardedMemberIds, completeTeamOnboarding, teamGovernance } = useTeamWorkflows();
 const { reports, moderationDecisions, moderate } = useModerationWorkflows();
 const canViewApplication = canViewTeamApplication(application, principal);
 const isApplicant = principal.authenticated && principal.memberId === application.applicantId;
 const { items, loadError, setRetry } = useTeamContributionPaths(team);
 const [evidence,setEvidence]=useState("");
 const [reason,setReason]=useState("");
 const [reviewerNoteDrafts,setReviewerNoteDrafts]=useState<Record<string,string>>({});
 const [message,setMessage]=useState("");
 const { reputationDecisions, setReputationDecisions, roster, setRoster, rosterAudits, setRosterAudits, rosterReady } = useTeamGovernanceData(teamGovernance,membership,setMessage);
 const [moderationReason,setModerationReason]=useState("");
 const [reputationReason,setReputationReason]=useState("");
 const [reversalReason,setReversalReason]=useState("");
 const [reputationEvidence,setReputationEvidence]=useState("");
 const [reputationMemberId,setReputationMemberId]=useState("demo-member");
 const [membershipReason,setMembershipReason]=useState("");
 const [newMemberId,setNewMemberId]=useState("");
 const [selectedRosterMemberId,setSelectedRosterMemberId]=useState("demo-expert");
 const [selectedCapability,setSelectedCapability]=useState<TeamCapability>("guide:author");
 const [acceptedConduct,setAcceptedConduct]=useState(false);
 const {
  reverseDecision,
  changeMembership,
  changeCapability,
  addMember,
  issuePenalty,
 } = useTeamGovernanceActions({
  principal,
  setReputationDecisions,
  roster,
  setRoster,
  setRosterAudits,
  setReversalReason,
  setNewMemberId,
  setSelectedRosterMemberId,
  onMessage: setMessage,
 });

 useEffect(()=>{setEvidence(application.evidence.join("\n"));},[application.evidence]);


 function apply(){try{submit(evidence.split("\n").map(x=>x.trim()).filter(Boolean));setMessage("تم إرسال الطلب للمراجعة في بيئة العرض التجريبية.");}catch(error){setMessage(error instanceof Error?error.message:"تعذر إرسال الطلب.");}}
 function review(action:"approve"|"reject"|"request_information"){try{decide(action,reason);setMessage("تم تسجيل القرار التجريبي مع اسم المراجع والسبب.");}catch(error){setMessage(error instanceof Error?error.message:"تعذر تسجيل القرار.");}}

 return <>
  <header className="workspace-page-header"><div><span className="workspace-eyebrow">M4F EXPERT TEAM</span><h1>فريق خبراء M4F</h1><p>العضوية اعتماد تنظيمي، والصلاحيات تُمنح بشكل مستقل حسب المسؤولية.</p></div></header>
  <section className="workspace-feature"><h2>الخبرة مسؤولية، والعضوية موافقة تنظيمية.</h2><p>الخبرة والأعمال السابقة تؤهلك للتقديم، لكنها لا تضمن القبول. كل طلب يخضع لمراجعة بشرية يدوية. عضوية الفريق لا تمنح تلقائياً صلاحية كتابة الأدلة أو مراجعتها أو نشرها أو إدارة الفريق.</p></section>
  {canViewApplication&&<section className="workspace-card"><h2>طلب الانضمام لفريق M4F</h2><p>أضف روابط أعمال أو أمثلة مساهمة. لا توجد حدود نقاط أو شروط رقمية مخترعة في هذه النسخة.</p>
   {isApplicant&&(application.status==="draft"||application.status==="more_information")?<><div className="workspace-form-field"><label htmlFor="application-evidence">الأدلة والخبرات (رابط أو وصف في كل سطر)</label><textarea id="application-evidence" value={evidence} onChange={e=>setEvidence(e.target.value)} placeholder={"رابط تحليل أو دليل كتبته\nمساهمة مجتمعية ذات صلة"} /></div><button className="workspace-button" onClick={application.status==="draft"?apply:()=>{try{resubmit(evidence.split("\n").map(x=>x.trim()).filter(Boolean));setMessage("تم تحديث الطلب وإعادته للمراجعة.");}catch(error){setMessage(error instanceof Error?error.message:"تعذر إعادة إرسال الطلب.");}}} disabled={!evidence.trim()}>{application.status==="draft"?"إرسال الطلب":"إعادة إرسال الطلب"}</button></>:<><div className="workspace-notice">حالة الطلب: {({pending:"قيد المراجعة",approved:"تمت الموافقة",rejected:"مرفوض",more_information:"مطلوب معلومات إضافية",withdrawn:"مسحوب",draft:"مسودة"} as const)[application.status]}</div><p>الأدلة: {application.evidence.join(" · ")}</p>{application.decisionReason&&<p>سبب القرار: {application.decisionReason}</p>}<details><summary>سجل الطلب ({application.history?.length||0})</summary>{application.history?.length?application.history.map((entry,index)=><p className="workspace-muted" key={index}>{({submitted:"تم الإرسال",approved:"تمت الموافقة",rejected:"تم الرفض",request_information:"طُلبت معلومات إضافية",revised:"تم تحديث الأدلة",withdrawn:"تم سحب الطلب"} as Record<string,string>)[entry.action]} · {new Date(entry.createdAt).toLocaleString("ar-EG")}{entry.reason?" · "+entry.reason:""}</p>):<p className="workspace-muted">لا يوجد سجل سابق.</p>}</details></>}{isApplicant&&(application.status==="pending"||application.status==="more_information")&&<button className="workspace-button secondary" onClick={()=>{try{withdraw();setMessage("تم سحب الطلب.");}catch(error){setMessage(error instanceof Error?error.message:"تعذر سحب الطلب.");}}}>سحب الطلب</button>}
   {application.status==="pending"&&can(principal,"application:review")&&<div className="workspace-review-panel"><div className="workspace-form-field"><label htmlFor="review-reason">سبب القرار (مطلوب للتدقيق)</label><textarea id="review-reason" value={reason} onChange={e=>setReason(e.target.value)} /></div><div className="workspace-review-actions"><button className="workspace-button" onClick={()=>review("approve")} disabled={!reason.trim()}>موافقة</button><button className="workspace-button secondary" onClick={()=>review("request_information")} disabled={!reason.trim()}>طلب معلومات</button><button className="workspace-button danger" onClick={()=>review("reject")} disabled={!reason.trim()}>رفض</button></div></div>}
   {message&&<p role="status" className="workspace-notice">{message}</p>}
   {application.status==="pending"&&!can(principal,"application:review")&&<p className="workspace-muted">طلبك قيد المراجعة. لا تظهر لك ملاحظات المراجعين الداخلية.</p>}
  </section>}

  {can(principal,"application:review")&&<TeamApplicationReviewQueue
   applications={applications}
   reviewReasons={applicationReviewReasons}
   onReviewReasonChange={(id,value)=>setApplicationReviewReasons(current=>({...current,[id]:value}))}
   reviewerNoteDrafts={reviewerNoteDrafts}
   onReviewerNoteDraftChange={(id,value)=>setReviewerNoteDrafts(current=>({...current,[id]:value}))}
   onAddReviewerNote={(id,body)=>{try{addReviewerNote(id,body);setReviewerNoteDrafts(current=>({...current,[id]:""}));setMessage("تم حفظ الملاحظة الداخلية للمراجعين.");}catch(error){setMessage(error instanceof Error?error.message:"تعذر حفظ الملاحظة.");}}}
   onReview={(id,action,reviewReason)=>{try{reviewApplication(id,action,reviewReason);setApplicationReviewReasons(current=>({...current,[id]:""}));setMessage("تم تسجيل القرار وإشعار صاحب الطلب.");}catch(error){setMessage(error instanceof Error?error.message:"تعذر تسجيل القرار.");}}}
  />}
  {isApplicant&&application.status==="approved"&&!teamOnboardedMemberIds.includes(principal.memberId)&&<section className="workspace-card"><h2>مرحباً بك في فريق M4F</h2><p>تمت الموافقة على طلبك. قبل تفعيل عضويتك، راجع مسؤوليات الفريق وقواعد السلوك. ستبدأ عضويتك بصلاحيات محددة فقط، ويمكن منح صلاحيات إضافية عند الحاجة.</p><ul><li>المساهمة باحترام وشفافية.</li><li>الالتزام بمراجعة المحتوى والأدلة عند تكليفك.</li><li>عدم مشاركة بيانات الأعضاء أو معلومات المراجعة الخاصة.</li></ul><label className="auth-check"><input type="checkbox" checked={acceptedConduct} onChange={event=>setAcceptedConduct(event.target.checked)}/> أوافق على قواعد السلوك ومسؤوليات فريق M4F.</label><button className="workspace-button" disabled={!acceptedConduct} onClick={()=>{try{completeTeamOnboarding(acceptedConduct);setMessage("تم تفعيل عضويتك التجريبية. لا توجد صلاحيات خاصة ممنوحة تلقائياً.");}catch(error){setMessage(error instanceof Error?error.message:"تعذر إكمال تهيئة العضوية.");}}}>تفعيل العضوية</button></section>}
  {isApplicant&&teamOnboardedMemberIds.includes(principal.memberId)&&<section className="workspace-card"><h2>أهلاً بك كعضو في فريق M4F</h2><p>عضويتك مفعّلة. لا توجد صلاحيات خاصة ممنوحة تلقائياً؛ تُدار كل صلاحية بصورة مستقلة.</p><span className="workspace-tag">عضو فريق نشط</span></section>}
  {can(principal,"team:manage")&&<TeamRosterPanel
   roster={roster}
   rosterAudits={rosterAudits}
   rosterReady={rosterReady}
   selectedMemberId={selectedRosterMemberId}
   onSelectedMemberChange={setSelectedRosterMemberId}
   membershipReason={membershipReason}
   onMembershipReasonChange={setMembershipReason}
   selectedCapability={selectedCapability}
   onCapabilityChange={setSelectedCapability}
   newMemberId={newMemberId}
   onNewMemberIdChange={setNewMemberId}
   onMembershipChange={(member,action)=>changeMembership(member,action,membershipReason)}
   onCapabilityChangeAction={(member,capability,action)=>changeCapability(member,capability,action,membershipReason)}
   onAddMember={()=>addMember(newMemberId,membershipReason)}
  />}
  {can(principal,"content:moderate")&&<section className="workspace-card"><h2>مراجعة بلاغات المحتوى</h2><p>لا توجد عقوبة تلقائية. يراجع المشرف كل بلاغ بشرياً ويسجل سبب القرار.</p>{reports.length===0?<div className="workspace-empty">لا توجد بلاغات حالياً.</div>:reports.map(report=>{const decision=moderationDecisions.find(item=>item.reportId===report.id);return <article className="workspace-list-item" key={report.id}><div><b>{report.reason}</b><small>المحتوى: {report.targetId} · صاحبه: {report.authorId||"غير معروف"} · المبلّغ: {report.reporterId} · الحالة: {report.status}</small>{decision&&<small>قرار {decision.action} بواسطة {decision.reviewerId}: {decision.reason}</small>}</div>{report.status==="open"&&<div className="workspace-review-panel"><div className="workspace-form-field"><label htmlFor={`moderation-reason-${report.id}`}>سبب القرار (مطلوب)</label><textarea id={`moderation-reason-${report.id}`} value={moderationReason} onChange={e=>setModerationReason(e.target.value)}/></div><div className="workspace-review-actions"><button className="workspace-button" disabled={!moderationReason.trim()} onClick={()=>{try{moderate(report.id,"dismiss",moderationReason);setModerationReason("");setMessage("تم حفظ قرار إغلاق البلاغ.");}catch(error){setMessage(error instanceof Error?error.message:"تعذر تنفيذ القرار.");}}}>رفض البلاغ</button><button className="workspace-button danger" disabled={!moderationReason.trim()} onClick={()=>{try{moderate(report.id,"remove",moderationReason);setModerationReason("");setMessage("تم حفظ قرار الإزالة.");}catch(error){setMessage(error instanceof Error?error.message:"تعذر تنفيذ القرار.");}}}>إزالة المحتوى</button><button className="workspace-button secondary" disabled={!moderationReason.trim()} onClick={()=>{try{moderate(report.id,"warn",moderationReason);setModerationReason("");setMessage("تم حفظ قرار التنبيه.");}catch(error){setMessage(error instanceof Error?error.message:"تعذر تنفيذ القرار.");}}}>تنبيه</button></div></div>}</article>})}</section>}
  {can(principal,"reputation:review")&&<section className="workspace-card"><h2>قرار سمعة بمراجعة بشرية</h2><p>لا توجد عقوبة تلقائية بسبب عدم الإعجاب أو الاختلاف. أي قرار يتطلب دليلاً وسبباً ومراجعاً مخولاً.</p><div className="workspace-form-field"><label htmlFor="reputation-member">معرّف العضو محل المراجعة</label><input id="reputation-member" value={reputationMemberId} onChange={e=>setReputationMemberId(e.target.value)}/></div><div className="workspace-form-field"><label htmlFor="reputation-evidence">الدليل</label><textarea id="reputation-evidence" value={reputationEvidence} onChange={e=>setReputationEvidence(e.target.value)}/></div><div className="workspace-form-field"><label htmlFor="reputation-reason">السبب</label><textarea id="reputation-reason" value={reputationReason} onChange={e=>setReputationReason(e.target.value)}/></div><button className="workspace-button danger" disabled={!reputationMemberId.trim()||!reputationEvidence.trim()||!reputationReason.trim()} onClick={()=>issuePenalty(reputationMemberId,reputationEvidence,reputationReason)}>تسجيل قرار يدوي</button>{reputationDecisions.length>0&&<div className="workspace-subsection"><h3>سجل قرارات السمعة</h3>{reputationDecisions.map(decision=><article className="workspace-list-item" key={decision.id}><div><b>العضو: {decision.memberId}</b><small>قرار بواسطة {decision.reviewerId}: {decision.reason}</small>{decision.reversedAt&&<small>تم عكسه بواسطة {decision.reversedBy}: {decision.reversalReason}</small>}</div>{!decision.reversedAt&&<div className="workspace-review-panel"><label htmlFor={"reputation-reversal-"+decision.id}>سبب عكس القرار</label><textarea id={"reputation-reversal-"+decision.id} value={reversalReason} onChange={e=>setReversalReason(e.target.value)}/><button className="workspace-button secondary" disabled={!reversalReason.trim()} onClick={()=>reverseDecision(decision,reversalReason)}>عكس القرار</button></div>}</article>)}</div>}</section>}
  {message&&<p role="status" className="workspace-notice">{message}</p>}
  <h2 style={{fontSize:16}}>مسارات المساهمة</h2>
  {items===null?<WorkspaceSkeleton label="جاري تحميل المسارات..."/>:loadError?<WorkspaceError message="تعذر تحميل مسارات المساهمة." onRetry={()=>setRetry(value=>value+1)}/>:items.length===0?<div className="workspace-empty">لا توجد مسارات متاحة حالياً.</div>:items.map(item=><article className="workspace-card" key={item.id}><h2>{item.title}</h2><p>{item.description}</p></article>)}
 </>;
}
