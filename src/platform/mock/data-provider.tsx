"use client";

import type { ReactNode } from "react";
import { DataProvider } from "@/platform/data/provider-context";
import { mockProviders } from "@/platform/data/mock-providers";

export function MockDataProvider({ children }: { children: ReactNode }) {
  return <DataProvider providers={mockProviders}>{children}</DataProvider>;
}
