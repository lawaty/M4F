"use client";

import { useEffect, useState } from "react";

import type { BenefitSummary } from "@/platform/data/contracts";
import { useM4FData } from "@/platform/data/provider-context";

export function useBenefits() {
  const { benefits } = useM4FData();
  const [items, setItems] = useState<BenefitSummary[] | null>(null);
  const [error, setError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let active = true;

    setError(false);
    setItems(null);

    benefits.summary()
      .then((result) => {
        if (active) setItems(result);
      })
      .catch(() => {
        if (active) setError(true);
      });

    return () => {
      active = false;
    };
  }, [benefits, retryCount]);

  return {
    items,
    error,
    retry: () => setRetryCount((current) => current + 1),
  };
}
