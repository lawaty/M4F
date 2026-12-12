import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DataProvider } from "@/platform/data/provider-context";
import { WorkspaceShell } from "@/platform/ui/workspace-shell";
import { DemoWorkflowProvider } from "@/platform/demo/demo-workflows";
import "./globals.css";
import "./application.css";

export const metadata: Metadata = {
  title: "M4F — Play better, together",
  description: "A community for Mobile Legends players to learn, share, and improve.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body>
        <DataProvider>
          <DemoWorkflowProvider>
            <WorkspaceShell>{children}</WorkspaceShell>
          </DemoWorkflowProvider>
        </DataProvider>
      </body>
    </html>
  );
}
