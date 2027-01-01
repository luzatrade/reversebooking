"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { formatMessage } from "@/lib/i18n/format";
import { StaySearchCompareCard } from "@/components/showcase/StaySearchCompareCard";
import type { StaySearchCompareError, StaySearchCompareResponse } from "@/lib/stay-search/types";

const BROWSER_CACHE_KEY = "hd-stay-search-compare-v1";
const BROWSER_CACHE_MS = 6 * 60 * 60 * 1000;

function readBrowserCompareCache(
  queryString: string,
): StaySearchCompareResponse | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(`${BROWSER_CACHE_KEY}:${queryString}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { savedAt: number; data: StaySearchCompareResponse };
    if (!parsed?.data?.ok || Date.now() - parsed.savedAt > BROWSER_CACHE_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeBrowserCompareCache(queryString: string, data: StaySearchCompareResponse) {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(
      `${BROWSER_CACHE_KEY}:${queryString}`,
      JSON.stringify({ savedAt: Date.now(), data }),
    );
  } catch {
    /* quota piena — ignora */
  }
}

function formatStayRange(checkIn: string, checkOut: string, locale: string) {
  const fmt = new Intl.DateTimeFormat(locale === "en" ? "en-GB" : "it-IT", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  return `${fmt.format(new Date(checkIn))} → ${fmt.format(new Date(checkOut))}`;
}

export function StaySearchResultsClient() {
  const searchParams = useSearchParams();
  const { locale, t } = useLanguage();
  const copy = t.showcase.homeStaySearch;

  const queryString = useMemo(() => searchParams.toString(), [searchParams]);

  const [state, setState] = useState<
    | { status: "idle" | "loading" }
    | { status: "error"; message: string }
    | { status: "ok"; data: StaySearchCompareResponse }
  >({ status: "idle" });

  useEffect(() => {
    if (!queryString) {
      setState({ status: "error", message: copy.resultsMissingParams });
      return;
    }

    const controller = new AbortController();
    const cached = readBrowserCompareCache(queryString);
    if (cached) {
      setState({ status: "ok", data: cached });
      return () => controller.abort();
    }
    setState({ status: "loading" });

    (async () => {
      try {
        const res = await fetch(`/api/stay-search/compare?${queryString}`, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });
        const json = (await res.json()) as StaySearchCompareResponse | StaySearchCompareError;
        if (!res.ok || !json.ok) {
          const msg = !json.ok ? json.error : copy.resultsErrorGeneric;
          setState({ status: "error", message: msg });
          return;
        }
        writeBrowserCompareCache(queryString, json);
        setState({ status: "ok", data: json });
      } catch (err) {
        if (controller.signal.aborted) return;
        setState({
          status: "error",
          message: err instanceof Error ? err.message : copy.resultsErrorGeneric,
        });
      }
    })();

    return () => controller.abort();
  }, [queryString, copy.resultsErrorGeneric, copy.resultsMissingParams]);

  const city = searchParams.get("city");
  const checkIn = searchParams.get("checkIn");
  const checkOut = searchParams.get("checkOut");
  const adults = searchParams.get("adults") ?? "2";
  const rooms = searchParams.get("rooms") ?? "1";

  if (state.status === "loading" || state.status === "idle") {
    return (
      <div className="mt-8 flex flex-col items-center justify-center gap-3 rounded-2xl border border-zinc-200 bg-white px-6 py-16 text-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#0f4c81]" aria-hidden />
        <p className="text-sm font-medium text-zinc-700">{copy.resultsLoading}</p>
        <p className="max-w-md text-xs text-zinc-500">{copy.resultsLoadingHint}</p>
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div
        className="mt-8 rounded-2xl border border-red-200 bg-red-50 px-4 py-6 text-sm text-red-900"
        role="alert"
      >
        <p className="font-semibold">{copy.resultsErrorTitle}</p>
        <p className="mt-2">{state.message}</p>
      </div>
    );
  }

  if (state.status !== "ok") return null;

  const { data } = state;
  const { items, meta } = data;

  return (
    <div className="mt-8 space-y-6">
      <div className="rounded-2xl border border-zinc-200 bg-white p-4 text-sm text-zinc-700">
        <p className="font-semibold text-[#0f4c81]">
          {formatMessage(copy.resultsHeadline, { city: city ?? data.query.city })}
        </p>
        {checkIn && checkOut ? (
          <p className="mt-1 text-zinc-600">{formatStayRange(checkIn, checkOut, locale)}</p>
        ) : null}
        <p className="mt-1 text-zinc-500">
          {formatMessage(copy.resultsGuestLine, { adults, rooms })}
        </p>
        <p className="mt-2 text-xs text-zinc-500">
          {formatMessage(copy.resultsCountLine, {
            count: String(items.length),
            booking: String(meta.bookingCount),
            expedia: String(meta.expediaCount),
          })}
        </p>
      </div>

      {items.length === 0 ? (
        <p className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-8 text-center text-sm text-zinc-600">
          {copy.resultsEmpty}
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.matchKey}>
              <StaySearchCompareCard item={item} />
            </li>
          ))}
        </ul>
      )}

      <p className="text-[11px] leading-relaxed text-zinc-500">{copy.resultsAffiliateNote}</p>
    </div>
  );
}