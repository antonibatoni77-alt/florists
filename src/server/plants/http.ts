/**
 * Fetch helper shared by all three plant data source clients.
 * Times out and never throws on network/parse issues — callers get `null`
 * back, which the search query treats as "source unavailable" rather than
 * a hard error (so one flaky API never breaks the whole search).
 */
export async function fetchJson<T>(url: string, timeoutMs = 8000): Promise<T | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) {
      return null;
    }
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
