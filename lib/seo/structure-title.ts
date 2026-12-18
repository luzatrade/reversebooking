import type { Locale } from "@/lib/i18n/translations";
import { getStructureSerpTitleOverride } from "@/lib/seo/structure-serp-overrides";
import { normalizeSeoText, trimSeoTitleSegment } from "@/lib/seo/serp-copy";

const TITLE_MAX = 72;

type StructureTitleInput = {
  name: string;
  cityName: string;
  slug?: string;
};

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Avoid "Bolzano a Bolzano" when the property name already ends with the city token. */
function nameAlreadyContainsCity(name: string, city: string): boolean {
  const n = normalizeSeoText(name).toLowerCase();
  const c = normalizeSeoText(city).toLowerCase();
  if (!c || c.length < 3) return false;
  if (n === c) return true;
  return new RegExp(`\\b${escapeRegExp(c)}$`, "i").test(n);
}

/**
 * SERP title for a property page.
 * Keeps booking/prenotazione intent in a natural phrase — not stuffed "BOOKING".
 */
export function buildStructureSeoTitle(record: StructureTitleInput, locale: Locale = "it"): string {
  if (record.slug) {
    const override = getStructureSerpTitleOverride(record.slug, locale);
    if (override) return override;
  }

  const city = record.cityName.trim();
  const name = record.name.trim();
  const isEn = locale === "en";
  const longSuffix = isEn
    ? " — Book direct, no commission"
    : " — Prenotazione diretta senza commissioni";
  const shortSuffix = isEn ? " — Book direct" : " — Prenotazione diretta";
  const cityJoiner = isEn ? " in " : " a ";
  const location = nameAlreadyContainsCity(name, city) ? "" : `${cityJoiner}${city}`;

  const build = (propertyName: string, suffix: string) =>
    `${propertyName}${location}${suffix}`;

  let title = build(name, longSuffix);
  if (title.length <= TITLE_MAX) return title;

  title = build(name, shortSuffix);
  if (title.length <= TITLE_MAX) return title;

  const maxNameLength = Math.max(18, TITLE_MAX - shortSuffix.length - cityJoiner.length - city.length);
  const trimmedName = trimSeoTitleSegment(name, maxNameLength);
  return build(trimmedName, shortSuffix);
}
