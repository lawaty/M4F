"use client";

import type { ReactNode } from "react";
import { DataProvider } from "@/platform/data/provider-context";
import { mockProviders } from "@/platform/data/mock-providers";
import type { M4FDataProviders } from "@/platform/data/contracts";

export function MockDataProvider({ children, providers = mockProviders }: { children: ReactNode; providers?: M4FDataProviders }) {
  return <DataProvider providers={providers}>{children}</DataProvider>;
}
