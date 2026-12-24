import { resolveCanonicalCityId } from "@/lib/constants/world-city-helpers";
import { majorWorldCities } from "@/lib/constants/world-cities";

export type OnboardingLocationMeta = {
  cityId: string | null;
  countryCode: string;
  countryName: string;
};

function citySlug(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function inferUsFromAddress(address: string | null | undefined): boolean {
  const addr = String(address ?? "").trim();
  if (!addr) return false;
  if (/\bUnited States\b/i.test(addr)) return true;
  return /,\s*(AL|AK|AZ|AR|CA|CO|CT|DE|FL|GA|HI|ID|IL|IN|IA|KS|KY|LA|ME|MD|MA|MI|MN|MS|MO|MT|NE|NV|NH|NJ|NM|NY|NC|ND|OH|OK|OR|PA|RI|SC|SD|TN|TX|UT|VT|VA|WA|WV|WI|WY|DC)\s+\d{5}(-\d{4})?\b/i.test(
    addr,
  );
}

function inferUae(cityName: string, address: string | null | undefined): boolean {
  const city = String(cityName ?? "").trim().toLowerCase();
  const addr = String(address ?? "").trim().toLowerCase();
  if (/^dubai$|^murquab$|^business bay$/.test(city)) return true;
  if (/\bdubai\b|\buae\b|united arab emirates|dubai marina|business bay|murquab/i.test(addr)) return true;
  return false;
}

function inferMaldives(cityName: string, address: string | null | undefined): boolean {
  const city = String(cityName ?? "").trim().toLowerCase();
  const addr = String(address ?? "").trim().toLowerCase();
  if (/^dhiffushi$|malé|male atoll|north mal[eé]/i.test(city)) return true;
  if (/\bmaldives\b|meeru island|north mal[eé] atoll/i.test(addr)) return true;
  return false;
}

function inferMonaco(cityName: string, address: string | null | undefined): boolean {
  const city = String(cityName ?? "").trim().toLowerCase();
  const addr = String(address ?? "").trim().toLowerCase();
  if (/^monte\s*carlo$|^monaco$/.test(city)) return true;
  if (/\b98000\b/.test(addr) && /\bmonaco\b/.test(addr)) return true;
  if (/\bmonaco\b/.test(addr) && !/\bitalia\b|\bitaly\b|\bfrance\b|\bfrancia\b/.test(addr)) return true;
  return false;
}

/** Paese/città per righe onboarding_hotels (catalogo senza country_code in DB). */
export function resolveOnboardingLocationMeta(
  cityName: string,
  address?: string | null,
): OnboardingLocationMeta {
  const trimmedCity = String(cityName ?? "").trim();
  const cityId = resolveCanonicalCityId({ cityName: trimmedCity });
  const catalog = cityId ? majorWorldCities.find((city) => city.city_id === cityId) : null;
  if (catalog) {
    return {
      cityId: catalog.city_id,
      countryCode: catalog.country_code,
      countryName: catalog.country_name,
    };
  }

  if (inferUsFromAddress(address)) {
    const slug = citySlug(trimmedCity) || "city";
    return {
      cityId: cityId ?? `US-${slug}`,
      countryCode: "US",
      countryName: "United States",
    };
  }

  if (inferMonaco(trimmedCity, address)) {
    return {
      cityId: cityId ?? "MC-monte-carlo",
      countryCode: "MC",
      countryName: "Monaco",
    };
  }

  if (inferMaldives(trimmedCity, address)) {
    return {
      cityId: cityId ?? "MV-dhiffushi",
      countryCode: "MV",
      countryName: "Maldives",
    };
  }

  if (inferUae(trimmedCity, address)) {
    return {
      cityId: cityId ?? (trimmedCity.toLowerCase() === "dubai" ? "AE-DXB" : `AE-${citySlug(trimmedCity)}`),
      countryCode: "AE",
      countryName: "United Arab Emirates",
    };
  }

  return {
    cityId,
    countryCode: "IT",
    countryName: "Italia",
  };
}

export function localizedCountryLabel(countryCode: string, locale: string): string {
  const tag = locale === "en" ? "en-GB" : locale === "de" ? "de-DE" : "it-IT";
  try {
    return new Intl.DisplayNames([tag], { type: "region" }).of(countryCode) ?? countryCode;
  } catch {
    return countryCode;
  }
}