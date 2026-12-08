import { NextResponse, type NextRequest } from "next/server";
import { matchServiceArea, serviceAreaSlug } from "@/lib/geo";

/**
 * City personalisation for the homepage.
 *
 * Vercel adds the visitor's IP-based location as request headers. If the city
 * is one of our listed service areas, rewrite "/" to the pre-rendered city
 * variant (/local/<slug>). The browser URL stays "/", query strings are kept,
 * and every other visitor (including crawlers) gets the generic homepage.
 *
 * Only "/" is matched, so every other route (including /connect) is untouched.
 */
export function middleware(request: NextRequest) {
  const area = matchServiceArea({
    city: request.headers.get("x-vercel-ip-city"),
    country: request.headers.get("x-vercel-ip-country"),
    region: request.headers.get("x-vercel-ip-country-region"),
  });
  if (!area) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/local/${serviceAreaSlug(area)}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/"],
};
