import { SERVICE_AREAS } from "@/lib/constants";
import { slugify } from "@/lib/utils";

export type ServiceArea = (typeof SERVICE_AREAS)[number];

/** Normalise a city name so "St. Petersburg", "Saint Petersburg" and "St Petersburg" match. */
function normalizeCity(name: string): string {
  return name
    .toLowerCase()
    .replace(/\bsaint\b/g, "st")
    .replace(/['’.]/g, "")
    .replace(/\b(n|and)\b/g, "n")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const BY_NAME = new Map<string, ServiceArea>(
  SERVICE_AREAS.map((area) => [normalizeCity(area.city), area])
);

export function serviceAreaSlug(area: ServiceArea): string {
  return slugify(`${area.city} ${area.state}`);
}

export function findServiceAreaBySlug(slug: string): ServiceArea | undefined {
  return SERVICE_AREAS.find((area) => serviceAreaSlug(area) === slug);
}

/**
 * Match a visitor's IP-geolocated city to one of our listed service areas.
 * Only US / Florida visitors in a city we list get a match; everyone else
 * (unknown city, other state, unlisted town) gets `undefined` and sees the
 * generic page, so we never claim to serve a place we don't list.
 */
export function matchServiceArea(geo: {
  city?: string | null;
  country?: string | null;
  region?: string | null;
}): ServiceArea | undefined {
  if (!geo.city) return undefined;
  if (geo.country && geo.country !== "US") return undefined;
  if (geo.region && geo.region !== "FL") return undefined;

  let city = geo.city;
  try {
    // Vercel URL-encodes the city header (e.g. "St.%20Petersburg").
    city = decodeURIComponent(city);
  } catch {
    // keep the raw value
  }
  return BY_NAME.get(normalizeCity(city));
}
