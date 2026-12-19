"use client";

import Link from "next/link";
import { Percent } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { BOOKING_OFFERS_INTERNAL_PATH } from "@/lib/i18n/booking-offers-content";
import { localizedPath } from "@/lib/i18n/routing";
import { topbarAuthLinkClass } from "@/components/navigation/topbarStyles";

type BookingOffersNavLinkProps = {
  /** Desktop bar (beside language) vs mobile dropdown panel only. */
  placement: "desktop" | "mobile";
  /** Must match SiteHeader (`md`) or homepage TopbarControlsMenu (`sm`). */
  collapseBelow?: "sm" | "md";
  onNavigate?: () => void;
};

const desktopOnlyClass: Record<"sm" | "md", string> = {
  sm: "hidden sm:inline-flex",
  md: "hidden md:inline-flex",
};

const mobileOnlyClass: Record<"sm" | "md", string> = {
  sm: "flex w-full sm:hidden",
  md: "flex w-full md:hidden",
};

export function BookingOffersNavLink({
  placement,
  collapseBelow = "md",
  onNavigate,
}: BookingOffersNavLinkProps) {
  const { t, locale } = useLanguage();
  const visibility =
    placement === "desktop" ? desktopOnlyClass[collapseBelow] : mobileOnlyClass[collapseBelow];

  return (
    <span className={visibility}>
      <Link
        href={localizedPath(locale, BOOKING_OFFERS_INTERNAL_PATH)}
        className={`${topbarAuthLinkClass} gap-1 border-[#003580]/25 text-[#003580] hover:bg-[#003580]/5 ${placement === "mobile" ? "w-full justify-center" : ""}`}
        onClick={onNavigate}
      >
        <Percent className="h-3.5 w-3.5 shrink-0" aria-hidden />
        <span>{t.site.bookingOffersNav}</span>
      </Link>
    </span>
  );
}