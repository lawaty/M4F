"use client";
import { createContext,useContext,type ReactNode } from "react";
import type { M4FDataProviders } from "./contracts";
import { demoProviders } from "./demo-providers";
const DataContext=createContext<M4FDataProviders>(demoProviders);
export function DataProvider({providers=demoProviders,children}:{providers?:M4FDataProviders;children:ReactNode}){return <DataContext.Provider value={providers}>{children}</DataContext.Provider>}
export function useM4FData(){return useContext(DataContext)}
