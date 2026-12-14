import type { Metadata } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import { WorkspaceShell } from "@/platform/ui/workspace-shell";
import { MockApplicationProvider } from "@/platform/mock/application-provider";
import { MockDataProvider } from "@/platform/mock/data-provider";
import "./globals.css";
import "./application.css";

export const metadata: Metadata = {
  title: "M4F — Play better, together",
  description: "A community for Mobile Legends players to learn, share, and improve.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <Script id="m4f-theme-init" strategy="beforeInteractive">{`(function(){try{var theme=localStorage.getItem("m4f:theme")||"dark";if(theme==="system")theme=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";if(theme!=="light"&&theme!=="dark")theme="dark";var accent=localStorage.getItem("m4f:accent")||"lime";if(["lime","ocean","violet","rose"].indexOf(accent)===-1)accent="lime";document.documentElement.dataset.theme=theme;document.documentElement.dataset.accent=accent;}catch(_){document.documentElement.dataset.theme="dark";document.documentElement.dataset.accent="lime";}})();`}</Script>
      </head>
      <body>
        <MockDataProvider>
          <MockApplicationProvider>
            <WorkspaceShell>{children}</WorkspaceShell>
          </MockApplicationProvider>
        </MockDataProvider>
      </body>
    </html>
  );
}
