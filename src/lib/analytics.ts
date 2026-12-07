/**
 * Analytics helpers for GA4 (gtag) + GTM (dataLayer).
 *
 * Rules:
 * - Never send personal data (name, phone, email, address, notes) to GA4.
 * - Every event goes to gtag (GA4 property G-L25QNKD029) AND is mirrored to the
 *   dataLayer as `ikp_<event>` so GTM / Google Ads tags can reuse it.
 */

export const GA_ID = "G-L25QNKD029";
export const CONSENT_STORAGE_KEY = "ikp_consent_v1";
export const OPEN_CONSENT_EVENT = "ikp:open-consent";

export type ConsentChoice = "all" | "essential";

type GtagFn = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: GtagFn;
  }
  interface Navigator {
    globalPrivacyControl?: boolean;
  }
}

function gtag(...args: unknown[]) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag === "function") {
    window.gtag(...args);
    return;
  }
  // gtag.js only reads Arguments objects from the dataLayer, not arrays.
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
}

/** Page context shared by every event. */
export function pageContext(pathname?: string) {
  const path =
    pathname ?? (typeof window !== "undefined" ? window.location.pathname : "/");
  const parts = path.split("/").filter(Boolean);
  let page_type = "other";
  let service_area: string | undefined;

  if (parts.length === 0) page_type = "home";
  else if (parts[0] === "service-areas") {
    page_type = parts[1] ? "service_area" : "service_area_index";
    service_area = parts[1];
  } else if (
    ["automotive", "residential", "commercial", "smart-solutions"].includes(
      parts[0]
    )
  )
    page_type = "service";
  else if (parts[0] === "contact") page_type = "contact";
  else if (parts[0] === "connect") page_type = "connect";

  // Homepage city variant (see src/middleware.ts): the URL stays "/", so read
  // the city from the hero instead. Lets GA4 compare personalised vs generic.
  const local_city =
    page_type === "home" && typeof document !== "undefined"
      ? document.querySelector<HTMLElement>("[data-local-city]")?.dataset
          .localCity
      : undefined;

  return {
    page_type,
    ...(service_area ? { service_area } : {}),
    ...(local_city ? { local_city } : {}),
  };
}

export function trackEvent(
  name: string,
  params: Record<string, string | number | boolean | undefined> = {}
) {
  const clean: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries({ ...pageContext(), ...params })) {
    if (v !== undefined && v !== "") clean[k] = v;
  }
  gtag("event", name, clean);
  if (typeof window !== "undefined") {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: `ikp_${name}`, ...clean });
  }
}

/**
 * Lead events. `generate_lead` fires for every successful request;
 * `qualify_lead` only when the address was verified via Google Places
 * (the same rule the backend uses for `address_verified`).
 */
export function trackLead(opts: {
  lead_source: "web_form" | "chatbot";
  service_type?: string;
  has_email?: boolean;
  address_verified?: boolean;
  form_location?: string;
}) {
  const lead_type = opts.has_email ? "quote" : "callback";
  const base = {
    lead_source: opts.lead_source,
    service_type: opts.service_type,
    lead_type,
    form_location: opts.form_location,
    address_verified: opts.address_verified ? "yes" : "no",
  };
  trackEvent("generate_lead", base);
  if (lead_type === "quote") trackEvent("quote_request", base);
  if (opts.address_verified) trackEvent("qualify_lead", base);
}

// ─── Consent ──────────────────────────────────────────────────────────────────

export function readConsent(): ConsentChoice | null {
  try {
    const v = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return v === "all" || v === "essential" ? v : null;
  } catch {
    return null;
  }
}

export function saveConsent(choice: ConsentChoice) {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {
    /* storage unavailable: choice applies to this page view only */
  }
  const granted = choice === "all" ? "granted" : "denied";
  gtag("consent", "update", {
    analytics_storage: granted,
    ad_storage: granted,
    ad_user_data: granted,
    ad_personalization: granted,
  });
  window.dataLayer?.push({ event: "ikp_consent_update", consent_choice: choice });
}

export function openConsentSettings() {
  window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}

/**
 * Inline script that must run before GTM / gtag.js load.
 * - EEA, UK, CH: everything denied until the visitor opts in.
 * - Elsewhere (US): analytics on, all advertising signals off until opt-in.
 * - Global Privacy Control or a saved "essential" choice: everything denied.
 */
export const CONSENT_DEFAULT_SCRIPT = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', {
  ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
  analytics_storage: 'denied', functionality_storage: 'granted', security_storage: 'granted',
  wait_for_update: 500,
  region: ['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH']
});
gtag('consent', 'default', {
  ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
  analytics_storage: 'granted', functionality_storage: 'granted', security_storage: 'granted'
});
gtag('set', 'ads_data_redaction', true);
(function(){
  var c = null;
  try { c = localStorage.getItem('${CONSENT_STORAGE_KEY}'); } catch (e) {}
  if (navigator.globalPrivacyControl === true && c !== 'all') c = 'essential';
  if (c === 'all' || c === 'essential') {
    var g = c === 'all' ? 'granted' : 'denied';
    gtag('consent', 'update', { analytics_storage: g, ad_storage: g, ad_user_data: g, ad_personalization: g });
  }
})();
`;
