"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Minus, Plus, Users } from "lucide-react";
import { AppDatePicker } from "@/components/ui/AppDatePicker";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { formatMessage } from "@/lib/i18n/format";
import type { Locale } from "@/lib/i18n/translations";
import { localizedPath } from "@/lib/i18n/routing";

function toInputValue(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function todayInputValue() {
  return toInputValue(new Date());
}

function addDaysInputValue(iso: string, days: number) {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return iso;
  const date = new Date(year, month - 1, day);
  date.setDate(date.getDate() + days);
  return toInputValue(date);
}

function dayAfterInputValue(value: string) {
  return addDaysInputValue(value, 1);
}

/** Risultati sulla home (`compare=1`); `/ricerca-soggiorno` resta alias con gli stessi parametri. */

type HomeStaySearchFieldsProps = {
  locale: Locale;
  cityId: string;
  cityName: string;
  disabled?: boolean;
  onStayQueryChange?: (query: URLSearchParams) => void;
};

function Stepper({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (next: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-3 py-2">
      <span className="text-sm font-medium text-zinc-800">{label}</span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-300 text-zinc-700 transition hover:bg-zinc-50 disabled:opacity-40"
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
          aria-label={`${label} −`}
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="min-w-[1.5rem] text-center text-sm font-bold tabular-nums">{value}</span>
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-300 text-zinc-700 transition hover:bg-zinc-50 disabled:opacity-40"
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
          aria-label={`${label} +`}
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export function HomeStaySearchFields({
  locale,
  cityId,
  cityName,
  disabled,
  onStayQueryChange,
}: HomeStaySearchFieldsProps) {
  const { t } = useLanguage();
  const copy = t.showcase.homeStaySearch;
  const panelId = useId();
  const [checkIn, setCheckIn] = useState(() => addDaysInputValue(todayInputValue(), 2));
  const [checkOut, setCheckOut] = useState(() => addDaysInputValue(todayInputValue(), 5));
  const [rooms, setRooms] = useState(1);
  const [adults, setAdults] = useState(2);
  const [childrenCount, setChildrenCount] = useState(0);
  const [childrenAges, setChildrenAges] = useState<number[]>([]);
  const [guestsOpen, setGuestsOpen] = useState(false);
  const guestsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!checkOut || new Date(checkOut) <= new Date(checkIn)) {
      setCheckOut(dayAfterInputValue(checkIn));
    }
  }, [checkIn, checkOut]);

  useEffect(() => {
    setChildrenAges((current) => {
      const next = [...current];
      while (next.length < childrenCount) next.push(8);
      return next.slice(0, childrenCount);
    });
  }, [childrenCount]);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!guestsRef.current?.contains(event.target as Node)) setGuestsOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setGuestsOpen(false);
    }
    if (guestsOpen) {
      document.addEventListener("mousedown", onPointerDown);
      document.addEventListener("keydown", onKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [guestsOpen]);

  const guestsSummary = useMemo(() => {
    const adultLabel =
      locale === "it"
        ? adults === 1
          ? "1 adulto"
          : `${adults} adulti`
        : adults === 1
          ? "1 adult"
          : `${adults} adults`;
    const roomLabel =
      locale === "it"
        ? rooms === 1
          ? "1 camera"
          : `${rooms} camere`
        : rooms === 1
          ? "1 room"
          : `${rooms} rooms`;
    const parts = [adultLabel, roomLabel];
    if (childrenCount > 0) {
      const childLabel =
        locale === "it"
          ? childrenCount === 1
            ? "1 bambino"
            : `${childrenCount} bambini`
          : childrenCount === 1
            ? "1 child"
            : `${childrenCount} children`;
      parts.unshift(childLabel);
    }
    return parts.join(" · ");
  }, [adults, childrenCount, locale, rooms]);

  const searchQuery = useMemo(() => {
    const params = new URLSearchParams();
    params.set("compare", "1");
    if (cityId) params.set("city_id", cityId);
    if (cityName.trim()) params.set("city", cityName.trim());
    params.set("checkIn", checkIn);
    params.set("checkOut", checkOut);
    params.set("adults", String(adults));
    params.set("rooms", String(rooms));
    params.set("children", String(childrenCount));
    childrenAges.forEach((age, index) => params.set(`childAge${index}`, String(age)));
    return params;
  }, [adults, checkIn, checkOut, childrenAges, childrenCount, cityId, cityName, rooms]);

  useEffect(() => {
    onStayQueryChange?.(searchQuery);
  }, [onStayQueryChange, searchQuery]);

  const searchHref = `${localizedPath(locale, "/")}?${searchQuery.toString()}#confronto-prezzi-soggiorno`;

  return (
    <div className="flex flex-col gap-2.5 sm:gap-3">
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
        <AppDatePicker
          label={t.common.checkIn}
          value={checkIn}
          onChange={setCheckIn}
          minDate={todayInputValue()}
          size="sm"
        />
        <AppDatePicker
          label={t.common.checkOut}
          value={checkOut}
          onChange={setCheckOut}
          minDate={checkIn ? dayAfterInputValue(checkIn) : todayInputValue()}
          size="sm"
        />
      </div>

      <div className={`relative ${guestsOpen ? "z-[60]" : "z-0"}`} ref={guestsRef}>
        <label className="mb-1 block text-xs font-semibold leading-none text-zinc-600">{copy.guestsLabel}</label>
        <button
          type="button"
          className="flex h-11 w-full items-center gap-2 rounded-2xl border border-zinc-300 bg-white px-3 text-left text-sm font-semibold text-zinc-900 transition hover:border-[#0f4c81]/40 focus:border-[#0f4c81] focus:outline-none focus:ring-2 focus:ring-[#0f4c81]/20"
          aria-expanded={guestsOpen}
          aria-controls={panelId}
          onClick={() => setGuestsOpen((open) => !open)}
        >
          <Users className="h-4 w-4 shrink-0 text-[#0f4c81]" aria-hidden />
          <span className="truncate">{guestsSummary}</span>
        </button>
        {guestsOpen ? (
          <div
            id={panelId}
            role="dialog"
            aria-modal="false"
            aria-label={copy.guestsLabel}
            className="absolute bottom-full left-0 right-0 z-[70] mb-2 max-h-[min(70vh,22rem)] overflow-y-auto rounded-2xl border border-zinc-200 bg-white p-4 shadow-xl sm:left-auto sm:right-0 sm:w-[min(100vw-2rem,22rem)]"
          >
            <Stepper label={copy.roomsLabel} value={rooms} min={1} max={8} onChange={setRooms} />
            <Stepper label={copy.adultsLabel} value={adults} min={1} max={30} onChange={setAdults} />
            <Stepper label={copy.childrenLabel} value={childrenCount} min={0} max={6} onChange={setChildrenCount} />
            {childrenCount > 0 ? (
              <div className="mt-2 space-y-2 border-t border-zinc-100 pt-3">
                <p className="text-xs font-semibold text-zinc-600">{copy.childrenAgesLabel}</p>
                {childrenAges.map((age, index) => (
                  <label key={index} className="flex items-center justify-between gap-2 text-sm">
                    <span>{formatMessage(copy.childAgeRow, { n: index + 1 })}</span>
                    <select
                      value={age}
                      onChange={(event) => {
                        const value = Number(event.target.value);
                        setChildrenAges((ages) => ages.map((a, i) => (i === index ? value : a)));
                      }}
                      className="rounded-xl border border-zinc-300 bg-white px-2 py-1.5 text-sm"
                    >
                      {Array.from({ length: 18 }).map((_, year) => (
                        <option key={year} value={year}>
                          {year}
                        </option>
                      ))}
                    </select>
                  </label>
                ))}
              </div>
            ) : null}
            <button
              type="button"
              className="mt-3 w-full rounded-xl bg-[#0f4c81] px-3 py-2 text-sm font-bold text-white"
              onClick={() => setGuestsOpen(false)}
            >
              {copy.guestsDone}
            </button>
          </div>
        ) : null}
      </div>

      <Link
        href={searchHref}
        className={
          disabled
            ? "flex min-h-[3rem] w-full cursor-not-allowed items-center justify-center rounded-full bg-zinc-300 text-center text-sm font-bold text-zinc-600 shadow-none hover:bg-zinc-300"
            : "hd-cta-orange hd-cta-drop-main w-full text-center"
        }
        aria-disabled={disabled}
        title={disabled ? copy.selectCityHint : undefined}
        tabIndex={disabled ? -1 : undefined}
        onClick={(event) => {
          if (disabled) event.preventDefault();
        }}
      >
        {copy.comparePricesCta}
      </Link>
      <p className="text-center text-[11px] leading-snug text-zinc-500">{copy.previewNote}</p>
    </div>
  );
}

export function buildStaySearchQueryString(params: URLSearchParams) {
  return params.toString();
}