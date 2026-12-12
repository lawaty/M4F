"use client";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { addApplicationReviewerNote, applicantApplicationView, decideApplication, reviseApplication, submitApplication, withdrawApplication, type TeamApplication } from "@/modules/team/domain/application";
import { can, requireCapability, type Principal, type TeamCapability } from "@/modules/team/domain/capabilities";
import { activateApprovedMembership, changeCapability as changeTeamCapability, changeMembership as changeTeamMembership, type MembershipAudit, type TeamMembership } from "@/modules/team/domain/membership";
import { DemoOnboardingRepository } from "@/modules/identity/infrastructure/demo-onboarding-repository";
import { DemoSocialPostRepository } from "@/modules/community/infrastructure/demo-social-post-repository";
import type { OnboardingRepository } from "@/modules/identity/application/onboarding-repository";
import type { SocialPostRepository } from "@/modules/community/application/social-post-repository";
import { publishGuide, retireGuide, reviewGuide, saveGuideDraft as persistGuideDraft, submitGuide, type Guide } from "@/modules/knowledge/domain/guide";
import { createReport, submitContentReport, type ContentReport, type ModerationDecision } from "@/modules/community/domain/moderation";
import { DemoModerationRepository } from "@/modules/community/infrastructure/demo-moderation-repository";
import { DemoTopicRepository } from "@/modules/discovery/infrastructure/demo-topic-repository";
import type { TopicRepository } from "@/modules/discovery/application/topic-repository";
import { DemoNotificationRepository } from "@/modules/notifications/infrastructure/demo-notification-repository";
import { DemoGuideRequestRepository } from "@/modules/knowledge/infrastructure/demo-guide-request-repository";
import { DemoCoachingRequestRepository } from "@/modules/coaching/infrastructure/demo-coaching-request-repository";
import { DemoStoreRepository } from "@/modules/store/infrastructure/demo-store-repository";
import type { GuideRequestRepository } from "@/modules/knowledge/application/guide-request-repository";
import type { CoachingRequestRepository } from "@/modules/coaching/application/coaching-request-repository";
import type { StoreRepository } from "@/modules/store/application/store-repository";
import type { NotificationRepository } from "@/modules/notifications/application/notification-repository";
import { BrowserMemberProfileRepository } from "@/modules/identity/infrastructure/browser-member-profile-repository";
import type { MemberProfileRepository } from "@/modules/identity/application/member-profile-repository";
export type DemoScenario = "visitor" | "unverified" | "member" | "team-member" | "guide-author" | "application-reviewer" | "applicant-02" | "applicant-03" | "guide-reviewer" | "guide-publisher" | "reputation-reviewer" | "moderator" | "coach" | "store-manager" | "administrator";
const scenarios: Record<DemoScenario, Principal> = {
  visitor: { memberId: "visitor", authenticated: false, teamMember: false, capabilities: [] },
  unverified: { memberId: "unverified-member", authenticated: true, verified: false, teamMember: false, capabilities: [] },
  member: { memberId: "demo-member", authenticated: true, teamMember: false, capabilities: [] },
  "team-member": { memberId: "demo-team-member", authenticated: true, teamMember: true, capabilities: [] },
  "guide-author": { memberId: "demo-expert", authenticated: true, teamMember: true, capabilities: ["guide:author"] },
  "application-reviewer": { memberId: "demo-reviewer", authenticated: true, teamMember: true, capabilities: ["application:review"] },
  "applicant-02": { memberId: "demo-applicant-02", authenticated: true, teamMember: false, capabilities: [] },
  "applicant-03": { memberId: "demo-applicant-03", authenticated: true, teamMember: false, capabilities: [] },
  "guide-reviewer": { memberId: "demo-guide-reviewer", authenticated: true, teamMember: true, capabilities: ["guide:review"] },
  "guide-publisher": { memberId: "demo-publisher", authenticated: true, teamMember: true, capabilities: ["guide:publish"] },
  "reputation-reviewer": { memberId: "demo-reputation-reviewer", authenticated: true, teamMember: true, capabilities: ["reputation:review"] },
  moderator: { memberId: "demo-moderator", authenticated: true, teamMember: true, capabilities: ["content:moderate"] },
  coach: { memberId: "demo-coach", authenticated: true, teamMember: true, capabilities: ["coaching:manage"] },
  "store-manager": { memberId: "demo-store-manager", authenticated: true, teamMember: true, capabilities: ["store:manage"] },
  administrator: { memberId: "demo-admin", authenticated: true, teamMember: true, capabilities: ["application:review", "guide:author", "guide:review", "guide:publish", "reputation:review", "content:moderate", "coaching:manage", "store:manage", "team:manage"] },
};
type WorkflowContextValue = {
  scenario: DemoScenario; principal: Principal; selectScenario(value: DemoScenario): void;
  application: TeamApplication; applications: TeamApplication[]; reviewApplication(id: string, decision: "approve" | "reject" | "request_information", reason: string): void; addReviewerNote(id: string, body: string): void; guide: Guide; reports: ContentReport[]; moderationDecisions: ModerationDecision[]; membership: TeamMembership; membershipAudits: MembershipAudit[]; teamOnboardedMemberIds: string[]; completeTeamOnboarding(acceptedCodeOfConduct: boolean): void; moderate(reportId: string, action: "dismiss" | "remove" | "warn", reason: string): void; onboarding: OnboardingRepository; socialPosts: SocialPostRepository; topics: TopicRepository; notifications: NotificationRepository; guideRequests: GuideRequestRepository; coachingRequests: CoachingRequestRepository; storeRepository: StoreRepository; memberProfiles: MemberProfileRepository; submit(evidence: string[]): void; saveGuideDraft(title: string, body: string): void; submitGuideDraft(title: string, body: string): void; reviewGuideDraft(decision: "approve" | "request_changes", reason: string): void; publishApprovedGuide(): void; retirePublishedGuide(): void;
  decide(decision: "approve" | "reject" | "request_information", reason: string): void;
  changeMembership(action: "suspend" | "reinstate" | "revoke", reason: string): void;
  changeTeamCapability(capability: TeamCapability, action: "grant_capability" | "revoke_capability", reason: string): void;
  resubmit(evidence: string[]): void;
  withdraw(): void;
  submitReport(targetId: string, authorId: string, reason: string): void;
};
const WorkflowContext = createContext<WorkflowContextValue | null>(null);
export function DemoWorkflowProvider({ children }: { children: ReactNode }) {
  const [scenario, setScenario] = useState<DemoScenario>("visitor");
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => { const sync = () => setScenario(localStorage.getItem("m4f:session") === "demo" ? "member" : "visitor"); sync(); window.addEventListener("m4f:session-changed", sync); return () => window.removeEventListener("m4f:session-changed", sync); }, []);
  const [application, setApplication] = useState<TeamApplication>({ id: "demo-application", applicantId: "demo-member", evidence: [], status: "draft" });
  const [applications, setApplications] = useState<TeamApplication[]>([
    { id: "demo-application", applicantId: "demo-member", evidence: [], status: "draft" },
    { id: "demo-application-2", applicantId: "demo-applicant-02", evidence: ["تحليل مباراة Ranked مع شرح القرارات", "مساهمات في نقاشات الـ Macro"], status: "pending", history: [{ action: "submitted", actorId: "demo-applicant-02", createdAt: "2026-12-08T12:00:00.000Z" }] },
    { id: "demo-application-3", applicantId: "demo-applicant-03", evidence: ["مجموعة أدلة تعليمية", "مراجعات لمحتوى لاعبين جدد"], status: "pending", history: [{ action: "submitted", actorId: "demo-applicant-03", createdAt: "2026-12-10T09:30:00.000Z" }] },
  ]);
  const [guide, setGuide] = useState<Guide>({ id: "demo-guide", authorId: "demo-expert", title: "", body: "", status: "draft", revision: 0 });
  const [moderationRepository] = useState(() => new DemoModerationRepository([createReport({ id: "demo-report", reporterId: "demo-member", targetId: "sample-post", reason: "بلاغ تجريبي: محتوى يحتاج مراجعة بشرية" })]));
  const [reports, setReports] = useState<ContentReport[]>(() => moderationRepository.list());
  const [moderationDecisions, setModerationDecisions] = useState<ModerationDecision[]>(() => moderationRepository.listDecisions());
  const [membership, setMembership] = useState<TeamMembership>({ memberId: "demo-expert", status: "active", capabilities: ["guide:author"], contributionHistoryRetained: true });
  const [membershipAudits, setMembershipAudits] = useState<MembershipAudit[]>([]);
  const [teamOnboardedMemberIds, setTeamOnboardedMemberIds] = useState<string[]>([]);
  const [onboarding] = useState(() => new DemoOnboardingRepository());
  const [socialPosts] = useState(() => new DemoSocialPostRepository());
  const [topics] = useState(() => new DemoTopicRepository());
  const [notifications] = useState(() => new DemoNotificationRepository());
  const [guideRequests] = useState(() => new DemoGuideRequestRepository());
  const [coachingRequests] = useState(() => new DemoCoachingRequestRepository());
  const [storeRepository] = useState(() => new DemoStoreRepository());
  const [memberProfiles] = useState(() => new BrowserMemberProfileRepository());

  useEffect(() => {
    try {
      const raw = localStorage.getItem("m4f:team-workflows:v1");
      if (raw) {
        const saved = JSON.parse(raw) as {
          application?: TeamApplication;
          applications?: TeamApplication[];
          guide?: Guide;
          reports?: ContentReport[];
          moderationDecisions?: ModerationDecision[];
          membership?: TeamMembership;
          membershipAudits?: MembershipAudit[];
          teamOnboardedMemberIds?: string[];
        };
        if (saved.application?.id === "demo-application") setApplication(saved.application);
        if (Array.isArray(saved.applications) && saved.applications.length) setApplications(saved.applications);
        else if (saved.application?.id === "demo-application") setApplications(current => current.map(item => item.id === "demo-application" ? saved.application! : item));
        if (saved.guide?.id === "demo-guide") setGuide(saved.guide.authorId==="demo-author"?{...saved.guide,authorId:"demo-expert"}:saved.guide);
        if (saved.membership?.memberId === "demo-expert") setMembership(saved.membership);
        if (Array.isArray(saved.membershipAudits)) setMembershipAudits(saved.membershipAudits);
        if (Array.isArray(saved.teamOnboardedMemberIds)) setTeamOnboardedMemberIds(saved.teamOnboardedMemberIds.filter((id): id is string => typeof id === "string"));
        else { const legacy=localStorage.getItem("m4f:team-governance:v1"); if(legacy){const old=JSON.parse(legacy) as {membership?:TeamMembership;membershipAudits?:MembershipAudit[];membershipAudit?:MembershipAudit|null};if(old.membership?.memberId==="demo-expert")setMembership(old.membership);setMembershipAudits(old.membershipAudits||(old.membershipAudit?[old.membershipAudit]:[]));} }
        if (Array.isArray(saved.reports) && Array.isArray(saved.moderationDecisions)) {
          moderationRepository.restore(saved.reports, saved.moderationDecisions);
          setReports(moderationRepository.list());
          setModerationDecisions(moderationRepository.listDecisions());
        }
      }
    } catch {
      try { localStorage.removeItem("m4f:team-workflows:v1"); } catch { /* storage may be unavailable */ }
    } finally {
      setHydrated(true);
    }
  }, [moderationRepository]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem("m4f:team-workflows:v1", JSON.stringify({
        application, applications, guide, reports, moderationDecisions, membership, membershipAudits, teamOnboardedMemberIds
      }));
    } catch {
      // Demo persistence is best-effort; domain state remains usable in memory.
    }
  }, [hydrated, application, applications, guide, reports, moderationDecisions, membership, membershipAudits, teamOnboardedMemberIds]);
  const principal = useMemo<Principal>(() => { const base=scenarios[scenario]; if(base.memberId===membership.memberId){if(!hydrated)return {...base,teamMember:false,capabilities:[]};return membership.status==="active"?{...base,teamMember:true,capabilities:membership.capabilities}:{...base,teamMember:false,capabilities:[]};} if(teamOnboardedMemberIds.includes(base.memberId))return {...base,teamMember:true,capabilities:[]};return base; },[scenario,membership,hydrated,teamOnboardedMemberIds]);
  const activeApplication = applications.find(item => item.applicantId === principal.memberId) || application;
  const visibleApplications = can(principal,"application:review") ? applications : applications.filter(item=>item.applicantId===principal.memberId).map(applicantApplicationView);
  const value = useMemo<WorkflowContextValue>(() => ({
    scenario, principal, selectScenario: setScenario, application: can(principal,"application:review")?activeApplication:applicantApplicationView(activeApplication), applications: visibleApplications, guide, reports, moderationDecisions, membership, membershipAudits, teamOnboardedMemberIds, onboarding, socialPosts, topics, notifications, guideRequests, coachingRequests, storeRepository, memberProfiles,
    completeTeamOnboarding(acceptedCodeOfConduct) { const activated=activateApprovedMembership(activeApplication,principal,acceptedCodeOfConduct);setTeamOnboardedMemberIds(current=>current.includes(activated.memberId)?current:[...current,activated.memberId]); },
    moderate(reportId, action, reason) { const report=moderationRepository.list().find(item=>item.id===reportId); const result=moderationRepository.decide(reportId, principal, action, reason, new Date().toISOString()); setReports(moderationRepository.list()); setModerationDecisions(moderationRepository.listDecisions()); if(action==="remove"&&report){try{const hidden=JSON.parse(localStorage.getItem("m4f:moderation:hidden-content:v1")||"[]") as string[];if(!hidden.includes(report.targetId))localStorage.setItem("m4f:moderation:hidden-content:v1",JSON.stringify([...hidden,report.targetId]));}catch{}} if(report) void notifications.add({id:crypto.randomUUID(),memberId:report.reporterId,kind:"system",title:"تمت مراجعة بلاغك",body:result.decision.reason,createdAt:new Date().toISOString(),readAt:null}); if(report?.authorId&&action!=="dismiss")void notifications.add({id:crypto.randomUUID(),memberId:report.authorId,kind:"system",title:action==="remove"?"تمت إزالة محتوى بعد مراجعته":"تمت مراجعة محتواك",body:result.decision.reason,createdAt:new Date().toISOString(),readAt:null}); },
    submitReport(targetId, authorId, reason) {
      const reporter = principal;
      moderationRepository.add(submitContentReport({ id: crypto.randomUUID(), reporter, authorId, targetId, reason }));
      setReports(moderationRepository.list());
    },
    saveGuideDraft(title, body) { setGuide(persistGuideDraft(guide, principal, title, body)); },
    submitGuideDraft(title, body) { requireCapability(principal, "guide:author"); if(principal.memberId!==guide.authorId)throw new Error("guide_owner_required"); setGuide(submitGuide({ ...guide, title, body }, new Date().toISOString())); },
    reviewGuideDraft(decision, reason) { const updated=reviewGuide(guide, principal, decision, reason); setGuide(updated); void notifications.add({id:crypto.randomUUID(),memberId:guide.authorId,kind:"guide_update",title:decision==="approve"?"تم اعتماد دليلك":"تحتاج مسودتك إلى تعديلات",body:updated.reviewReason||"",createdAt:new Date().toISOString(),readAt:null}); },
    publishApprovedGuide() { const published=publishGuide(guide, principal); setGuide(published); void notifications.add({id:crypto.randomUUID(),memberId:guide.authorId,kind:"guide_update",title:"تم نشر دليلك الرسمي",body:guide.title,createdAt:new Date().toISOString(),readAt:null}); },
    retirePublishedGuide() { setGuide(retireGuide(guide, principal)); },
    submit(evidence) { if (!principal.authenticated || principal.verified === false) throw new Error("verified_member_required"); if (activeApplication.applicantId !== principal.memberId) throw new Error("application_owner_required"); const updated=submitApplication({ ...activeApplication, evidence }); if(updated.id==="demo-application")setApplication(updated); setApplications(current=>current.map(item=>item.id===updated.id?updated:item)); },
    decide(decision, reason) { const updated=decideApplication(activeApplication, principal, decision, reason); if(updated.id==="demo-application")setApplication(updated); setApplications(current=>current.map(item=>item.id===updated.id?updated:item)); void notifications.add({id:crypto.randomUUID(),memberId:activeApplication.applicantId,kind:"team_application",title:"تحديث طلب الانضمام لفريق M4F",body:updated.decisionReason||"",createdAt:new Date().toISOString(),readAt:null}); },
    reviewApplication(id, decision, reason) { const target=applications.find(item=>item.id===id); if(!target)throw new Error("application_not_found"); const updated=decideApplication(target,principal,decision,reason); setApplications(current=>current.map(item=>item.id===id?updated:item)); void notifications.add({id:crypto.randomUUID(),memberId:target.applicantId,kind:"team_application",title:"تحديث طلب الانضمام لفريق M4F",body:updated.decisionReason||"",createdAt:new Date().toISOString(),readAt:null}); },
    addReviewerNote(id, body) { const target=applications.find(item=>item.id===id); if(!target)throw new Error("application_not_found"); const updated=addApplicationReviewerNote(target,principal,body,crypto.randomUUID(),new Date().toISOString()); setApplications(current=>current.map(item=>item.id===id?updated:item)); },
    resubmit(evidence) { const updated=reviseApplication(activeApplication, principal, evidence); if(updated.id==="demo-application")setApplication(updated); setApplications(current=>current.map(item=>item.id===updated.id?updated:item)); },
    withdraw() { const updated=withdrawApplication(activeApplication, principal); if(updated.id==="demo-application")setApplication(updated); setApplications(current=>current.map(item=>item.id===updated.id?updated:item)); },
    changeMembership(action, reason) { const result=changeTeamMembership(membership,principal,action,reason);setMembership(result.membership);setMembershipAudits(current=>[result.audit,...current]);void notifications.add({id:crypto.randomUUID(),memberId:membership.memberId,kind:"system",title:"تحديث حالة عضوية فريق M4F",body:reason,createdAt:new Date().toISOString(),readAt:null}); },
    changeTeamCapability(capability, action, reason) { const result=changeTeamCapability(membership,principal,capability,action,reason);setMembership(result.membership);setMembershipAudits(current=>[result.audit,...current]);void notifications.add({id:crypto.randomUUID(),memberId:membership.memberId,kind:"system",title:"تحديث صلاحيات فريق M4F",body:reason,createdAt:new Date().toISOString(),readAt:null}); },
  }), [scenario, principal, application, activeApplication, applications, visibleApplications, guide, reports, moderationDecisions, membership, membershipAudits, teamOnboardedMemberIds, moderationRepository, onboarding, socialPosts, topics, notifications, guideRequests, coachingRequests, storeRepository, memberProfiles]);
  return <WorkflowContext.Provider value={value}>{children}</WorkflowContext.Provider>;
}
export function useDemoWorkflows() {
  const value = useContext(WorkflowContext);
  if (!value) throw new Error("DemoWorkflowProvider is missing");
  return value;
}
