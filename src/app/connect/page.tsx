import type { Metadata, Viewport } from "next";
import Image from "next/image";
import {
  Building2,
  Car,
  Globe,
  Home,
  MessageSquare,
  Phone,
  Smartphone,
  Star,
  UserPlus,
} from "lucide-react";
import { BUSINESS_PROFILES } from "@/lib/constants";

/**
 * /connect — landing page for the QR code printed on business cards.
 *
 * - Must stay at exactly /connect: printed cards point here.
 * - Fully static (no searchParams), so UTM query strings pass through
 *   untouched and GA4 reads them from the page URL.
 * - Rendered outside the (site) route group: no header, footer, chatbot,
 *   sticky call bar or consent popup, so Call is visible without scrolling.
 * - Button clicks are tracked by <AnalyticsEvents> via data-track-button.
 */

const PHONE_DISPLAY = "(954) 662-2972";
const PHONE_E164 = "+19546622972";
const WEBSITE_URL = "https://instakeypro.com";

export const metadata: Metadata = {
  title: { absolute: "InstaKey Pro | 24/7 Mobile Locksmith" },
  description:
    "InstaKey Pro, 24/7 Mobile Locksmith. Fast, reliable, licensed & insured. Call or text (954) 662-2972. Car Lockout from $50, House Lockout from $80.",
  robots: {
    index: false,
    follow: true,
    googleBot: { index: false, follow: true },
  },
  alternates: { canonical: "/connect" },
  openGraph: {
    title: "InstaKey Pro | 24/7 Mobile Locksmith",
    description: "Fast, reliable, licensed & insured. Call (954) 662-2972.",
    url: "/connect",
  },
  twitter: {
    card: "summary_large_image",
    title: "InstaKey Pro | 24/7 Mobile Locksmith",
    description: "Fast, reliable, licensed & insured. Call (954) 662-2972.",
  },
};

export const viewport: Viewport = {
  themeColor: "#1f4e79",
};

const secondary =
  "flex min-h-[52px] items-center justify-center gap-2 rounded-xl px-3 text-[15px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-orange";

export default function ConnectPage() {
  return (
    <main
      id="main-content"
      data-track-location="connect"
      className="mx-auto flex min-h-[100svh] w-full max-w-md flex-col bg-white px-4 pb-4 pt-[max(1rem,env(safe-area-inset-top))] text-brand-blue"
    >
      {/* 1. Logo + tagline */}
      <header className="text-center">
        <Image
          src="/images/logo.png"
          alt="InstaKey Pro Locksmith"
          width={2832}
          height={800}
          priority
          sizes="240px"
          className="mx-auto h-auto w-[220px]"
        />
        <h1 className="mt-2 text-2xl font-extrabold leading-tight">
          24/7 Mobile Locksmith
        </h1>
        <p className="mt-0.5 text-sm text-slate-600">
          Fast, reliable, licensed &amp; insured.
        </p>
      </header>

      {/* 2. Buttons */}
      <nav aria-label="Contact InstaKey Pro" className="mt-4 flex flex-col gap-2.5">
        <a
          href={`tel:${PHONE_E164}`}
          data-track-button="call"
          className="flex min-h-[64px] items-center justify-center gap-3 rounded-2xl bg-brand-orange px-4 text-brand-blue shadow-cta transition-colors hover:bg-brand-orange-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue"
        >
          <Phone className="h-6 w-6 shrink-0" aria-hidden="true" strokeWidth={2.5} />
          <span className="flex flex-col items-start leading-tight">
            <span className="text-xl font-extrabold">Call now</span>
            <span className="text-base font-semibold">{PHONE_DISPLAY}</span>
          </span>
        </a>

        <div className="grid grid-cols-2 gap-2.5">
          <a
            href={`sms:${PHONE_E164}`}
            data-track-button="text"
            className={`${secondary} bg-brand-blue text-white hover:bg-brand-blue-hover`}
          >
            <MessageSquare className="h-5 w-5 shrink-0" aria-hidden="true" />
            Text us
          </a>
          <a
            href="/instakey-pro.vcf"
            data-track-button="save_contact"
            className={`${secondary} bg-brand-blue text-white hover:bg-brand-blue-hover`}
          >
            <UserPlus className="h-5 w-5 shrink-0" aria-hidden="true" />
            Save contact
          </a>
          <a
            href={BUSINESS_PROFILES.googleReview}
            target="_blank"
            rel="noopener"
            data-track-button="review"
            className={`${secondary} border-2 border-brand-blue text-brand-blue hover:bg-brand-blue-lighter`}
          >
            <Star className="h-5 w-5 shrink-0" aria-hidden="true" />
            Leave a review
          </a>
          <a
            href={WEBSITE_URL}
            data-track-button="website"
            className={`${secondary} border-2 border-brand-blue text-brand-blue hover:bg-brand-blue-lighter`}
          >
            <Globe className="h-5 w-5 shrink-0" aria-hidden="true" />
            Visit website
          </a>
        </div>
      </nav>

      {/* 3. Price highlights */}
      <section aria-label="Prices" className="mt-4 grid grid-cols-2 gap-2.5">
        <div className="rounded-xl bg-brand-orange-light px-3 py-2 text-center">
          <Car className="mx-auto h-5 w-5 text-brand-orange-hover" aria-hidden="true" />
          <p className="mt-0.5 text-sm font-semibold">Car Lockout</p>
          <p className="text-sm">
            from <span className="text-lg font-extrabold">$50</span>
          </p>
        </div>
        <div className="rounded-xl bg-brand-orange-light px-3 py-2 text-center">
          <Home className="mx-auto h-5 w-5 text-brand-orange-hover" aria-hidden="true" />
          <p className="mt-0.5 text-sm font-semibold">House Lockout</p>
          <p className="text-sm">
            from <span className="text-lg font-extrabold">$80</span>
          </p>
        </div>
      </section>

      {/* 4. Services */}
      <section aria-label="Services" className="mt-4">
        <ul className="grid grid-cols-4 gap-1.5 text-center text-[11px] font-semibold leading-tight">
          {[
            { label: "Automotive", Icon: Car },
            { label: "Residential", Icon: Home },
            { label: "Commercial", Icon: Building2 },
            { label: "Smart Locks", Icon: Smartphone },
          ].map(({ label, Icon }) => (
            <li
              key={label}
              className="flex flex-col items-center gap-1 rounded-lg bg-brand-blue-lighter/60 px-1 py-2"
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
              {label}
            </li>
          ))}
        </ul>
      </section>

      {/* 5. Footer */}
      <footer className="mt-auto pt-4 text-center text-sm text-slate-600">
        <p>
          <a href={`tel:${PHONE_E164}`} data-track-button="footer_phone" className="font-semibold text-brand-blue underline-offset-2 hover:underline">
            {PHONE_DISPLAY}
          </a>
          <span aria-hidden="true"> · </span>
          <a href={WEBSITE_URL} data-track-button="footer_website" className="font-semibold text-brand-blue underline-offset-2 hover:underline">
            instakeypro.com
          </a>
        </p>
        <p className="mt-0.5">Available 24/7</p>
      </footer>
    </main>
  );
}
