import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReturnIQ — AI-Powered eCommerce Operational Intelligence",
  description:
    "Transform product reviews into operational intelligence. AI-powered analytics for Shopify and D2C brands.",
  icons: {
    icon: "/logo/logo-main.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-surface-0 text-gray-900 antialiased">
        {children}
      </body>
    </html>
  );
}
