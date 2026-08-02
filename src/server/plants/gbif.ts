import { fetchJson } from './http';
import type { GbifDistribution, GbifListItem } from './types';

interface GbifSearchResponse {
  results?: GbifListItem[];
}

interface GbifDistributionResponse {
  results?: GbifDistribution[];
}

/**
 * GBIF is fully open (no key). Used here only to cross-reference /
 * confirm species found via Perenual or Trefle (its free-text search is
 * noisy — synonyms, higher ranks, etc. — so we don't originate standalone
 * cards from it at the search step; full distribution data comes later on
 * the detail view).
 */
export async function searchGbif(query: string): Promise<GbifListItem[] | null> {
  const url = `https://api.gbif.org/v1/species/search?q=${encodeURIComponent(query)}&limit=20`;
  const data = await fetchJson<GbifSearchResponse>(url);
  if (!data) {
    return null;
  }

  return Array.isArray(data.results) ? data.results : [];
}

/** Finds the best-matching GBIF taxon key for a scientific name, if any. */
export async function findGbifKey(scientificName: string): Promise<number | null> {
  const results = await searchGbif(scientificName);
  if (!results) {
    return null;
  }

  const normalized = scientificName.trim().toLowerCase();
  const exactMatch = results.find(
    (r) => (r.canonicalName || r.scientificName || '').trim().toLowerCase() === normalized
  );

  return exactMatch?.key ?? results[0]?.key ?? null;
}

/** Returns `null` when the source is unavailable (network / error). */
export async function getGbifDistributions(taxonKey: number): Promise<GbifDistribution[] | null> {
  const url = `https://api.gbif.org/v1/species/${taxonKey}/distributions`;
  const data = await fetchJson<GbifDistributionResponse>(url);
  if (!data) {
    return null;
  }

  return Array.isArray(data.results) ? data.results : [];
}
