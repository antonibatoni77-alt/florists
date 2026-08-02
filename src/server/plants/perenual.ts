import { fetchJson } from './http';
import type { PerenualDetail, PerenualListItem } from './types';

interface PerenualSearchResponse {
  data?: PerenualListItem[];
}

/** Returns `null` when the source is unavailable (no key / network / error). */
export async function searchPerenual(query: string, apiKey: string | undefined): Promise<PerenualListItem[] | null> {
  if (!apiKey) {
    return null;
  }

  const url = `https://perenual.com/api/v2/species-list?key=${encodeURIComponent(apiKey)}&q=${encodeURIComponent(query)}`;
  const data = await fetchJson<PerenualSearchResponse>(url);
  if (!data) {
    return null;
  }

  return Array.isArray(data.data) ? data.data : [];
}

/** Returns `null` when the source is unavailable (no key / network / error). */
export async function getPerenualDetail(id: number, apiKey: string | undefined): Promise<PerenualDetail | null> {
  if (!apiKey) {
    return null;
  }

  const url = `https://perenual.com/api/v2/species/details/${id}?key=${encodeURIComponent(apiKey)}`;
  return fetchJson<PerenualDetail>(url);
}
