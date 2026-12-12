/**
 * Google Indexing API (v3) è documentata solo per pagine con JobPosting o
 * BroadcastEvent in VideoObject — non per hotel/destinazioni generiche.
 * @see https://developers.google.com/search/apis/indexing-api/v3/using-api
 */
export const GOOGLE_INDEXING_UNSUPPORTED_SITE_REASON =
  "Indexing API disabilitata su HotelsDrop: il catalogo hotel/destinazioni non è un tipo di contenuto supportato. Usare sitemap.xml, IndexNow e richiesta indicizzazione in GSC.";

/** Opt-in esplicito: non inviare notify Google finché non ci sono pagine JobPosting/livestream. */
export function isGoogleIndexingPublishEnabled(): boolean {
  return process.env.GOOGLE_INDEXING_CRON_ENABLED?.trim() === "true";
}