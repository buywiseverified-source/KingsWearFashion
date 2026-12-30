// Set in next.config.ts `env` from the API_URL environment variable.
export const API_URL = (process.env.API_URL || "http://localhost:5000").replace(/\/$/, "");

const TOKEN_KEY = "kwf_token";

// The API sets an httpOnly cookie, but browsers increasingly block cross-site
// cookies (client on Vercel, API elsewhere), so we also keep the token and send it as a Bearer header.
export const tokenStore = {
  get: () => {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  },
  set: (t: string | null) => {
    try {
      if (t) localStorage.setItem(TOKEN_KEY, t);
      else localStorage.removeItem(TOKEN_KEY);
    } catch {}
  },
};

export class ApiError extends Error {
  constructor(message: string, public status: number) {
    super(message);
  }
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  const token = typeof window !== "undefined" ? tokenStore.get() : null;
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (init.body && !(init.body instanceof FormData) && !headers.has("Content-Type"))
    headers.set("Content-Type", "application/json");

  const res = await fetch(`${API_URL}/api${path}`, { ...init, headers, credentials: "include" });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(data.message || `Request failed (${res.status})`, res.status);
  return data as T;
}

// Common names for the rand ("RAND", "R") are mapped to its ISO 4217 code, ZAR.
const CURRENCY_ALIASES: Record<string, string> = { RAND: "ZAR", RANDS: "ZAR", R: "ZAR", ZA: "ZAR" };
const configured = (process.env.CURRENCY || "ZAR").trim().toUpperCase();
const requested = CURRENCY_ALIASES[configured] ?? configured;

// A fixed locale plus currencyDisplay "narrowSymbol" shows the local symbol for every visitor,
// e.g. ZAR -> "R 3,499.00" ($ for USD, € for EUR). Without it, browsers set to most languages show "ZAR 3,499.00".
// A fixed locale also keeps server-rendered and browser-rendered prices identical.
// An invalid code makes Intl throw, which would crash every page that shows a price,
// so fall back to rand (this is a South African store).
const makeFormat = (code: string) =>
  new Intl.NumberFormat("en", { style: "currency", currency: code, currencyDisplay: "narrowSymbol" });

const priceFormat = (() => {
  try {
    return makeFormat(requested);
  } catch {
    console.warn(`Invalid CURRENCY "${configured}"; using ZAR. Use an ISO 4217 code such as ZAR or USD.`);
    return makeFormat("ZAR");
  }
})();

export const formatPrice = (n: number) => priceFormat.format(n);
