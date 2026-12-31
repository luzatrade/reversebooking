"use client";

import { useSearchParams } from "next/navigation";

const DISPLAY_KEYS = ["city", "city_id", "checkIn", "checkOut", "adults", "rooms", "children"] as const;

export function StaySearchStubClient() {
  const searchParams = useSearchParams();
  const childAges = [...searchParams.entries()]
    .filter(([key]) => key.startsWith("childAge"))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, age]) => age);

  return (
    <dl className="mt-6 space-y-2 rounded-2xl border border-zinc-200 bg-white p-4 text-sm">
      {DISPLAY_KEYS.map((key) => {
        const value = searchParams.get(key);
        if (!value) return null;
        return (
          <div key={key} className="flex flex-wrap gap-x-2">
            <dt className="font-semibold text-zinc-700">{key}</dt>
            <dd className="text-zinc-900">{value}</dd>
          </div>
        );
      })}
      {childAges.length > 0 ? (
        <div className="flex flex-wrap gap-x-2">
          <dt className="font-semibold text-zinc-700">childAges</dt>
          <dd className="text-zinc-900">{childAges.join(", ")}</dd>
        </div>
      ) : null}
    </dl>
  );
}