import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { StickyCallButton } from "@/components/layout/sticky-call-button";
import { Chatbot } from "@/components/chatbot/chatbot";
import { LocalBusinessSchema } from "@/components/seo/json-ld";
import { SITE } from "@/lib/constants";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Script from "next/script";
import { GA_ID, CONSENT_DEFAULT_SCRIPT } from "@/lib/analytics";
import { AnalyticsEvents } from "@/components/analytics/analytics-events";
import { ConsentBanner } from "@/components/analytics/consent-banner";

// Owned by instakeypro.com@gmail.com (account "InstKey website Tag Manager").
const GTM_ID = "GTM-WZC7QS3Z";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.baseUrl),
  title: {
    default: "24 Hour Locksmith Tampa | Car Lockout $50, House Lockout $80",
    template: `%s | ${SITE.name}`,
  },
  description:
    "Locked out in Tampa Bay? Car lockouts from $50, house lockouts from $80. Open 24 hours including after midnight, weekends and holidays with no surcharge. Call for an arrival estimate. Call (954) 662-2972.",
  keywords: [
    "24 hour locksmith Tampa",
    "locksmith open now",
    "locksmith after midnight",
    "car lockout price",
    "house lockout price",
    "locksmith near me",
    "emergency locksmith",
    "car lockout",
    "car key replacement",
    "locksmith Tampa",
    "locksmith Tampa Bay",
    "mobile locksmith",
    "24 hour locksmith",
    "key fob programming",
    "smart lock installation",
  ],
  authors: [{ name: SITE.name, url: SITE.baseUrl }],
  creator: SITE.name,
  publisher: SITE.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.baseUrl,
    siteName: SITE.name,
    title: "24 Hour Locksmith Tampa | Car Lockout $50, House Lockout $80",
    description:
      "Car lockouts from $50, house lockouts from $80. Open 24 hours across Tampa Bay including after midnight, with no night or holiday surcharge.",
    images: [{ url: "/images/van.jpg", alt: `${SITE.name} mobile service` }],
  },
  twitter: {
    card: "summary_large_image",
    title: "24 Hour Locksmith Tampa | Car Lockout $50, House Lockout $80",
    description:
      "Car lockout $50, house lockout $80. Open 24 hours across Tampa Bay, no after-midnight surcharge. Call for an arrival estimate.",
    images: ["/images/van.jpg"],
  },
  alternates: {
    canonical: SITE.baseUrl,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        {/* Consent Mode v2 defaults: must run before GTM and gtag.js */}
        <script
          id="consent-default"
          dangerouslySetInnerHTML={{ __html: CONSENT_DEFAULT_SCRIPT }}
        />
        <LocalBusinessSchema />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
      </head>
      <body>
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
        />
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="pt-[calc(40px+5rem)] lg:pt-[calc(40px+5rem)]">
          {children}
        </main>
        <Footer />
        <StickyCallButton />
        <Chatbot />
        <ConsentBanner />
        <AnalyticsEvents />
        <Analytics />
        <SpeedInsights />
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4" strategy="afterInteractive">
              {`gtag('js', new Date());
gtag('config', '${GA_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
