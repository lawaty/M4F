import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DataProvider } from "@/platform/data/provider-context";
import { WorkspaceShell } from "@/platform/ui/workspace-shell";
import "./globals.css";
import "./workspace/workspace.css";

export const metadata: Metadata = {
  title: "M4F — Play better, together",
  description: "A community for Mobile Legends players to learn, share, and improve.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body>
        <DataProvider>
          <WorkspaceShell>{children}</WorkspaceShell>
        </DataProvider>
      </body>
    </html>
  );
}
