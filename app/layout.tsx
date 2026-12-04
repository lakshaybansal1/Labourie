import "./globals.css";
import type { Metadata, Viewport } from "next";
import React from "react";
import { Providers } from "./providers";
import { AppNavigation } from "./app-navigation";

const description = "Find or post local moving, lifting, and loading jobs in Albany, New York.";

export const metadata: Metadata = {
  title: { default: "CarryLocal | Albany moving help", template: "%s | CarryLocal" },
  description,
  applicationName: "CarryLocal",
  icons: { apple: "/icons/carrylocal-192.png" },
  appleWebApp: { capable: true, title: "CarryLocal" },
  openGraph: { title: "CarryLocal | Albany moving help", description, type: "website" },
};

export const viewport: Viewport = { themeColor: "#102b36" };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="marketplace-shell min-h-screen text-gray-900 antialiased">
        <Providers>
          <AppNavigation />
          {children}
        </Providers>
      </body>
    </html>
  );
}