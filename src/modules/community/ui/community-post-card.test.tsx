import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import type { CommunityFeedItem } from "@/platform/data/contracts";
import type { Principal } from "@/modules/team/domain/capabilities";
import { CommunityPostCard } from "./community-post-card";
import { MockApplicationProvider } from "@/platform/mock/application-provider";

const item: CommunityFeedItem = {
  id: "p1",
  intent: "question",
  contentType: "gameplay",
  title: "Jungle rotation",
  excerpt: "Should I trade Turtle for lane pressure?",
  author: {
    id: "another-player",
    displayName: "Another player",
    handle: "@another",
    avatarInitials: "A",
    membershipLabel: "عضو المجتمع",
  },
  topic: "Jungle",
  publishedAt: "الآن",
  responseCount: 2,
  likesCount: 3,
};

function render(principal: Principal) {
  return renderToStaticMarkup(createElement(MockApplicationProvider, null, createElement(CommunityPostCard, {
    item,
    principal,
    following: [],
    liked: [],
    saved: [],
    comments: [],
    editing: false,
    editDraft: "",
    commenting: false,
    commentDraft: "",
    failedMedia: false,
    onFollow: vi.fn(),
    onEdit: vi.fn(),
    onDelete: vi.fn(),
    onEditDraftChange: vi.fn(),
    onSaveEdit: vi.fn(),
    onCancelEdit: vi.fn(),
    onMediaError: vi.fn(),
    onLike: vi.fn(),
    onCommentToggle: vi.fn(),
    onSaveToggle: vi.fn(),
    onShare: vi.fn(),
    onCommentDraftChange: vi.fn(),
    onAddComment: vi.fn(),
  })));
}

describe("community feed interaction gates", () => {
  it("[US-A01, US-C05, US-C06, US-C07] sends visitors through sign-in with the post destination preserved", () => {
    const html = render({
      memberId: "visitor",
      authenticated: false,
      teamMember: false,
      capabilities: [],
    });

    expect(html).toContain('href="/login?next=%2Fposts%2Fp1"');
    expect(html).toContain("سجّل الدخول للتعليق");
    expect(html).toContain("سجّل الدخول للحفظ");
    expect(html).not.toContain("إعجاب · 3</button>");
  });

  it("[US-C05, US-C06, US-C07] asks unverified members to verify before interacting", () => {
    const html = render({
      memberId: "unverified",
      authenticated: true,
      verified: false,
      teamMember: false,
      capabilities: [],
    });

    expect(html).toContain('href="/verify?next=%2Fposts%2Fp1"');
    expect(html).toContain("تأكيد الحساب للتعليق");
    expect(html).toContain("تأكيد الحساب للحفظ");
  });

  it("[US-C05, US-C06, US-C07] exposes working interaction controls to verified members", () => {
    const html = render({
      memberId: "member",
      authenticated: true,
      teamMember: false,
      capabilities: [],
    });

    expect(html).toContain("إعجاب · 3");
    expect(html).toContain("تعليق · 2");
    expect(html).toContain("☆ حفظ");
    expect(html).not.toContain("سجّل الدخول");
  });
});
