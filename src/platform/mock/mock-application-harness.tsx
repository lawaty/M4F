"use client";

import type { ReactNode } from "react";
import type { M4FDataProviders } from "@/platform/data/contracts";
import type { MockRepositories } from "./mock-repositories";
import { MockApplicationProvider } from "./application-provider";
import { MockDataProvider } from "./data-provider";

interface MockApplicationHarnessProps {
  children: ReactNode;
  dataProviders?: M4FDataProviders;
  repositories?: MockRepositories;
}

/**
 * Single replaceable composition root for the frontend running on fake adapters.
 * Tests may inject deterministic data providers and isolated workflow repositories;
 * production can replace this root with API-backed providers without changing routes.
 */
export function MockApplicationHarness({ children, dataProviders, repositories }: MockApplicationHarnessProps) {
  return (
    <MockDataProvider providers={dataProviders}>
      <MockApplicationProvider repositories={repositories}>
        {children}
      </MockApplicationProvider>
    </MockDataProvider>
  );
}