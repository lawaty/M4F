import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { useM4FData } from "@/platform/data/provider-context";
import { useCommunityWorkflows, useIdentityWorkflows } from "@/platform/application/workflow-contexts";
import { createMockProviders } from "@/platform/data/mock-providers";
import type { BrowserStorage } from "@/platform/data/storage";
import { MockApplicationHarness } from "./mock-application-harness";
import { createMockRepositories } from "./mock-repositories";

function createMemoryStorage(): BrowserStorage {
  const values = new Map<string, string>();
  return {
    get: key => values.get(key) ?? null,
    set: (key, value) => { values.set(key, value); },
    remove: key => { values.delete(key); },
    keys: (prefix = "") => [...values.keys()].filter(key => key.startsWith(prefix)),
    removeByPrefix: prefix => {
      for (const key of [...values.keys()]) if (key.startsWith(prefix)) values.delete(key);
    },
  };
}

function CompositionProbe() {
  const data = useM4FData();
  const community = useCommunityWorkflows();
  const identity = useIdentityWorkflows();
  return createElement("output", {
    "data-storage": data.storage ? "injected" : "missing",
    "data-principal": community.principal.memberId,
    "data-social-posts": community.socialPosts ? "injected" : "missing",
    "data-onboarding": identity.onboarding ? "injected" : "missing",
  }, "application-mounted");
}

describe("mock application composition root", () => {
  it("composes routes with independently injectable data and workflow adapters", () => {
    const storage = createMemoryStorage();
    const html = renderToStaticMarkup(createElement(
      MockApplicationHarness,
      {
        dataProviders: createMockProviders({}, storage),
        repositories: createMockRepositories(storage),
      },
      createElement(CompositionProbe),
    ));

    expect(html).toContain("application-mounted");
    expect(html).toContain('data-storage="injected"');
    expect(html).toContain('data-social-posts="injected"');
    expect(html).toContain('data-onboarding="injected"');
    expect(html).toContain('data-principal="visitor"');
  });
});