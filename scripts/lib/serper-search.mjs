/**
 * Thin client for Serper Google Search API.
 * Requires SERPER_API_KEY (never commit the value).
 */

const SERPER_SEARCH_URL = "https://google.serper.dev/search";
const SERPER_ACCOUNT_URL = "https://google.serper.dev/account";

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

export async function serperAccount() {
  const apiKey = process.env.SERPER_API_KEY?.trim();
  if (!apiKey) {
    throw new Error("SERPER_API_KEY mancante (Cursor Secrets o env locale).");
  }
  const res = await fetch(SERPER_ACCOUNT_URL, {
    headers: { "X-API-KEY": apiKey },
  });
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Serper account HTTP ${res.status}: ${text.slice(0, 400)}`);
  }
  return JSON.parse(text);
}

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

  const maxAttempts = options.maxAttempts ?? 4;
  let lastError = null;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const res = await fetch(SERPER_SEARCH_URL, {
      method: "POST",
      headers: {
        "X-API-KEY": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const text = await res.text();
    if (res.ok) {
      return JSON.parse(text);
    }

    lastError = new Error(`Serper HTTP ${res.status}: ${text.slice(0, 400)}`);
    const retryable = res.status === 429 || res.status >= 500;
    if (!retryable || attempt === maxAttempts) break;
    await sleep(Math.min(8000, 500 * 2 ** (attempt - 1)));
  }

  throw lastError;
}