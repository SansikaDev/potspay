import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { LoadingSplash } from "@/components/loading-splash";
import { SiteBoot } from "@/components/site-boot";
import { demoIsExternal, demoUrl } from "@/site-config";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "PotsPay — Paste the order. See the real profit.",
    template: "%s — PotsPay",
  },
  description: "Paste the order. See the real profit. PotsPay for bakers and home businesses — try the demo on your phone.",
  icons: { icon: "/assets/favicon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#0F766E",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/assets/fonts/bricolage-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/assets/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body className="has-dock">
        <LoadingSplash />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
        <div className="mobile-dock">
          <a
            className="btn btn-primary"
            href={demoUrl}
            {...(demoIsExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            Try the demo
          </a>
        </div>
        <SiteBoot />
      </body>
    </html>
  );
}
