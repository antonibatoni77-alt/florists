/** Derives display-friendly watering/light info from raw Perenual category strings. */

export function getWaterLevel(watering?: string): 1 | 2 | 3 | undefined {
  if (!watering) return undefined;
  const value = watering.toLowerCase();
  if (value.includes('minimum')) return 1;
  if (value.includes('average') || value.includes('medium')) return 2;
  if (value.includes('frequent')) return 3;
  return undefined;
}

export function getWaterLabel(watering?: string): string | undefined {
  const level = getWaterLevel(watering);
  if (!level) return undefined;
  return { 1: 'редкий полив', 2: 'умеренный полив', 3: 'частый полив' }[level];
}

interface LightInfo {
  level: 1 | 2 | 3;
  label: string;
  icon: string;
}

export function getLightInfo(sunlight?: string[]): LightInfo | undefined {
  if (!sunlight || sunlight.length === 0) return undefined;
  const value = sunlight.join(' ').toLowerCase();

  if (value.includes('full_sun') || value.includes('full sun')) {
    return { level: 3, label: 'яркое солнце', icon: '☀️' };
  }
  if (value.includes('part') || value.includes('filtered')) {
    return { level: 2, label: 'полутень', icon: '🌤️' };
  }
  if (value.includes('shade')) {
    return { level: 1, label: 'тень', icon: '🌑' };
  }
  return undefined;
}
