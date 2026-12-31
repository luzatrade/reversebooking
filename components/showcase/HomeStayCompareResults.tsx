"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { StaySearchResultsClient } from "@/components/showcase/StaySearchResultsClient";

const ANCHOR_ID = "confronto-prezzi-soggiorno";

function HomeStayCompareResultsInner() {
  const searchParams = useSearchParams();
  if (searchParams.get("compare") !== "1") return null;
  if (!searchParams.get("city")?.trim() || !searchParams.get("checkIn")?.trim()) return null;

  return (
    <section id={ANCHOR_ID} className="mt-6 scroll-mt-24" aria-labelledby="stay-compare-heading">
      <StaySearchResultsClient />
    </section>
  );
}

/** Risultati live Booking/Expedia sulla home quando `compare=1` nei query param. */
export function HomeStayCompareResults() {
  return (
    <Suspense fallback={null}>
      <HomeStayCompareResultsInner />
    </Suspense>
  );
}

export const HOME_STAY_COMPARE_ANCHOR_ID = ANCHOR_ID;