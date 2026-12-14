import type { ModerationRepository } from "../application/moderation-repository";
import { decideReport, type ContentReport, type ModerationDecision } from "../domain/moderation";
import type { Principal } from "@/modules/team/domain/capabilities";

export class MockModerationRepository implements ModerationRepository {
  private reports: ContentReport[];
  private decisions: ModerationDecision[] = [];

  constructor(seed: ContentReport[] = [], decisions: ModerationDecision[] = []) {
    this.reports = seed.map(report => ({ ...report }));
    this.decisions = decisions.map(decision => ({ ...decision }));
  }

  restore(reports: ContentReport[], decisions: ModerationDecision[] = []): void {
    this.reports = reports.map(report => ({ ...report }));
    this.decisions = decisions.map(decision => ({ ...decision }));
  }

  list(): ContentReport[] {
    return this.reports.map(report => ({ ...report }));
  }

  listDecisions(): ModerationDecision[] {
    return this.decisions.map(decision => ({ ...decision }));
  }

  add(report: ContentReport): ContentReport {
    if (this.reports.some(existing => existing.id === report.id)) throw new Error("duplicate_report_id");
    if (report.status === "open" && this.reports.some(existing => existing.status === "open" && existing.reporterId === report.reporterId && existing.targetId === report.targetId)) throw new Error("duplicate_open_report");
    this.reports = [...this.reports, { ...report }];
    return { ...report };
  }

  decide(reportId: string, reviewer: Principal, action: ModerationDecision["action"], reason: string, createdAt: string): { report: ContentReport; decision: ModerationDecision } {
    const current = this.reports.find(report => report.id === reportId);
    if (!current) throw new Error("report_not_found");
    const result = decideReport(current, reviewer, action, reason, createdAt);
    this.reports = this.reports.map(report => report.id === reportId ? result.report : report);
    this.decisions = [...this.decisions, result.decision];
    return result;
  }
}
