import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { Rajdhani } from "next/font/google";
import { siteConfig } from "@/content/site";
import { getStages } from "@/modules/process/server";
import { getServices } from "@/modules/services/server";
import { getAreas } from "@/modules/research/server";
import { getMembers } from "@/modules/team/server";
import { env } from "@/shared/config/env";
import { Footer } from "@/shared/layout/footer";
import { Header } from "@/shared/layout/header";
import { CursorTrail } from "@/shared/ui/creative/cursor-trail";
import { JsonLd } from "@/shared/lib/json-ld";
import { AppProviders } from "@/shared/providers/app-providers";
import "./globals.css";
import { ViewTransition } from "react";

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
  title: { default: `${siteConfig.name} · ${siteConfig.tagline}`, template: `%s · ${siteConfig.name}` },
  description: siteConfig.description,
  openGraph: { siteName: siteConfig.name, locale: siteConfig.locale, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdfbf9" },
    { media: "(prefers-color-scheme: dark)", color: "#120d0c" },
  ],
};

const getCommandEntries = async () => [
  ...(await getServices()).map((s) => ({ href: `/services/${s.id}`, label: s.title, group: "Services" })),
  ...(await getStages()).map((s) => ({ href: `/process/${s.id}`, label: s.title, group: "Stages" })),
  ...(await getAreas()).map((a) => ({ href: `/research/${a.slug}`, label: a.title, group: "Research" })),
  ...(await getMembers()).map((m) => ({ href: `/team/${m.slug}`, label: m.name, group: "Team" })),
];

export default async function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={rajdhani.variable}>
      <body className="flex min-h-dvh flex-col font-sans">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "ResearchOrganization",
            name: siteConfig.name,
            description: siteConfig.description,
            url: env.NEXT_PUBLIC_SITE_URL,
          }}
        />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>
        <AppProviders>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
          >
            Skip to content
          </a>
          <Header commandEntries={await getCommandEntries()} />
          <main id="main">
            <ViewTransition default="page">
              <div>{children}</div>
            </ViewTransition>
          </main>
          <Footer />
          <CursorTrail />
        </AppProviders>
        {process.env.VERCEL && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}
