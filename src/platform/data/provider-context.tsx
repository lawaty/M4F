"use client";

import { createContext, useContext, type ReactNode } from "react";

import type { M4FDataProviders } from "./contracts";

const DataContext = createContext<M4FDataProviders | null>(null);

interface DataProviderProps {
  providers: M4FDataProviders;
  children: ReactNode;
}

export function DataProvider({ providers, children }: DataProviderProps) {
  return <DataContext.Provider value={providers}>{children}</DataContext.Provider>;
}

export function useM4FData(): M4FDataProviders {
  const providers = useContext(DataContext);
  if (!providers) {
    throw new Error("DataProvider is missing from the application composition.");
  }
  return providers;
}
