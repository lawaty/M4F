import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

import type { StoreProduct } from "@/platform/data/contracts";
import { StoreCatalogue } from "./store-catalogue";

const products: StoreProduct[] = [
  { id: "diamonds", name: "Diamonds", description: "Game top-up", priceLabel: "Quote required", category: "Top-up" },
];

describe("Store catalogue presentation [US-I04]", () => {
  it("renders products and keeps selection as an explicit parent action", () => {
    const html = renderToStaticMarkup(createElement(StoreCatalogue, {
      items: products,
      error: false,
      onRetry: vi.fn(),
      onSelect: vi.fn(),
    }));
    expect(html).toContain("Diamonds");
    expect(html).toContain("Quote required");
    expect(html).toContain("عرض المنتج");
  });

  it("renders loading, failure, and empty states distinctly", () => {
    const loading = renderToStaticMarkup(createElement(StoreCatalogue, { items: null, error: false, onRetry: vi.fn(), onSelect: vi.fn() }));
    const failed = renderToStaticMarkup(createElement(StoreCatalogue, { items: null, error: true, onRetry: vi.fn(), onSelect: vi.fn() }));
    const empty = renderToStaticMarkup(createElement(StoreCatalogue, { items: [], error: false, onRetry: vi.fn(), onSelect: vi.fn() }));
    expect(loading).toContain("جاري تحميل المنتجات");
    expect(failed).toContain("تعذر تحميل الكتالوج");
    expect(empty).toContain("لا توجد منتجات متاحة");
  });
});
