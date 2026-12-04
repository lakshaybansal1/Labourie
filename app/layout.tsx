import "./globals.css";
import type { Metadata } from "next";
import React from "react";
import { Providers } from "./providers";

const description = "Find or post local moving, lifting, and loading jobs in Albany, New York.";

export const metadata: Metadata = {
  title: { default: "CarryLocal | Albany moving help", template: "%s | CarryLocal" },
  description,
  openGraph: { title: "CarryLocal | Albany moving help", description, type: "website" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-gray-50 text-gray-900 antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}