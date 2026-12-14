"use client";
import { useEffect, useState } from "react";
import { useM4FData } from "@/platform/data/provider-context";
import { useTeamWorkflows, useModerationWorkflows } from "@/platform/application/workflow-contexts";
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
import { TeamModerationQueue } from "./team-moderation-queue";
import { TeamApplicationPanel } from "./team-application-panel";
import { TeamReputationPanel } from "./team-reputation-panel";
import { TeamOnboardingPanel } from "./team-onboarding-panel";
import { useTeamApplicationActions } from "./use-team-application-actions";
export function TeamPage() {
 const { team } = useM4FData();
 const { principal, application, applications, reviewApplication, addReviewerNote, submit, resubmit, withdraw, membership, teamOnboardedMemberIds, completeTeamOnboarding, teamGovernance, teamWorkflowSaveError } = useTeamWorkflows();
 const { reports, moderationDecisions, moderate, moderationWorkflowSaveError } = useModerationWorkflows();
 const canViewApplication = canViewTeamApplication(application, principal);
 const isApplicant = principal.authenticated && principal.memberId === application.applicantId;
 const { items, loadError, setRetry } = useTeamContributionPaths(team);
 const [evidence,setEvidence]=useState("");
 const [message,setMessage]=useState("");
 const applicationActions=useTeamApplicationActions({evidence,submit,resubmit,withdraw,addReviewerNote,reviewApplication,onMessage:setMessage});
 const { reputationDecisions, setReputationDecisions, roster, setRoster, rosterAudits, setRosterAudits, rosterReady, loadError: governanceLoadError, saveError: governanceSaveError, retry: retryGovernance } = useTeamGovernanceData(teamGovernance,membership,setMessage);
 const [moderationReasons,setModerationReasons]=useState<Record<string,string>>({});
 const [reputationReason,setReputationReason]=useState("");
const [reversalReasons,setReversalReasons]=useState<Record<string,string>>({});
const [applicationReviewReasons,setApplicationReviewReasons]=useState<Record<string,string>>({});
const [reputationEvidence,setReputationEvidence]=useState("");
 const [reputationMemberId,setReputationMemberId]=useState("");
 const [membershipReason,setMembershipReason]=useState("");
 const [newMemberId,setNewMemberId]=useState("");
 const [selectedRosterMemberId,setSelectedRosterMemberId]=useState(membership.memberId);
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
  setReversalReasons,
  setNewMemberId,
  setSelectedRosterMemberId,
  onMessage: setMessage,
 });

 useEffect(()=>{setEvidence(application.evidence.join("\n"));},[application.evidence]);



 return <>
  <header className="workspace-page-header"><div><span className="workspace-eyebrow">M4F EXPERT TEAM</span><h1>فريق خبراء M4F</h1><p>العضوية اعتماد تنظيمي، والصلاحيات تُمنح بشكل مستقل حسب المسؤولية.</p></div></header>
  {governanceLoadError&&<WorkspaceError message="تعذر استعادة سجل عضوية الفريق أو قرارات السمعة. لم يتم عرض سجل فارغ أو السماح بتعديله." onRetry={retryGovernance}/>}
  <section className="workspace-feature"><h2>الخبرة مسؤولية، والعضوية موافقة تنظيمية.</h2><p>الخبرة والأعمال السابقة تؤهلك للتقديم، لكنها لا تضمن القبول. كل طلب يخضع لمراجعة بشرية يدوية. عضوية الفريق لا تمنح تلقائياً صلاحية كتابة الأدلة أو مراجعتها أو نشرها أو إدارة الفريق.</p></section>
  {canViewApplication&&<TeamApplicationPanel
   application={application}
   isApplicant={isApplicant}
   canReview={can(principal,"application:review")}
   evidence={evidence}
   onEvidenceChange={setEvidence}
   onSubmitEvidence={applicationActions.submitEvidence}
   onWithdraw={applicationActions.withdrawApplication}

   saveError={Boolean(teamWorkflowSaveError||governanceSaveError||moderationWorkflowSaveError)}
   message={message}
  />}
  {can(principal,"application:review")&&<TeamApplicationReviewQueue
   applications={applications}
   reviewReasons={applicationActions.reviewReasons}
   onReviewReasonChange={applicationActions.setReviewReason}
   reviewerNoteDrafts={applicationActions.reviewerNoteDrafts}
   onReviewerNoteDraftChange={applicationActions.setReviewerNoteDraft}
   onAddReviewerNote={applicationActions.addNote}
   onReview={applicationActions.decide}
  />}
  {isApplicant&&application.status==="approved"&&<TeamOnboardingPanel
   active={teamOnboardedMemberIds.includes(principal.memberId)}
   acceptedConduct={acceptedConduct}
   onAcceptedConductChange={setAcceptedConduct}
   onActivate={()=>{try{completeTeamOnboarding(acceptedConduct);setMessage("تم تفعيل العضوية في مساحة التشغيل المحلية. لا توجد صلاحيات خاصة ممنوحة تلقائياً.");}catch(error){setMessage(error instanceof Error?error.message:"تعذر إكمال تهيئة العضوية.");}}}
  />}  {can(principal,"team:manage")&&!governanceLoadError&&<TeamRosterPanel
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
  {can(principal,"content:moderate")&&<TeamModerationQueue
   reports={reports}
   decisions={moderationDecisions}
   reasons={moderationReasons}
   onReasonChange={(id,value)=>setModerationReasons(current=>({...current,[id]:value}))}
   onDecision={(id,action,reason)=>{try{moderate(id,action,reason);setModerationReasons(current=>({...current,[id]:""}));setMessage(action==="dismiss"?"تم حفظ قرار إغلاق البلاغ.":action==="remove"?"تم حفظ قرار الإزالة.":"تم حفظ قرار التنبيه.");}catch(error){setMessage(error instanceof Error?error.message:"تعذر تنفيذ القرار.");}}}
  />}
  {can(principal,"reputation:review")&&!governanceLoadError&&<TeamReputationPanel
   memberId={reputationMemberId}
   onMemberIdChange={setReputationMemberId}
   evidence={reputationEvidence}
   onEvidenceChange={setReputationEvidence}
   reason={reputationReason}
   onReasonChange={setReputationReason}
   decisions={reputationDecisions}
   reversalReasons={reversalReasons}
   onReversalReasonChange={(id,value)=>setReversalReasons(current=>({...current,[id]:value}))}
   onIssue={()=>issuePenalty(reputationMemberId,reputationEvidence,reputationReason)}
   onReverse={(decision,reason)=>reverseDecision(decision,reason)}
  />}
  {message&&<p role="status" className="workspace-notice">{message}</p>}
  <h2 style={{fontSize:16}}>مسارات المساهمة</h2>
  {items===null?<WorkspaceSkeleton label="جاري تحميل المسارات..."/>:loadError?<WorkspaceError message="تعذر تحميل مسارات المساهمة." onRetry={()=>setRetry(value=>value+1)}/>:items.length===0?<div className="workspace-empty">لا توجد مسارات متاحة حالياً.</div>:items.map(item=><article className="workspace-card" key={item.id}><h2>{item.title}</h2><p>{item.description}</p></article>)}
 </>;
}
