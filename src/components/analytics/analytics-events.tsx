"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackEvent } from "@/lib/analytics";

/** Best-effort label for where on the page a link was clicked. */
function linkLocation(el: Element): string {
  const tagged = el.closest("[data-track-location]");
  if (tagged) return tagged.getAttribute("data-track-location") || "unknown";
  if (el.closest("header")) return "header";
  if (el.closest("footer")) return "footer";
  const section = el.closest("section");
  if (section) {
    if (section.id) return section.id;
    const h = section.querySelector("h1, h2");
    if (h?.textContent)
      return h.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").slice(0, 40);
  }
  return "body";
}

/**
 * Site-wide, delegated tracking:
 * - phone_click      every tel: link (key event)
 * - email_click      every mailto: link
 * - quote_cta_click  any link to /contact ("Get a Quote", "Request Service")
 * - service_area_engaged  on /service-areas/<city>: 50% scroll or 30s visible, once per page
 * - connect_click    any element with data-track-button="<name>" (the /connect
 *                    business card page), sent as { button: <name> }. tel:
 *                    links there also send phone_click as above.
 */
export function AnalyticsEvents() {
  const pathname = usePathname();

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const location = linkLocation(a);
      const link_text = (a.textContent || "").trim().slice(0, 60);
      const button = a.getAttribute("data-track-button");
      if (button) trackEvent("connect_click", { button, link_location: location });

      if (href.startsWith("tel:")) {
        trackEvent("phone_click", { link_location: location, link_text });
      } else if (href.startsWith("mailto:")) {
        trackEvent("email_click", { link_location: location });
      } else if (/^(https?:\/\/(www\.)?instakeypro\.com)?\/contact\/?(\?|#|$)/.test(href)) {
        trackEvent("quote_cta_click", { link_location: location, link_text });
      }
    }
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  useEffect(() => {
    const parts = pathname.split("/").filter(Boolean);
    if (parts[0] !== "service-areas" || !parts[1]) return;

    let fired = false;
    let visibleMs = 0;
    let last = Date.now();
    const fire = (trigger: string) => {
      if (fired) return;
      fired = true;
      trackEvent("service_area_engaged", { engagement_trigger: trigger });
    };

    const onScroll = () => {
      const doc = document.documentElement;
      const depth = (window.scrollY + window.innerHeight) / doc.scrollHeight;
      if (depth >= 0.5) fire("scroll_50");
    };
    const tick = window.setInterval(() => {
      const now = Date.now();
      if (document.visibilityState === "visible") visibleMs += now - last;
      last = now;
      if (visibleMs >= 30_000) fire("time_30s");
    }, 1000);

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearInterval(tick);
    };
  }, [pathname]);

  return null;
}
