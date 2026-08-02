export type PlantSource = 'Perenual' | 'Trefle' | 'GBIF';

export interface PlantSearchResult {
  /** Normalized scientific name, used as a stable react key / future detail lookup id. */
  id: string;
  scientificName: string;
  commonName?: string;
  imageUrl?: string;
  sources: PlantSource[];
  /** Raw Perenual watering category, e.g. "Frequent" | "Average" | "Minimum". */
  watering?: string;
  /** Raw Perenual sunlight categories, e.g. ["full_sun"]. */
  sunlight?: string[];
  perenualId?: number;
  trefleId?: number;
  gbifKey?: number;
}

export interface SearchPlantsResponse {
  results: PlantSearchResult[];
  sourceStatus: {
    perenual: boolean;
    trefle: boolean;
    gbif: boolean;
  };
}

export interface PerenualListItem {
  id: number;
  common_name?: string;
  scientific_name?: string[];
  other_name?: string[];
  watering?: string;
  sunlight?: string[];
  default_image?: {
    regular_url?: string;
    medium_url?: string;
    original_url?: string;
    thumbnail?: string;
  } | null;
}

export interface TrefleListItem {
  id: number;
  common_name?: string;
  scientific_name?: string;
  image_url?: string;
}

export interface GbifListItem {
  key: number;
  scientificName?: string;
  canonicalName?: string;
  rank?: string;
}

export interface PerenualWateringBenchmark {
  value?: string;
  unit?: string;
}

export interface PerenualPruningCount {
  amount?: number;
  interval?: string;
}

export interface PerenualDetail {
  id: number;
  common_name?: string;
  scientific_name?: string[];
  watering?: string;
  watering_general_benchmark?: PerenualWateringBenchmark | null;
  sunlight?: string[];
  pruning_month?: string[];
  pruning_count?: PerenualPruningCount | null;
  poisonous_to_humans?: number | boolean;
  poisonous_to_pets?: number | boolean;
  origin?: string[] | null;
  default_image?: {
    regular_url?: string;
    medium_url?: string;
    original_url?: string;
  } | null;
}

export interface TrefleGrowth {
  minimum_temperature?: { deg_c?: number } | null;
  maximum_temperature?: { deg_c?: number } | null;
  ph_minimum?: number | null;
  ph_maximum?: number | null;
  light?: number | null;
}

export interface TrefleDetail {
  id: number;
  common_name?: string;
  scientific_name?: string;
  image_url?: string;
  main_species?: {
    growth?: TrefleGrowth | null;
    image_url?: string;
  } | null;
}

export interface GbifDistribution {
  country?: string;
  locality?: string;
  establishmentMeans?: string;
}

export interface PlantDetailResponse {
  scientificName: string;
  commonName?: string;
  imageUrl?: string;
  sources: PlantSource[];
  watering?: {
    category?: string;
    days?: string;
  };
  light?: {
    perenualCategory?: string;
    trefleScale?: number;
  };
  temperature?: {
    minC?: number;
    maxC?: number;
  };
  soil?: {
    phMin?: number;
    phMax?: number;
  };
  pruning?: {
    months?: string[];
    frequency?: string;
  };
  toxicity?: {
    humans?: boolean;
    pets?: boolean;
  };
  origin?: string[];
  nativeRange?: string[];
  recommendations: string[];
}
