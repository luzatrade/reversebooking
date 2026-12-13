import Script from "next/script";
import { headers } from "next/headers";
import { HD_PATHNAME_HEADER } from "@/lib/i18n/routing";
import {
  buildCjSiteTagScriptSrc,
  shouldLoadCjSiteTag,
} from "@/lib/affiliate/cj-site-tag";

/**
 * CJ am.js — impression e automazione link su catalogo pubblico (non console/account).
 */
export async function CjAffiliateSiteTag() {
  const headerStore = await headers();
  const pathname = headerStore.get(HD_PATHNAME_HEADER) ?? headerStore.get("x-pathname");
  if (!shouldLoadCjSiteTag(pathname)) return null;

  const src = buildCjSiteTagScriptSrc();
  return (
    <Script
      id="cj-affiliate-site-tag"
      src={src}
      strategy="afterInteractive"
    />
  );
}