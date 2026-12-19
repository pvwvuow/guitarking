/* GuitarKing analytics — privacy-friendly, no cookies, no fingerprinting.
   Fill in ONE of these (docs/ANALYTICS.md) and rebuild; empty = off,
   nothing is loaded and no request is made.
   Recommended: GoatCounter (free, daily visits dashboard). */
export const GOATCOUNTER_CODE = "guitarking"; // e.g. "guitarking" -> guitarking.goatcounter.com
export const CLOUDFLARE_ANALYTICS_TOKEN = ""; // Web Analytics beacon token
export const UMAMI_WEBSITE_ID = ""; // Umami Cloud website id

export type AnalyticsProvider = "goatcounter" | "cloudflare" | "umami" | null;
export const analyticsProvider: AnalyticsProvider = GOATCOUNTER_CODE
  ? "goatcounter"
  : CLOUDFLARE_ANALYTICS_TOKEN
    ? "cloudflare"
    : UMAMI_WEBSITE_ID
      ? "umami"
      : null;

export const analyticsDashboard =
  analyticsProvider === "goatcounter"
    ? `https://${GOATCOUNTER_CODE}.goatcounter.com/`
    : analyticsProvider === "cloudflare"
      ? "https://dash.cloudflare.com/?to=/:account/web-analytics"
      : analyticsProvider === "umami"
        ? "https://cloud.umami.is/"
        : null;
