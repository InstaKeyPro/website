import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeContent, homeMetadata } from "@/components/sections/home-content";
import { SERVICE_AREAS } from "@/lib/constants";
import { findServiceAreaBySlug, serviceAreaSlug } from "@/lib/geo";

/**
 * City variants of the homepage. Visitors never see this URL: the middleware
 * rewrites "/" here when their IP city is a listed service area. They carry the
 * homepage's metadata, including its canonical ("/"), and are left indexable on
 * purpose: a noindex here would be served at "/" to Tampa Bay visitors and
 * crawlers, contradicting the homepage. The canonical consolidates /local/* into
 * "/", and /local/* is not in the sitemap.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_AREAS.map((area) => ({ city: serviceAreaSlug(area) }));
}

export const metadata: Metadata = homeMetadata;

export default function LocalHomePage({ params }: { params: { city: string } }) {
  const area = findServiceAreaBySlug(params.city);
  if (!area) notFound();
  return <HomeContent city={{ name: area.city, slug: params.city }} />;
}
