import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { StickyCallButton } from "@/components/layout/sticky-call-button";
import { Chatbot } from "@/components/chatbot/chatbot";
import { ConsentBanner } from "@/components/analytics/consent-banner";

/**
 * Chrome for the main marketing site (header, footer, sticky call button,
 * chatbot, consent banner). Standalone pages such as /connect live outside
 * this route group so they render without it. URLs are unchanged: a route
 * group's folder name is not part of the path.
 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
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
    </>
  );
}
