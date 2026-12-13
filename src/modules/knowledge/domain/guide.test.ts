import { describe, expect, it } from "vitest";
import { publishGuide, retireGuide, reviewGuide, saveGuideDraft, submitGuide, createGuideRevisionDraft, type Guide } from "./guide";
import type { Principal } from "../../team/domain/capabilities";
const draft: Guide = { id: "g", authorId: "author", status: "draft", revision: 0, title: "Jungle", body: "Guide body" };
const reviewer: Principal = { memberId: "reviewer", authenticated: true, teamMember: true, capabilities: ["guide:review"] };
const publisher: Principal = { memberId: "publisher", authenticated: true, teamMember: true, capabilities: ["guide:publish"] };
const author: Principal = { memberId: "author", authenticated: true, teamMember: true, capabilities: ["guide:author"] };
describe("official guide governance [US-F02, US-F03, US-F04]", () => {
  it("saves an incomplete draft without submitting it and enforces author ownership", () => {
    const saved = saveGuideDraft(draft, author, "  Draft title  ", "");
    expect(saved).toMatchObject({ status: "draft", revision: 0, title: "Draft title", body: "" });
    expect(() => saveGuideDraft(draft, { ...author, memberId: "other" }, "Title", "Body")).toThrow("guide_owner_required");
    expect(() => saveGuideDraft(draft, { ...author, capabilities: [] }, "Title", "Body")).toThrow("permission_denied");
  });
  it("requires complete content before submission", () => expect(() => submitGuide({ ...draft, body: " " })).toThrow("guide_content_required"));
  it("blocks author self-review and requires reviewer capability", () => {
    const submitted = submitGuide(draft);
    expect(() => reviewGuide(submitted, { ...reviewer, memberId: "author" }, "approve", "ok")).toThrow("self_review_not_allowed");
    expect(() => reviewGuide(submitted, { ...reviewer, capabilities: [] }, "approve", "ok")).toThrow("permission_denied");
  });
  it("records each submitted revision without overwriting earlier content", () => {
    const first = submitGuide(draft, "2026-12-12T10:00:00Z");
    const changed = reviewGuide(first, reviewer, "request_changes", "Add examples");
    const revised = submitGuide({ ...changed, title: "Jungle v2", body: "Updated guide" }, "2026-12-13T10:00:00Z");
    expect(revised.revisions).toHaveLength(2);
    expect(revised.revisions?.[0]).toMatchObject({ revision: 1, title: "Jungle", submittedAt: "2026-12-12T10:00:00Z" });
    expect(revised.revisions?.[1]).toMatchObject({ revision: 2, title: "Jungle v2", submittedAt: "2026-12-13T10:00:00Z" });
  });
  it("creates a new draft revision without removing the currently published version", () => {
    const submitted = submitGuide(draft, "2026-12-13T10:00:00Z");
    const approved = reviewGuide(submitted, reviewer, "approve", "Ready.", "2026-12-13T10:01:00Z");
    const published = publishGuide(approved, publisher);
    const next = createGuideRevisionDraft(published, author, "guide-revision-2");
    expect(next).toMatchObject({ id: "guide-revision-2", supersedesId: published.id, status: "draft", revision: 1, title: published.title, body: published.body });
    expect(published.status).toBe("published");
    expect(() => createGuideRevisionDraft(draft, author, "invalid")).toThrow("published_guide_required");
  });
  it("records a final rejection and blocks publication", () => {
    const rejected = reviewGuide(submitGuide(draft), reviewer, "reject", "The evidence does not support publication.", "2026-12-13T10:00:00Z");
    expect(rejected).toMatchObject({ status: "rejected", reviewedBy: "reviewer", reviewedAt: "2026-12-13T10:00:00Z", reviewReason: "The evidence does not support publication." });
    expect(() => publishGuide(rejected, publisher)).toThrow("guide_approval_required");
  });
  it("preserves category, topics, and patch metadata in submitted revisions", () => {
    const prepared = saveGuideDraft(draft, author, "Jungle rotation", "Detailed body", {
      category: " Jungle ",
      topics: ["Macro", "Jungle", "Macro", " "],
      hero: " Ling ",
      role: " Jungle ",
      patchVersion: " 2.1.0 ",
    });
    const submitted = submitGuide(prepared, "2026-12-13T10:00:00Z");
    expect(submitted).toMatchObject({ category: "Jungle", topics: ["Macro", "Jungle"], hero: "Ling", role: "Jungle", patchVersion: "2.1.0" });
    expect(submitted.revisions?.[0]).toMatchObject({ category: "Jungle", topics: ["Macro", "Jungle"], hero: "Ling", role: "Jungle", patchVersion: "2.1.0" });
  });
  it("requires approval before publication and preserves retirement state", () => {
    const approved = reviewGuide(submitGuide(draft), reviewer, "approve", "Quality checked");
    const published = publishGuide(approved, publisher);
    expect(published.status).toBe("published");
    expect(retireGuide(published, publisher).status).toBe("retired");
  });
});
