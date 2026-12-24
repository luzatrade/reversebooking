import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { FloatingChatWidget } from "@/components/chat/FloatingChatWidgetLoader";
import { AppFooter } from "@/components/legal/AppFooter";
import { CookieBanner } from "@/components/legal/CookieBanner";
import { LanguageProvider } from "@/components/i18n/LanguageProvider";
import { ConditionalSiteHeader } from "@/components/navigation/ConditionalSiteHeader";
import { MicrosoftClarityScript } from "@/components/analytics/MicrosoftClarity";
import { CjAffiliateSiteTag } from "@/components/affiliate/CjAffiliateSiteTag";
import { GlobalJsonLd } from "@/components/seo/GlobalJsonLd";
import { getServerLocale, getServerTranslations } from "@/lib/i18n/get-translations";
import { buildLanguageAlternates, buildOpenGraph, buildTwitterCard } from "@/lib/seo/metadata-helpers";
import { buildHomepageSeoCopy } from "@/lib/seo/homepage-metadata";
import { buildSiteVerificationMetadata } from "@/lib/seo/site-verification";
import { publicSiteOrigin } from "@/lib/seo/site-url";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export async function generateMetadata(): Promise<Metadata> {
  const t = await getServerTranslations();
  const locale = await getServerLocale();
  const seo = buildHomepageSeoCopy(locale, t);
  const title = seo.title;
  const description = seo.description;
  const siteUrl = publicSiteOrigin();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: title,
      template: t.metadata.siteTitleTemplate,
    },
    description,
    alternates: buildLanguageAlternates("/", locale),
    openGraph: buildOpenGraph({ title, description, path: "/", locale }),
    twitter: buildTwitterCard({ title, description }),
    verification: buildSiteVerificationMetadata(),
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initialLocale = await getServerLocale();
  return (
    <html
      lang={initialLocale}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      style={{ colorScheme: "light" }}
    >
      <head>
        <MicrosoftClarityScript />
      </head>
      <body className="flex min-h-full flex-col overflow-x-clip bg-zinc-50 text-zinc-900">
        <GlobalJsonLd />
        <LanguageProvider initialLocale={initialLocale}>
          <ConditionalSiteHeader />
          <div className="flex min-h-full flex-1 flex-col">{children}</div>
          <AppFooter />
          <FloatingChatWidget />
          <CookieBanner />
        </LanguageProvider>
        <CjAffiliateSiteTag />
      </body>
    </html>
  );
}
