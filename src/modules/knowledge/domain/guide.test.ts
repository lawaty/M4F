import { describe, expect, it } from "vitest";
import { publishGuide, retireGuide, reviewGuide, submitGuide, type Guide } from "./guide";
import type { Principal } from "../../team/domain/capabilities";
const draft: Guide = { id: "g", authorId: "author", status: "draft", revision: 0, title: "Jungle", body: "Guide body" };
const reviewer: Principal = { memberId: "reviewer", authenticated: true, teamMember: true, capabilities: ["guide:review"] };
const publisher: Principal = { memberId: "publisher", authenticated: true, teamMember: true, capabilities: ["guide:publish"] };
describe("official guide governance [US-F02, US-F03, US-F04]", () => {
  it("requires complete draft content", () => expect(() => submitGuide({ ...draft, body: " " })).toThrow("guide_content_required"));
  it("blocks author self-review and requires reviewer capability", () => {
    const submitted = submitGuide(draft);
    expect(() => reviewGuide(submitted, { ...reviewer, memberId: "author" }, "approve", "ok")).toThrow("self_review_not_allowed");
    expect(() => reviewGuide(submitted, { ...reviewer, capabilities: [] }, "approve", "ok")).toThrow("permission_denied");
  });
  it("requires approval before publication and preserves retirement state", () => {
    const approved = reviewGuide(submitGuide(draft), reviewer, "approve", "Quality checked");
    const published = publishGuide(approved, publisher);
    expect(published.status).toBe("published");
    expect(retireGuide(published, publisher).status).toBe("retired");
  });
});
