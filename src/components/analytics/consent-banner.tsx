"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  OPEN_CONSENT_EVENT,
  readConsent,
  saveConsent,
  type ConsentChoice,
} from "@/lib/analytics";

/**
 * Small, non-blocking consent banner. Sits above the mobile "Call Now" button
 * so it never hides the phone CTA. Hidden for visitors who already chose, or
 * whose browser sends Global Privacy Control (treated as "essential only").
 */
export function ConsentBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const gpc = navigator.globalPrivacyControl === true;
    if (!readConsent() && !gpc) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  function choose(choice: ConsentChoice) {
    saveConsent(choice);
    setOpen(false);
  }

  if (!open) return null;

  return (
    <div
      role="region"
      aria-label="Cookie preferences"
      className="fixed inset-x-3 bottom-24 z-[60] sm:left-auto sm:right-6 sm:max-w-sm lg:bottom-6 rounded-xl border border-gray-200 bg-white p-4 shadow-2xl text-sm text-gray-700"
    >
      <p>
        We use cookies to see which pages help people reach us. Advertising
        cookies stay off unless you allow them.{" "}
        <Link href="/privacy" className="underline text-brand-blue">
          Privacy policy
        </Link>
      </p>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => choose("essential")}
          className="flex-1 rounded-lg border border-gray-300 px-3 py-2 font-medium hover:bg-gray-50"
        >
          Essential only
        </button>
        <button
          type="button"
          onClick={() => choose("all")}
          className="flex-1 rounded-lg bg-brand-blue px-3 py-2 font-medium text-white hover:bg-brand-blue-hover"
        >
          Accept all
        </button>
      </div>
    </div>
  );
}

export function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
    >
      Cookie Settings
    </button>
  );
}
