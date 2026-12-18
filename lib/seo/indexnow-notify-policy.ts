/**
 * IndexNow scope for cron and realtime hotel notifications.
 * Default: cron sends only destination hub URLs (pillar-first SEO).
 * Opt out with INDEXNOW_CRON_DESTINATIONS_ONLY=false on Vercel.
 */
export function isIndexNowCronDestinationsOnly(): boolean {
  const raw = process.env.INDEXNOW_CRON_DESTINATIONS_ONLY?.trim().toLowerCase();
  if (raw === "false" || raw === "0") return false;
  return true;
}

/** Realtime notify on hotel save: hub URLs only unless INDEXNOW_NOTIFY_INCLUDE_STRUCTURES=true. */
export function isIndexNowNotifyIncludeStructures(): boolean {
  const raw = process.env.INDEXNOW_NOTIFY_INCLUDE_STRUCTURES?.trim().toLowerCase();
  return raw === "true" || raw === "1";
}