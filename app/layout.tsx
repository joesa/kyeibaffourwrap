import type { ReactNode } from "react";
import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileCta } from "@/components/mobile-cta";
import { site } from "@/lib/site-data";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: `${site.name} — Premium Car Wrapping Shop`,
    template: `%s — ${site.name}`,
  },
  description:
    "Premium car wrapping studio website built with Next.js for color change wraps, commercial fleet branding, and protective finishes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-ink pb-20 text-white antialiased lg:pb-0">
        <SiteHeader />
        {children}
        <SiteFooter />
        <MobileCta />
      </body>
    </html>
  );
}
