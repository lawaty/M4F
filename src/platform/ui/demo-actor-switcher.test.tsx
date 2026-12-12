import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import { TeamWorkflowContext, type TeamDemoWorkflowShape } from "@/platform/demo/demo-workflow-contexts";
import { DemoActorSwitcher } from "./demo-actor-switcher";

describe("shared demo actor switcher", () => {
  it("[US-A02, US-A03, US-G06] exposes all journey personas from the shared shell", () => {
    const value = {
      scenario: "visitor",
      selectScenario: vi.fn(),
    } as unknown as TeamDemoWorkflowShape;
    const html = renderToStaticMarkup(
      createElement(
        TeamWorkflowContext.Provider,
        { value },
        createElement(DemoActorSwitcher),
      ),
    );

    for (const actor of [
      "visitor",
      "unverified",
      "member",
      "team-member",
      "guide-author",
      "application-reviewer",
      "applicant-02",
      "applicant-03",
      "guide-reviewer",
      "guide-publisher",
      "reputation-reviewer",
      "moderator",
      "coach",
      "store-manager",
      "administrator",
    ]) {
      expect(html).toContain(`value="${actor}"`);
    }
    expect(html).toContain('aria-label="تغيير شخصية العرض التجريبي"');
  });
});
