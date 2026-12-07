import type { Metadata } from "next";
import { SITE } from "@/lib/constants";
import { CookieSettingsLink } from "@/components/analytics/consent-banner";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE.name} collects, uses and protects your information.`,
  alternates: { canonical: `${SITE.baseUrl}/privacy` },
};

export default function PrivacyPage() {
  return (
    <section className="container max-w-3xl py-16 text-gray-700 leading-relaxed">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
      <p className="text-sm text-gray-500 mb-8">Last updated: November 2026</p>

      <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-2">What we collect</h2>
      <p>
        When you request service by form or chat, we collect your name, phone
        number, service address, the service you need, and optionally your
        email and notes. We use this only to contact you, quote and complete
        the job. We do not sell your information.
      </p>

      <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-2">Analytics and cookies</h2>
      <p>
        We use Google Analytics to understand which pages help visitors reach
        us, such as how many people tap our phone number or send a request.
        We never send your name, phone number, email or address to Google
        Analytics. Advertising cookies stay off unless you choose
        &ldquo;Accept all&rdquo;. If your browser sends a Global Privacy
        Control signal, we treat it as &ldquo;Essential only&rdquo;. Visitors
        from the EU, UK and Switzerland are asked before any analytics
        cookies are set.
      </p>
      <p className="mt-3">
        You can change your choice at any time:{" "}
        <CookieSettingsLink className="underline text-brand-blue" />
      </p>

      <h2 className="text-xl font-semibold text-gray-900 mt-8 mb-2">Contact</h2>
      <p>
        Questions or requests to access or delete your information:{" "}
        <a href={`mailto:${SITE.email}`} className="underline text-brand-blue">
          {SITE.email}
        </a>{" "}
        or {SITE.phone}.
      </p>
    </section>
  );
}
