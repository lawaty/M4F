import type {ReactNode} from "react";
import {DataProvider} from "@/platform/data/provider-context";
import {WorkspaceShell} from "@/platform/ui/workspace-shell";
import "./workspace.css";
export default function WorkspaceLayout({children}:{children:ReactNode}){return <DataProvider><WorkspaceShell>{children}</WorkspaceShell></DataProvider>}
