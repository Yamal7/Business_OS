import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Business OS · Panel",
  description:
    "Panel właściciela Business OS — CRM / ERP (Linear 2026, dane syntetyczne).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body className="antialiased">{children}</body>
    </html>
  );
}
