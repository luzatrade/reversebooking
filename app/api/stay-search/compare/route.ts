import { NextResponse, type NextRequest } from "next/server";
import { parseStaySearchQueryFromSearchParams } from "@/lib/stay-search/parse-query";
import { runStaySearchCompare } from "@/lib/stay-search/run-compare";
import type { StaySearchCompareError } from "@/lib/stay-search/types";

export const dynamic = "force-dynamic";
export const maxDuration = 120;

export async function GET(request: NextRequest) {
  const query = parseStaySearchQueryFromSearchParams(request.nextUrl.searchParams);
  if (!query) {
    const body: StaySearchCompareError = {
      ok: false,
      error: "Parametri ricerca non validi (city, checkIn, checkOut richiesti).",
      code: "INVALID_QUERY",
    };
    return NextResponse.json(body, { status: 400 });
  }

  if (!process.env.APIFY_API_TOKEN?.trim()) {
    const body: StaySearchCompareError = {
      ok: false,
      error: "APIFY_API_TOKEN non configurato sul server.",
      code: "MISSING_TOKEN",
    };
    return NextResponse.json(body, { status: 503 });
  }

  try {
    const result = await runStaySearchCompare(query);
    return NextResponse.json(result);
  } catch (err) {
    console.error("[stay-search/compare]", err);
    const body: StaySearchCompareError = {
      ok: false,
      error: err instanceof Error ? err.message : "Errore ricerca prezzi",
      code: "APIFY_FAILED",
    };
    return NextResponse.json(body, { status: 502 });
  }
}