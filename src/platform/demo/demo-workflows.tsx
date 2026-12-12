"use client";
import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { decideApplication, submitApplication, type TeamApplication } from "@/modules/team/domain/application";
import type { Principal } from "@/modules/team/domain/capabilities";
import { DemoOnboardingRepository } from "@/modules/identity/infrastructure/demo-onboarding-repository";
import { DemoSocialPostRepository } from "@/modules/community/infrastructure/demo-social-post-repository";
import type { OnboardingRepository } from "@/modules/identity/application/onboarding-repository";
import type { SocialPostRepository } from "@/modules/community/application/social-post-repository";
export type DemoScenario = "visitor" | "unverified" | "member" | "team-member" | "guide-author" | "application-reviewer" | "guide-publisher" | "reputation-reviewer" | "moderator" | "administrator";
const scenarios: Record<DemoScenario, Principal> = {
  visitor: { memberId: "visitor", authenticated: false, teamMember: false, capabilities: [] },
  unverified: { memberId: "unverified-member", authenticated: true, teamMember: false, capabilities: [] },
  member: { memberId: "demo-member", authenticated: true, teamMember: false, capabilities: [] },
  "team-member": { memberId: "demo-team-member", authenticated: true, teamMember: true, capabilities: [] },
  "guide-author": { memberId: "demo-author", authenticated: true, teamMember: true, capabilities: ["guide:author"] },
  "application-reviewer": { memberId: "demo-reviewer", authenticated: true, teamMember: true, capabilities: ["application:review"] },
  "guide-publisher": { memberId: "demo-publisher", authenticated: true, teamMember: true, capabilities: ["guide:publish"] },
  "reputation-reviewer": { memberId: "demo-reputation-reviewer", authenticated: true, teamMember: true, capabilities: ["reputation:review"] },
  moderator: { memberId: "demo-moderator", authenticated: true, teamMember: true, capabilities: ["content:moderate"] },
  administrator: { memberId: "demo-admin", authenticated: true, teamMember: true, capabilities: ["application:review", "guide:author", "guide:review", "guide:publish", "reputation:review", "content:moderate", "team:manage"] },
};
type WorkflowContextValue = {
  scenario: DemoScenario; principal: Principal; selectScenario(value: DemoScenario): void;
  application: TeamApplication; onboarding: OnboardingRepository; socialPosts: SocialPostRepository; submit(evidence: string[]): void;
  decide(decision: "approve" | "reject" | "request_information", reason: string): void;
};
const WorkflowContext = createContext<WorkflowContextValue | null>(null);
export function DemoWorkflowProvider({ children }: { children: ReactNode }) {
  const [scenario, setScenario] = useState<DemoScenario>("member");
  const [application, setApplication] = useState<TeamApplication>({ id: "demo-application", applicantId: "demo-member", evidence: [], status: "draft" });
  const [onboarding] = useState(() => new DemoOnboardingRepository());
  const [socialPosts] = useState(() => new DemoSocialPostRepository());
  const value = useMemo<WorkflowContextValue>(() => ({
    scenario, principal: scenarios[scenario], selectScenario: setScenario, application, onboarding, socialPosts,
    submit(evidence) { setApplication(current => submitApplication({ ...current, evidence })); },
    decide(decision, reason) { setApplication(current => decideApplication(current, scenarios[scenario], decision, reason)); },
  }), [scenario, application, onboarding, socialPosts]);
  return <WorkflowContext.Provider value={value}>{children}</WorkflowContext.Provider>;
}
export function useDemoWorkflows() {
  const value = useContext(WorkflowContext);
  if (!value) throw new Error("DemoWorkflowProvider is missing");
  return value;
}
