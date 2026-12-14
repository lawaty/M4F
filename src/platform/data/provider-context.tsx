"use client";

import { createContext, useContext, type ReactNode } from "react";

import type { M4FDataProviders } from "./contracts";
import { mockProviders } from "./mock-providers";

const DataContext = createContext<M4FDataProviders>(mockProviders);

interface DataProviderProps {
  providers?: M4FDataProviders;
  children: ReactNode;
}

export function DataProvider({
  providers = mockProviders,
  children,
}: DataProviderProps) {
  return (
    <DataContext.Provider value={providers}>
      {children}
    </DataContext.Provider>
  );
}

export function useM4FData(): M4FDataProviders {
  return useContext(DataContext);
}
