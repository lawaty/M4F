"use client";

import type { StoreProduct } from "@/platform/data/contracts";
import { WorkspaceSkeleton } from "@/platform/ui/workspace-skeleton";
import { WorkspaceError } from "@/platform/ui/workspace-error";

interface StoreCatalogueProps {
  items: StoreProduct[] | null;
  error: boolean;
  onRetry(): void;
  onSelect(item: StoreProduct): void;
}

export function StoreCatalogue(props: StoreCatalogueProps) {
  if (props.items === null) return <WorkspaceSkeleton label="جاري تحميل المنتجات..." />;
  if (props.error) return <WorkspaceError message="تعذر تحميل الكتالوج." onRetry={props.onRetry} />;
  if (props.items.length === 0) return <div className="workspace-empty">لا توجد منتجات متاحة حالياً.</div>;
  return (
    <div className="workspace-product-grid">
      {props.items.map(item => (
        <article className="workspace-product" key={item.id}>
          <div className="workspace-product-art">◇</div>
          <span className="workspace-muted">{item.category}</span>
          <h3>{item.name}</h3>
          <p>{item.description}</p>
          <span className="workspace-muted">{item.priceLabel}</span>
          <div style={{ marginTop: 12 }}>
            <button className="workspace-button" onClick={() => props.onSelect(item)}>عرض المنتج</button>
          </div>
        </article>
      ))}
    </div>
  );
}
