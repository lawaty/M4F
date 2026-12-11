import type { Discussion } from "../domain/discussion";
import type { DiscussionRepository } from "../application/discussion-repository";

const STORAGE_KEY = "m4f.demo.community.discussions";

export const demoDiscussions: Discussion[] = [
  {
    id: "gold-lane-pressure",
    authorId: "demo-kairo",
    title: "إمتى تختار تلعب حول الـ Gold Lane؟",
    body: "الموضوع مش مجرد إن الـ Gold Lane هو مصدر الـ damage الأساسي. محتاجين نبص على الـ wave state، ومكان الـ Jungler، وهل عندنا فرصة نكسب الـ Turtle ولا لأ. إيه العلامات اللي بتخليكم تغيّروا أولوياتكم؟",
    category: "analysis",
    createdAt: "2026-12-12T14:00:00.000Z",
  },
  {
    id: "turtle-decisions",
    authorId: "demo-m7md",
    title: "إيه أكتر قرار بيضيع الـ Turtle في أول ٨ دقائق؟",
    body: "هل المشكلة غالباً في الـ vision، ولا rotation متأخر، ولا إن الفريق بيبدأ objective من غير ما يراجع الـ lanes؟ شاركونا مواقف حصلت معاكم.",
    category: "discussion",
    createdAt: "2026-12-12T12:00:00.000Z",
  },
  {
    id: "roam-rotation",
    authorId: "demo-nero",
    title: "أساسيات الـ Rotation للـ Roam",
    body: "دليل مختصر لفهم إمتى تسيب الـ lane وإزاي تربط تحركاتك بمعلومات الخريطة بدل ما تتحرك بشكل عشوائي.",
    category: "guide",
    createdAt: "2026-12-12T09:00:00.000Z",
  },
];

function hasBrowserStorage(): boolean {
  return typeof window !== "undefined" && Boolean(window.localStorage);
}

export class DemoDiscussionRepository implements DiscussionRepository {
  async list(): Promise<Discussion[]> {
    if (!hasBrowserStorage()) return [...demoDiscussions];

    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(demoDiscussions));
      return [...demoDiscussions];
    }

    try {
      const discussions = JSON.parse(stored) as Discussion[];
      return Array.isArray(discussions) ? discussions : [...demoDiscussions];
    } catch {
      return [...demoDiscussions];
    }
  }

  async findById(id: string): Promise<Discussion | null> {
    const discussions = await this.list();
    return discussions.find((discussion) => discussion.id === id) ?? null;
  }

  async save(discussion: Discussion): Promise<void> {
    const discussions = await this.list();
    const next = [discussion, ...discussions.filter((item) => item.id !== discussion.id)];

    if (hasBrowserStorage()) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    }
  }
}
