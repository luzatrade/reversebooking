"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LogoutButton } from "@/components/auth/LogoutButton";
import { CurrencySwitcher } from "@/components/currency/CurrencySwitcher";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { BookingOffersNavLink } from "@/components/navigation/BookingOffersNavLink";
import { BrandLogo } from "@/components/navigation/BrandLogo";
import { TopbarControlsMenu } from "@/components/navigation/TopbarControlsMenu";
import {
  topbarAuthLinkClass,
  topbarAuthPrimaryClass,
} from "@/components/navigation/topbarStyles";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import type { UserRole } from "@/types/app";

function dashboardHref(role: UserRole | null) {
  if (role === "hotel") return "/struttura/dashboard";
  if (role === "advertiser") return "/inserzionista/dashboard";
  if (role === "admin") return "/admin";
  return "/login";
}

type FrontendTopbarProps = {
  /** Home hero (logo bianco) vs pagine chiare (logo blu, barra sticky). */
  variant: "hero" | "page";
};

export function FrontendTopbar({ variant }: FrontendTopbarProps) {
  const { t } = useLanguage();
  const [userId, setUserId] = useState<string | null>(null);
  const [role, setRole] = useState<UserRole | null>(null);

  useEffect(() => {
    let active = true;

    async function loadUser() {
      const supabase = createBrowserSupabaseClient();
      const { data } = await supabase.auth.getUser();
      if (!active) return;

      if (!data.user) {
        setUserId(null);
        setRole(null);
        return;
      }

      setUserId(data.user.id);
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("user_id", data.user.id)
        .maybeSingle();
      const profileRole =
        profile?.role === "hotel" || profile?.role === "advertiser" || profile?.role === "admin"
          ? profile.role
          : null;
      setRole(profileRole);
    }

    void loadUser();
    return () => {
      active = false;
    };
  }, []);

  const headerClass =
    variant === "hero"
      ? "hd-home-topbar relative z-50 overflow-visible"
      : "sticky top-0 z-[60] border-b border-zinc-200/80 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90";

  const logoAccent = variant === "hero" ? "white" : "blue";
  const logoSize = variant === "hero" ? "homeTopbar" : "topbar";

  return (
    <header className={headerClass}>
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 pb-0 pt-3 safe-top sm:px-6 sm:pt-4 lg:px-8">
        <BrandLogo size={logoSize} className="shrink-0" accent={logoAccent} />
        <TopbarControlsMenu collapseBelow="sm">
          <LanguageSwitcher compact />
          <BookingOffersNavLink placement="desktop" collapseBelow="sm" />
          <BookingOffersNavLink placement="mobile" collapseBelow="sm" />
          <CurrencySwitcher compact />
          {userId ? (
            <>
              <Link href={dashboardHref(role)} className={topbarAuthLinkClass}>
                {t.common.dashboard}
              </Link>
              <LogoutButton variant="topbar" />
            </>
          ) : (
            <>
              <Link href="/login" className={topbarAuthLinkClass}>
                {t.common.login}
              </Link>
              <Link href="/registrazione?mode=partner" className={topbarAuthLinkClass}>
                {t.site.becomePartner}
              </Link>
              <Link href="/registrazione" className={topbarAuthPrimaryClass}>
                {t.site.registration}
              </Link>
            </>
          )}
          <Link href="/contatti" className={topbarAuthLinkClass}>
            {t.site.contacts}
          </Link>
        </TopbarControlsMenu>
      </div>
    </header>
  );
}