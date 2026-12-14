import { describe, expect, it } from "vitest";
import type { BrowserStorage } from "@/platform/data/storage";
import { BrowserCommunityInteractionRepository } from "./browser-community-interaction-repository";
import { BrowserContentVisibilityRepository } from "./browser-content-visibility-repository";
import { BrowserMemberFollowRepository } from "./browser-member-follow-repository";
import { BrowserDiscoveryPreferencesRepository } from "@/modules/discovery/infrastructure/browser-discovery-preferences-repository";

function memoryStorage(): BrowserStorage {
  const values = new Map<string, string>();
  return {
    get: key => values.get(key) ?? null,
    set: (key, value) => { values.set(key, value); },
    remove: key => { values.delete(key); },
    keys: (prefix = "") => [...values.keys()].filter(key => key.startsWith(prefix)),
    removeByPrefix: prefix => { for (const key of [...values.keys()]) if (key.startsWith(prefix)) values.delete(key); },
  };
}

describe("browser community preference repositories", () => {
  it("distinguishes absent interaction state from malformed state", () => {
    const storage = memoryStorage();
    const repository = new BrowserCommunityInteractionRepository(storage);
    expect(repository.ownPosts()).toEqual([]);
    expect(repository.comments()).toEqual({});
    storage.set("m4f:community:posts:v2", "{}");
    expect(() => repository.ownPosts()).toThrow("community_posts_storage_corrupt");
  });

  it("preserves legacy string comments while rejecting malformed comment collections", () => {
    const storage = memoryStorage();
    const repository = new BrowserCommunityInteractionRepository(storage);
    storage.set("m4f:community:comments:v1", JSON.stringify({ post: ["legacy comment"] }));
    expect(repository.commentsForPost("post")[0].body).toBe("legacy comment");
    storage.set("m4f:community:comments:v1", JSON.stringify({ post: "not-an-array" }));
    expect(() => repository.comments()).toThrow("community_comments_storage_corrupt");
  });

  it("rejects malformed workflow snapshots instead of overwriting them", () => {
    const storage = memoryStorage();
    const repository = new BrowserCommunityInteractionRepository(storage);
    storage.set("m4f:community:workflows:v1", "[]");
    expect(() => repository.workflow("post")).toThrow("community_workflow_storage_corrupt");
    expect(() => repository.saveWorkflow("post", {})).toThrow("community_workflow_storage_corrupt");
  });

  it("surfaces invalid hidden-content state and failed writes", () => {
    const storage = memoryStorage();
    const repository = new BrowserContentVisibilityRepository(storage);
    storage.set("m4f:moderation:hidden-content:v1", "{}");
    expect(() => repository.hiddenContentIds()).toThrow("content_visibility_storage_corrupt");
    storage.remove("m4f:moderation:hidden-content:v1");
    const blocked = { ...storage, set: () => { throw new Error("quota_exceeded"); } };
    expect(() => new BrowserContentVisibilityRepository(blocked).hideContent("post")).toThrow("quota_exceeded");
  });

  it("surfaces malformed member-follow and topic-follow data", () => {
    const storage = memoryStorage();
    storage.set("m4f:community:following:member:v1", "{}");
    expect(() => new BrowserMemberFollowRepository(storage).following("member")).toThrow("member_follow_storage_corrupt");
    storage.set("m4f:community:following-topics:member:v1", "null");
    expect(() => new BrowserDiscoveryPreferencesRepository(storage).followedTopicIds("member")).toThrow("discovery_preferences_storage_corrupt");
  });

  it("surfaces inaccessible browser storage", () => {
    const blocked = { ...memoryStorage(), assertAvailable: () => { throw new Error("storage_blocked"); } };
    expect(() => new BrowserCommunityInteractionRepository(blocked).ownPosts()).toThrow("storage_blocked");
    expect(() => new BrowserContentVisibilityRepository(blocked).hiddenContentIds()).toThrow("storage_blocked");
    expect(() => new BrowserMemberFollowRepository(blocked).following("member")).toThrow("storage_blocked");
    expect(() => new BrowserDiscoveryPreferencesRepository(blocked).followedTopicIds("member")).toThrow("storage_blocked");
  });
});
