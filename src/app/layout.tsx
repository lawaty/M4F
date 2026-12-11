import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "M4F — Play better, together",
  description: "A community for Mobile Legends players to learn, share, and improve.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
