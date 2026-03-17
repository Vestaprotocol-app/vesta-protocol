import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";
import Navbar from "@/components/nav/Navbar";

export const metadata: Metadata = {
  title: "Vesta Protocol — Agent Treasury on Base",
  description:
    "The treasury layer for autonomous agents. Hold funds, enforce budgets, earn yield, and settle payments between agents on Base chain.",
  metadataBase: new URL("https://vesta.fi"),
  openGraph: {
    title:       "Vesta Protocol",
    description: "The treasury layer for autonomous agents. Built for Base.",
    url:         "https://vesta.fi",
    siteName:    "Vesta Protocol",
    locale:      "en_US",
    type:        "website",
  },
  twitter: {
    card:        "summary_large_image",
    title:       "Vesta Protocol",
    description: "The treasury layer for autonomous agents. Built for Base.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;700;800&family=DM+Mono:wght@300;400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Providers>
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}
