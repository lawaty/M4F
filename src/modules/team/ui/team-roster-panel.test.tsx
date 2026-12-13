import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import type { TeamMembership } from "../domain/membership";
import { TeamRosterPanel } from "./team-roster-panel";

const activeMember: TeamMembership = {
  memberId: "guide-author",
  status: "active",
  capabilities: ["guide:author"],
  contributionHistoryRetained: true,
};

const baseProps = {
  roster: [activeMember],
  rosterAudits: [],
  rosterReady: true,
  selectedMemberId: activeMember.memberId,
  onSelectedMemberChange: vi.fn(),
  membershipReason: "",
  onMembershipReasonChange: vi.fn(),
  selectedCapability: "guide:author" as const,
  onCapabilityChange: vi.fn(),
  newMemberId: "",
  onNewMemberIdChange: vi.fn(),
  onMembershipChange: vi.fn(),
  onCapabilityChangeAction: vi.fn(),
  onAddMember: vi.fn(),
};

describe("team roster governance panel", () => {
  it("[US-G03, US-G04] shows only the selected member's explicit capabilities", () => {
    const html = renderToStaticMarkup(createElement(TeamRosterPanel, baseProps));

    expect(html).toContain("guide-author");
    expect(html).toContain("guide:author");
    expect(html).not.toContain("content:moderate");
    expect(html).not.toContain("store:manage");
    expect(html).toContain("سبب التغيير (مطلوب)");
    expect(html).toContain("سجل التدقيق");
  });

  it("[US-G03, US-G04] blocks privileged mutations until a reason is supplied", () => {
    const html = renderToStaticMarkup(createElement(TeamRosterPanel, baseProps));

    expect(html.match(/disabled=""/g)?.length).toBeGreaterThanOrEqual(4);
  });

  it("[US-G03, US-G04] enables active-member governance after a reason is supplied", () => {
    const html = renderToStaticMarkup(createElement(TeamRosterPanel, {
      ...baseProps,
      membershipReason: "Approved governance change",
    }));

    expect(html.match(/disabled=""/g)?.length).toBe(1);
    expect(html).toContain("منح الصلاحية");
    expect(html).toContain("سحب الصلاحية");
  });

  it("[US-G03, US-G04] keeps suspended membership actions explicit", () => {
    const suspended: TeamMembership = { ...activeMember, status: "suspended" };
    const html = renderToStaticMarkup(createElement(TeamRosterPanel, {
      ...baseProps,
      roster: [suspended],
    }));

    expect(html).toContain("معلّق");
    expect(html).toContain("إعادة التفعيل");
    expect(html).toContain("إنهاء العضوية");
  });
});
