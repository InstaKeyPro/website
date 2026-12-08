import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomeContent, homeMetadata } from "@/components/sections/home-content";
import { SERVICE_AREAS } from "@/lib/constants";
import { findServiceAreaBySlug, serviceAreaSlug } from "@/lib/geo";

/**
 * City variants of the homepage. Visitors never see this URL: the middleware
 * rewrites "/" here when their IP city is a listed service area. The pages are
 * noindex with the homepage as canonical, so search engines only index "/".
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_AREAS.map((area) => ({ city: serviceAreaSlug(area) }));
}

export const metadata: Metadata = {
  ...homeMetadata,
  robots: { index: false, follow: true },
};

export default function LocalHomePage({ params }: { params: { city: string } }) {
  const area = findServiceAreaBySlug(params.city);
  if (!area) notFound();
  return <HomeContent city={{ name: area.city, slug: params.city }} />;
}
