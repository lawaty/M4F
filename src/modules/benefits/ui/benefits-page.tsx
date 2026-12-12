"use client";

import { useEffect, useState } from "react";

import type { BenefitSummary } from "@/platform/data/contracts";
import { useM4FData } from "@/platform/data/provider-context";
import { WorkspaceError } from "@/platform/ui/workspace-error";
import { WorkspaceSkeleton } from "@/platform/ui/workspace-skeleton";

export function BenefitsPage() {
  const { benefits } = useM4FData();
  const [items, setItems] = useState<BenefitSummary[] | null>(null);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let isActive = true;

    setError(false);
    setItems(null);

    benefits
      .summary()
      .then((result) => {
        if (isActive) {
          setItems(result);
        }
      })
      .catch(() => {
        if (isActive) {
          setError(true);
        }
      });

    return () => {
      isActive = false;
    };
  }, [benefits, retry]);

  return (
    <>
      <header className="workspace-page-header">
        <div>
          <span className="workspace-eyebrow">YOUR BENEFITS</span>
          <h1>مزاياك وتقدمك</h1>
          <p>مكان واحد لمراجعة المزايا التي تمنحها لك منظومة M4F.</p>
        </div>
      </header>

      <section className="workspace-feature">
        <h2>التقدم والمزايا منفصلان عن الخبرة وعضوية الفريق.</h2>
        <p>
          سيعرض هذا القسم مستوى المساهمة والاستحقاقات الفعلية بعد اعتماد قواعدها
          وربطها بمصدر البيانات.
        </p>
      </section>

      <div className="workspace-notice">
        قواعد التقدم وحدود المزايا لم تُعتمد بعد. لن نعرض نقاطاً أو مستويات أو
        خصومات افتراضية على أنها حقيقة.
      </div>

      {items === null && !error ? (
        <WorkspaceSkeleton label="جاري تحميل المزايا..." />
      ) : null}

      {error ? (
        <WorkspaceError
          message="تعذر تحميل المزايا."
          onRetry={() => setRetry((value) => value + 1)}
        />
      ) : null}

      {!error && items?.length === 0 ? (
        <div className="workspace-empty">
          لا توجد مزايا مفعّلة أو مُهيّأة حالياً.
        </div>
      ) : null}

      {!error &&
        items?.map((item) => (
          <article className="workspace-card" key={item.id}>
            <div className="workspace-list-item">
              <div>
                <b>{item.title}</b>
                <small>{item.description}</small>
              </div>
              <span className="workspace-tag">
                {item.availability === "not_configured"
                  ? "لم تُفعّل بعد"
                  : item.availability === "available"
                    ? "متاحة"
                    : "غير متاحة"}
              </span>
            </div>
          </article>
        ))}
    </>
  );
}
