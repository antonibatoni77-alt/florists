import type { GbifListItem, PerenualListItem, PlantSearchResult, TrefleListItem } from './types';

function normalizeName(name: string): string {
  return name.trim().toLowerCase().replace(/\s+/g, ' ');
}

/**
 * Merges results from all three sources into one card per distinct
 * scientific name (case/whitespace-insensitive match). Perenual and Trefle
 * can each originate a card; GBIF only cross-references existing cards
 * (adds its badge) since its free-text search is too noisy to originate
 * standalone results from.
 */
export function mergeResults(
  perenual: PerenualListItem[],
  trefle: TrefleListItem[],
  gbif: GbifListItem[]
): PlantSearchResult[] {
  const byName = new Map<string, PlantSearchResult>();

  for (const item of perenual) {
    const scientificName = item.scientific_name?.[0];
    if (!scientificName) continue;

    const key = normalizeName(scientificName);
    const image =
      item.default_image?.regular_url ||
      item.default_image?.medium_url ||
      item.default_image?.original_url ||
      undefined;

    byName.set(key, {
      id: key,
      scientificName,
      commonName: item.common_name || undefined,
      imageUrl: image,
      sources: ['Perenual'],
      watering: item.watering,
      sunlight: item.sunlight,
      perenualId: item.id,
    });
  }

  for (const item of trefle) {
    const scientificName = item.scientific_name;
    if (!scientificName) continue;

    const key = normalizeName(scientificName);
    const existing = byName.get(key);

    if (existing) {
      existing.sources.push('Trefle');
      existing.trefleId = item.id;
      existing.commonName = existing.commonName || item.common_name || undefined;
      existing.imageUrl = existing.imageUrl || item.image_url || undefined;
    } else {
      byName.set(key, {
        id: key,
        scientificName,
        commonName: item.common_name || undefined,
        imageUrl: item.image_url || undefined,
        sources: ['Trefle'],
        trefleId: item.id,
      });
    }
  }

  for (const item of gbif) {
    const scientificName = item.canonicalName || item.scientificName;
    if (!scientificName) continue;

    const key = normalizeName(scientificName);
    const existing = byName.get(key);
    if (existing && !existing.sources.includes('GBIF')) {
      existing.sources.push('GBIF');
      existing.gbifKey = item.key;
    }
  }

  return Array.from(byName.values()).sort(
    (a, b) => b.sources.length - a.sources.length || a.scientificName.localeCompare(b.scientificName)
  );
}
