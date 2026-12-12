import { describe, expect, it } from "vitest";

import { createDemoProviders } from "./demo-providers";

describe("demo data provider scenarios", () => {
  it("[US-A03] mounts populated deterministic fixtures by default", async () => {
    const providers = createDemoProviders();

    expect((await providers.community.feed()).length).toBeGreaterThan(0);
    expect((await providers.guides.publishedGuides()).length).toBeGreaterThan(0);
    expect((await providers.coaching.offerings()).length).toBeGreaterThan(0);
    expect((await providers.store.catalogue()).length).toBeGreaterThan(0);
    expect((await providers.team.contributionPaths()).length).toBeGreaterThan(0);
    expect(await providers.identity.currentMember()).not.toBeNull();
  });

  it("[US-A03] can produce a genuine first-use empty state", async () => {
    const providers = createDemoProviders({ community: "empty", guides: "empty", identity: "empty" });

    await expect(providers.community.feed()).resolves.toEqual([]);
    await expect(providers.guides.publishedGuides()).resolves.toEqual([]);
    await expect(providers.identity.currentMember()).resolves.toBeNull();
  });

  it("[US-A03] can produce partial directory and catalogue responses", async () => {
    const providers = createDemoProviders({ identity: "partial", store: "partial" });

    const members = await providers.identity.directory();
    const products = await providers.store.catalogue();

    expect(members.length).toBeGreaterThan(0);
    expect(members.length).toBeLessThan(7);
    expect(products).toHaveLength(2);
  });

  it("[US-A03] preserves adapter failures instead of converting them into empty data", async () => {
    const providers = createDemoProviders({ community: "error", benefits: "denied" });

    await expect(providers.community.feed()).rejects.toThrow("demo_adapter_unavailable");
    await expect(providers.benefits.summary()).rejects.toThrow("demo_adapter_access_denied");
  });

  it("[US-A03] supports delayed responses for loading-state journeys", async () => {
    const providers = createDemoProviders({ guides: "delayed" });
    const startedAt = Date.now();

    const guides = await providers.guides.publishedGuides();

    expect(Date.now() - startedAt).toBeGreaterThanOrEqual(300);
    expect(guides.length).toBeGreaterThan(0);
  });

  it("[US-I01] keeps benefits explicitly unconfigured rather than inventing entitlements", async () => {
    const providers = createDemoProviders();
    const benefits = await providers.benefits.summary();

    expect(benefits.length).toBeGreaterThan(0);
    expect(benefits.every((benefit) => benefit.availability === "not_configured")).toBe(true);
  });
});
