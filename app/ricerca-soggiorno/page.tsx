import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { StaySearchResultsClient } from "@/components/showcase/StaySearchResultsClient";
import { getServerLocale, getServerTranslations } from "@/lib/i18n/get-translations";
import { localizedPath } from "@/lib/i18n/routing";
import { BRAND_NAME } from "@/lib/legal/company";

export const revalidate = 0;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getServerTranslations();
  const title = `${t.showcase.homeStaySearch.stubTitle} | ${BRAND_NAME}`;

  return {
    title: { absolute: title },
    robots: { index: false, follow: false },
  };
}

export default async function StaySearchPage() {
  const locale = await getServerLocale();
  const t = await getServerTranslations();
  const homeHref = localizedPath(locale, "/");

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <h1 className="text-2xl font-bold text-[#0f4c81] sm:text-3xl">{t.showcase.homeStaySearch.stubTitle}</h1>
      <p className="mt-3 max-w-2xl text-sm text-zinc-600 sm:text-base">{t.showcase.homeStaySearch.stubLead}</p>
      <Suspense
        fallback={
          <div className="mt-8 h-40 animate-pulse rounded-2xl bg-zinc-100" aria-hidden />
        }
      >
        <StaySearchResultsClient />
      </Suspense>
      <p className="mt-10">
        <Link href={homeHref} className="text-sm font-semibold text-[#0f4c81] underline-offset-2 hover:underline">
          {t.showcase.homeStaySearch.stubBackHome}
        </Link>
      </p>
    </main>
  );
}