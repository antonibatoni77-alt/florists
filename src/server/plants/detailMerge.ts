import type {
  GbifDistribution,
  PerenualDetail,
  PlantDetailResponse,
  PlantSource,
  TrefleDetail,
} from './types';
import { generateRecommendations } from './recommendations';

function toBool(value: number | boolean | undefined): boolean | undefined {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') return value === 1;
  return undefined;
}

export function mergePlantDetail(params: {
  scientificName: string;
  commonName?: string;
  imageUrl?: string;
  sources: PlantSource[];
  perenual: PerenualDetail | null;
  trefle: TrefleDetail | null;
  gbifDistributions: GbifDistribution[] | null;
}): PlantDetailResponse {
  const { scientificName, sources, perenual, trefle, gbifDistributions } = params;

  const commonName = params.commonName || perenual?.common_name || trefle?.common_name || undefined;
  const imageUrl =
    params.imageUrl ||
    perenual?.default_image?.regular_url ||
    perenual?.default_image?.medium_url ||
    trefle?.image_url ||
    trefle?.main_species?.image_url ||
    undefined;

  const watering =
    perenual?.watering || perenual?.watering_general_benchmark?.value
      ? {
          category: perenual?.watering,
          days: perenual?.watering_general_benchmark?.value,
        }
      : undefined;

  const growth = trefle?.main_species?.growth;
  const light =
    perenual?.sunlight?.length || typeof growth?.light === 'number'
      ? {
          perenualCategory: perenual?.sunlight?.[0],
          trefleScale: typeof growth?.light === 'number' ? growth.light : undefined,
        }
      : undefined;

  const minTempC = growth?.minimum_temperature?.deg_c ?? undefined;
  const maxTempC = growth?.maximum_temperature?.deg_c ?? undefined;
  const temperature =
    typeof minTempC === 'number' || typeof maxTempC === 'number' ? { minC: minTempC, maxC: maxTempC } : undefined;

  const phMin = growth?.ph_minimum ?? undefined;
  const phMax = growth?.ph_maximum ?? undefined;
  const soil = typeof phMin === 'number' || typeof phMax === 'number' ? { phMin, phMax } : undefined;

  const pruning =
    perenual?.pruning_month?.length || perenual?.pruning_count
      ? {
          months: perenual?.pruning_month,
          frequency: perenual?.pruning_count
            ? `${perenual.pruning_count.amount ?? ''} раз в ${perenual.pruning_count.interval ?? ''}`.trim()
            : undefined,
        }
      : undefined;

  const humans = toBool(perenual?.poisonous_to_humans);
  const pets = toBool(perenual?.poisonous_to_pets);
  const toxicity = humans !== undefined || pets !== undefined ? { humans, pets } : undefined;

  const origin = perenual?.origin && perenual.origin.length > 0 ? perenual.origin : undefined;

  const nativeRange = gbifDistributions
    ? Array.from(
        new Set(
          gbifDistributions
            .map((d) => d.country)
            .filter((c): c is string => Boolean(c))
        )
      )
    : undefined;

  const recommendations = generateRecommendations({
    sunlightCategories: perenual?.sunlight,
    minTempC,
  });

  return {
    scientificName,
    commonName,
    imageUrl,
    sources,
    watering,
    light,
    temperature,
    soil,
    pruning,
    toxicity,
    origin,
    nativeRange: nativeRange && nativeRange.length > 0 ? nativeRange : undefined,
    recommendations,
  };
}
