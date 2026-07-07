const NOMINATIM_BASE = 'https://nominatim.openstreetmap.org';
const USER_AGENT = 'LeTourYellowTracker/1.0 (tour-de-france-city-tracker)';

export interface OsmPlace {
  placeId: number;
  name: string;
  displayName: string;
  lat: number;
  lng: number;
  type: string;
}

export interface OsmSearchResult {
  places: OsmPlace[];
  query: string;
}

function parseNominatimItem(item: Record<string, string>): OsmPlace {
  return {
    placeId: Number(item.place_id),
    name: item.name || item.display_name.split(',')[0],
    displayName: item.display_name,
    lat: parseFloat(item.lat),
    lng: parseFloat(item.lon),
    type: item.type || item.class || 'place',
  };
}

export async function searchOsmPlaces(
  query: string,
  locale: 'en' | 'fr' = 'en',
  limit = 6,
): Promise<OsmSearchResult> {
  if (!query.trim()) return { places: [], query };

  const params = new URLSearchParams({
    q: query,
    format: 'json',
    addressdetails: '1',
    limit: String(limit),
    'accept-language': locale === 'fr' ? 'fr' : 'en',
    countrycodes: 'fr,es',
  });

  const res = await fetch(`${NOMINATIM_BASE}/search?${params}`, {
    headers: { 'Accept-Language': locale === 'fr' ? 'fr' : 'en', 'User-Agent': USER_AGENT },
  });

  if (!res.ok) throw new Error('Nominatim search failed');

  const data = (await res.json()) as Record<string, string>[];
  return {
    query,
    places: data.map(parseNominatimItem),
  };
}

export async function reverseGeocodeOsm(
  lat: number,
  lng: number,
  locale: 'en' | 'fr' = 'en',
): Promise<string | null> {
  const params = new URLSearchParams({
    lat: String(lat),
    lon: String(lng),
    format: 'json',
    zoom: '10',
    'accept-language': locale === 'fr' ? 'fr' : 'en',
  });

  const res = await fetch(`${NOMINATIM_BASE}/reverse?${params}`, {
    headers: { 'Accept-Language': locale === 'fr' ? 'fr' : 'en', 'User-Agent': USER_AGENT },
  });

  if (!res.ok) return null;

  const data = (await res.json()) as { display_name?: string; address?: { city?: string; town?: string; village?: string } };
  if (data.address) {
    return data.address.city ?? data.address.town ?? data.address.village ?? data.display_name?.split(',')[0] ?? null;
  }
  return data.display_name?.split(',')[0] ?? null;
}

export const OSM_TILE_LAYERS = {
  standard: {
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19,
  },
  france: {
    url: 'https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png',
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors · Tiles &copy; <a href="https://www.openstreetmap.fr/">OSM France</a>',
    maxZoom: 20,
    subdomains: 'abc',
  },
} as const;