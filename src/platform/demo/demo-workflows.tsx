"use client";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { applicantApplicationView, type TeamApplication } from "@/modules/team/domain/application";
import { can, requireCapability, type Principal, type TeamCapability } from "@/modules/team/domain/capabilities";
import type { MembershipAudit, TeamMembership } from "@/modules/team/domain/membership";
import type { OnboardingRepository } from "@/modules/identity/application/onboarding-repository";
import type { SocialPostRepository } from "@/modules/community/application/social-post-repository";
import { publishGuide, retireGuide, reviewGuide, saveGuideDraft as persistGuideDraft, submitGuide, type Guide } from "@/modules/knowledge/domain/guide";
import { submitContentReport, type ContentReport, type ModerationDecision } from "@/modules/community/domain/moderation";
import type { TopicRepository } from "@/modules/discovery/application/topic-repository";
import type { GuideRequestRepository } from "@/modules/knowledge/application/guide-request-repository";
import type { CoachingRequestRepository } from "@/modules/coaching/application/coaching-request-repository";
import type { StoreRepository } from "@/modules/store/application/store-repository";
import type { NotificationRepository } from "@/modules/notifications/application/notification-repository";
import type { MemberProfileRepository } from "@/modules/identity/application/member-profile-repository";
export { type DemoScenario } from "./demo-scenarios";
import { createDemoRepositories } from "./demo-repositories";
import { demoScenarios, type DemoScenario } from "./demo-scenarios";
import { useTeamWorkflowPersistence } from "./use-team-workflow-persistence";
import { useGuideWorkflowPersistence } from "./use-guide-workflow-persistence";
import { useModerationWorkflowPersistence } from "./use-moderation-workflow-persistence";
import { useTeamWorkflowActions } from "@/modules/team/ui/use-team-workflow-actions";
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
  const [repositories] = useState(() => createDemoRepositories());
  useEffect(() => { const sync = () => setScenario(repositories.session.hasActiveSession() ? "member" : "visitor"); sync(); window.addEventListener("m4f:session-changed", sync); return () => window.removeEventListener("m4f:session-changed", sync); }, [repositories.session]);
  const [application, setApplication] = useState<TeamApplication>({ id: "demo-application", applicantId: "demo-member", evidence: [], status: "draft" });
  const [applications, setApplications] = useState<TeamApplication[]>([
    { id: "demo-application", applicantId: "demo-member", evidence: [], status: "draft" },
    { id: "demo-application-2", applicantId: "demo-applicant-02", evidence: ["تحليل مباراة Ranked مع شرح القرارات", "مساهمات في نقاشات الـ Macro"], status: "pending", history: [{ action: "submitted", actorId: "demo-applicant-02", createdAt: "2026-12-08T12:00:00.000Z" }] },
    { id: "demo-application-3", applicantId: "demo-applicant-03", evidence: ["مجموعة أدلة تعليمية", "مراجعات لمحتوى لاعبين جدد"], status: "pending", history: [{ action: "submitted", actorId: "demo-applicant-03", createdAt: "2026-12-10T09:30:00.000Z" }] },
  ]);
  const [guide, setGuide] = useState<Guide>({ id: "demo-guide", authorId: "demo-expert", title: "", body: "", status: "draft", revision: 0 });
  const moderationRepository = repositories.moderation;
  const [reports, setReports] = useState<ContentReport[]>(() => moderationRepository.list());
  const [moderationDecisions, setModerationDecisions] = useState<ModerationDecision[]>(() => moderationRepository.listDecisions());
  const [membership, setMembership] = useState<TeamMembership>({ memberId: "demo-expert", status: "active", capabilities: ["guide:author"], contributionHistoryRetained: true });
  const [membershipAudits, setMembershipAudits] = useState<MembershipAudit[]>([]);
  const [teamOnboardedMemberIds, setTeamOnboardedMemberIds] = useState<string[]>([]);
  const onboarding = repositories.onboarding;
  const socialPosts = repositories.socialPosts;
  const topics = repositories.topics;
  const notifications = repositories.notifications;
  const guideRequests = repositories.guideRequests;
  const coachingRequests = repositories.coachingRequests;
  const storeRepository = repositories.storeRepository;
  const memberProfiles = repositories.memberProfiles;

  useTeamWorkflowPersistence(repositories.teamWorkflows, {
    hydrated,
    application,
    setApplication,
    applications,
    setApplications,
    membership,
    setMembership,
    membershipAudits,
    setMembershipAudits,
    teamOnboardedMemberIds,
    setTeamOnboardedMemberIds,
  });
  useGuideWorkflowPersistence(
    repositories.guideWorkflows,
    guide,
    setGuide,
    hydrated,
  );
  useModerationWorkflowPersistence(
    repositories.moderationWorkflows,
    moderationRepository,
    reports,
    setReports,
    moderationDecisions,
    setModerationDecisions,
    hydrated,
  );
  useEffect(() => {
    setHydrated(true);
  }, [setHydrated]);
  const principal = useMemo<Principal>(() => { const base=scenarios[scenario]; if(base.memberId===membership.memberId){if(!hydrated)return {...base,teamMember:false,capabilities:[]};return membership.status==="active"?{...base,teamMember:true,capabilities:membership.capabilities}:{...base,teamMember:false,capabilities:[]};} if(teamOnboardedMemberIds.includes(base.memberId))return {...base,teamMember:true,capabilities:[]};return base; },[scenario,membership,hydrated,teamOnboardedMemberIds]);
  const activeApplication = applications.find(item => item.applicantId === principal.memberId) || application;
  const visibleApplications = can(principal,"application:review") ? applications : applications.filter(item=>item.applicantId===principal.memberId).map(applicantApplicationView);
  const teamActions = useTeamWorkflowActions({
    principal,
    activeApplication,
    applications,
    setApplication,
    setApplications,
    membership,
    setMembership,
    setMembershipAudits,
    setTeamOnboardedMemberIds,
    notifications,
  });
  const value = useMemo<WorkflowContextValue>(() => ({
    scenario, principal, selectScenario: setScenario, application: can(principal,"application:review")?activeApplication:applicantApplicationView(activeApplication), applications: visibleApplications, guide, reports, moderationDecisions, membership, membershipAudits, teamOnboardedMemberIds, onboarding, socialPosts, topics, notifications, guideRequests, coachingRequests, storeRepository, memberProfiles,
    ...teamActions,
    moderate(reportId, action, reason) { const report=moderationRepository.list().find(item=>item.id===reportId); const result=moderationRepository.decide(reportId, principal, action, reason, new Date().toISOString()); setReports(moderationRepository.list()); setModerationDecisions(moderationRepository.listDecisions()); if(action==="remove"&&report){memberProfiles.hideContent(report.targetId);} if(report) void notifications.add({id:crypto.randomUUID(),memberId:report.reporterId,kind:"system",title:"تمت مراجعة بلاغك",body:result.decision.reason,createdAt:new Date().toISOString(),readAt:null}); if(report?.authorId&&action!=="dismiss")void notifications.add({id:crypto.randomUUID(),memberId:report.authorId,kind:"system",title:action==="remove"?"تمت إزالة محتوى بعد مراجعته":"تمت مراجعة محتواك",body:result.decision.reason,createdAt:new Date().toISOString(),readAt:null}); },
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
  }), [scenario, principal, application, activeApplication, applications, visibleApplications, guide, reports, moderationDecisions, membership, membershipAudits, teamOnboardedMemberIds, moderationRepository, onboarding, socialPosts, topics, notifications, guideRequests, coachingRequests, storeRepository, memberProfiles, teamActions]);
  return <WorkflowContext.Provider value={value}>{children}</WorkflowContext.Provider>;
}
export function useDemoWorkflows() {
  const value = useContext(WorkflowContext);
  if (!value) throw new Error("DemoWorkflowProvider is missing");
  return value;
}
