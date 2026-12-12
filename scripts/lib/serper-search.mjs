/**
 * Thin client for Serper Google Search API.
 * Requires SERPER_API_KEY (never commit the value).
 */

const SERPER_SEARCH_URL = "https://google.serper.dev/search";

export async function serperSearch(query, options = {}) {
  const apiKey = process.env.SERPER_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("SERPER_API_KEY mancante (Cursor Secrets o env locale).");
  }

  const body = {
    q: query,
    gl: options.gl ?? "it",
    hl: options.hl ?? "it",
    num: options.num ?? 10,
  };

  const res = await fetch(SERPER_SEARCH_URL, {
    method: "POST",
    headers: {
      "X-API-KEY": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Serper HTTP ${res.status}: ${text.slice(0, 400)}`);
  }

  return JSON.parse(text);
}