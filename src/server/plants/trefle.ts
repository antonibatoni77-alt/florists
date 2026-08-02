import { fetchJson } from './http';
import type { TrefleDetail, TrefleListItem } from './types';

interface TrefleSearchResponse {
  data?: TrefleListItem[];
}

interface TrefleDetailResponse {
  data?: TrefleDetail;
}

/** Returns `null` when the source is unavailable (no token / network / error). */
export async function searchTrefle(query: string, apiToken: string | undefined): Promise<TrefleListItem[] | null> {
  if (!apiToken) {
    return null;
  }

  const url = `https://trefle.io/api/v1/plants/search?token=${encodeURIComponent(apiToken)}&q=${encodeURIComponent(query)}`;
  const data = await fetchJson<TrefleSearchResponse>(url);
  if (!data) {
    return null;
  }

  return Array.isArray(data.data) ? data.data : [];
}

/** Returns `null` when the source is unavailable (no token / network / error). */
export async function getTrefleDetail(id: number, apiToken: string | undefined): Promise<TrefleDetail | null> {
  if (!apiToken) {
    return null;
  }

  const url = `https://trefle.io/api/v1/plants/${id}?token=${encodeURIComponent(apiToken)}`;
  const data = await fetchJson<TrefleDetailResponse>(url);
  return data?.data ?? null;
}
