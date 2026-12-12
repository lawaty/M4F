"use client";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { decideApplication, reviseApplication, submitApplication, withdrawApplication, type TeamApplication } from "@/modules/team/domain/application";
import { requireCapability } from "@/modules/team/domain/capabilities";
import type { Principal } from "@/modules/team/domain/capabilities";
import { DemoOnboardingRepository } from "@/modules/identity/infrastructure/demo-onboarding-repository";
import { DemoSocialPostRepository } from "@/modules/community/infrastructure/demo-social-post-repository";
import type { OnboardingRepository } from "@/modules/identity/application/onboarding-repository";
import type { SocialPostRepository } from "@/modules/community/application/social-post-repository";
import { publishGuide, retireGuide, reviewGuide, submitGuide, type Guide } from "@/modules/knowledge/domain/guide";
import { createReport, submitContentReport, type ContentReport, type ModerationDecision } from "@/modules/community/domain/moderation";
import { DemoModerationRepository } from "@/modules/community/infrastructure/demo-moderation-repository";
import { DemoTopicRepository } from "@/modules/discovery/infrastructure/demo-topic-repository";
import type { TopicRepository } from "@/modules/discovery/application/topic-repository";
import { DemoNotificationRepository } from "@/modules/notifications/infrastructure/demo-notification-repository";
import type { NotificationRepository } from "@/modules/notifications/application/notification-repository";
export type DemoScenario = "visitor" | "unverified" | "member" | "team-member" | "guide-author" | "application-reviewer" | "guide-reviewer" | "guide-publisher" | "reputation-reviewer" | "moderator" | "coach" | "store-manager" | "administrator";
const scenarios: Record<DemoScenario, Principal> = {
  visitor: { memberId: "visitor", authenticated: false, teamMember: false, capabilities: [] },
  unverified: { memberId: "unverified-member", authenticated: true, verified: false, teamMember: false, capabilities: [] },
  member: { memberId: "demo-member", authenticated: true, teamMember: false, capabilities: [] },
  "team-member": { memberId: "demo-team-member", authenticated: true, teamMember: true, capabilities: [] },
  "guide-author": { memberId: "demo-author", authenticated: true, teamMember: true, capabilities: ["guide:author"] },
  "application-reviewer": { memberId: "demo-reviewer", authenticated: true, teamMember: true, capabilities: ["application:review"] },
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
  application: TeamApplication; guide: Guide; reports: ContentReport[]; moderationDecisions: ModerationDecision[]; moderate(reportId: string, action: "dismiss" | "remove" | "warn", reason: string): void; onboarding: OnboardingRepository; socialPosts: SocialPostRepository; topics: TopicRepository; notifications: NotificationRepository; submit(evidence: string[]): void; submitGuideDraft(title: string, body: string): void; reviewGuideDraft(decision: "approve" | "request_changes", reason: string): void; publishApprovedGuide(): void; retirePublishedGuide(): void;
  decide(decision: "approve" | "reject" | "request_information", reason: string): void;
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
  const [guide, setGuide] = useState<Guide>({ id: "demo-guide", authorId: "demo-author", title: "", body: "", status: "draft", revision: 0 });
  const [moderationRepository] = useState(() => new DemoModerationRepository([createReport({ id: "demo-report", reporterId: "demo-member", targetId: "sample-post", reason: "بلاغ تجريبي: محتوى يحتاج مراجعة بشرية" })]));
  const [reports, setReports] = useState<ContentReport[]>(() => moderationRepository.list());
  const [moderationDecisions, setModerationDecisions] = useState<ModerationDecision[]>(() => moderationRepository.listDecisions());
  const [onboarding] = useState(() => new DemoOnboardingRepository());
  const [socialPosts] = useState(() => new DemoSocialPostRepository());
  const [topics] = useState(() => new DemoTopicRepository());
  const [notifications] = useState(() => new DemoNotificationRepository());

  useEffect(() => {
    try {
      const raw = localStorage.getItem("m4f:team-workflows:v1");
      if (raw) {
        const saved = JSON.parse(raw) as {
          application?: TeamApplication;
          guide?: Guide;
          reports?: ContentReport[];
          moderationDecisions?: ModerationDecision[];
        };
        if (saved.application?.id === "demo-application") setApplication(saved.application);
        if (saved.guide?.id === "demo-guide") setGuide(saved.guide);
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
        application, guide, reports, moderationDecisions
      }));
    } catch {
      // Demo persistence is best-effort; domain state remains usable in memory.
    }
  }, [hydrated, application, guide, reports, moderationDecisions]);
  const value = useMemo<WorkflowContextValue>(() => ({
    scenario, principal: scenarios[scenario], selectScenario: setScenario, application, guide, reports, moderationDecisions, onboarding, socialPosts, topics, notifications,
    moderate(reportId, action, reason) { const report=moderationRepository.list().find(item=>item.id===reportId); const result=moderationRepository.decide(reportId, scenarios[scenario], action, reason, new Date().toISOString()); setReports(moderationRepository.list()); setModerationDecisions(moderationRepository.listDecisions()); if(action==="remove"&&report){try{const hidden=JSON.parse(localStorage.getItem("m4f:moderation:hidden-content:v1")||"[]") as string[];if(!hidden.includes(report.targetId))localStorage.setItem("m4f:moderation:hidden-content:v1",JSON.stringify([...hidden,report.targetId]));}catch{}} if(report) void notifications.add({id:crypto.randomUUID(),memberId:report.reporterId,kind:"system",title:"تمت مراجعة بلاغك",body:result.decision.reason,createdAt:new Date().toISOString(),readAt:null}); if(report?.authorId&&action!=="dismiss")void notifications.add({id:crypto.randomUUID(),memberId:report.authorId,kind:"system",title:action==="remove"?"تمت إزالة محتوى بعد مراجعته":"تمت مراجعة محتواك",body:result.decision.reason,createdAt:new Date().toISOString(),readAt:null}); },
    submitReport(targetId, authorId, reason) {
      const reporter = scenarios[scenario];
      moderationRepository.add(submitContentReport({ id: crypto.randomUUID(), reporter, authorId, targetId, reason }));
      setReports(moderationRepository.list());
    },
    submitGuideDraft(title, body) { requireCapability(scenarios[scenario], "guide:author"); setGuide(submitGuide({ ...guide, title, body, authorId: scenarios[scenario].memberId }, new Date().toISOString())); },
    reviewGuideDraft(decision, reason) { const updated=reviewGuide(guide, scenarios[scenario], decision, reason); setGuide(updated); void notifications.add({id:crypto.randomUUID(),memberId:guide.authorId,kind:"guide_update",title:decision==="approve"?"تم اعتماد دليلك":"تحتاج مسودتك إلى تعديلات",body:updated.reviewReason||"",createdAt:new Date().toISOString(),readAt:null}); },
    publishApprovedGuide() { const published=publishGuide(guide, scenarios[scenario]); setGuide(published); void notifications.add({id:crypto.randomUUID(),memberId:guide.authorId,kind:"guide_update",title:"تم نشر دليلك الرسمي",body:guide.title,createdAt:new Date().toISOString(),readAt:null}); },
    retirePublishedGuide() { setGuide(retireGuide(guide, scenarios[scenario])); },
    submit(evidence) { if (!scenarios[scenario].authenticated || scenarios[scenario].verified === false) throw new Error("verified_member_required"); if (application.applicantId !== scenarios[scenario].memberId) throw new Error("application_owner_required"); setApplication(submitApplication({ ...application, evidence })); },
    decide(decision, reason) { const updated=decideApplication(application, scenarios[scenario], decision, reason); setApplication(updated); void notifications.add({id:crypto.randomUUID(),memberId:application.applicantId,kind:"team_application",title:"تحديث طلب الانضمام لفريق M4F",body:updated.decisionReason||"",createdAt:new Date().toISOString(),readAt:null}); },
    resubmit(evidence) { setApplication(reviseApplication(application, scenarios[scenario], evidence)); },
    withdraw() { setApplication(withdrawApplication(application, scenarios[scenario])); },
  }), [scenario, application, guide, reports, moderationDecisions, moderationRepository, onboarding, socialPosts, topics, notifications]);
  return <WorkflowContext.Provider value={value}>{children}</WorkflowContext.Provider>;
}
export function useDemoWorkflows() {
  const value = useContext(WorkflowContext);
  if (!value) throw new Error("DemoWorkflowProvider is missing");
  return value;
}
