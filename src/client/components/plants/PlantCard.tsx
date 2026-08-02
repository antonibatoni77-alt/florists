import type { CSSProperties } from 'react';
import { LeafPlaceholder } from './LeafPlaceholder';
import { WaterDrops, SunArc } from './PlantMeters';
import { getWaterLevel, getWaterLabel, getLightInfo } from '@/client/lib/plantMeta';

export interface PlantCardData {
  id: string;
  scientificName: string;
  commonName?: string;
  imageUrl?: string;
  sources: string[];
  watering?: string;
  sunlight?: string[];
  perenualId?: number;
  trefleId?: number;
  gbifKey?: number;
}

interface PlantCardProps {
  plant: PlantCardData;
  style?: CSSProperties;
  onClick?: () => void;
}

export function PlantCard({ plant, style, onClick }: PlantCardProps) {
  const waterLevel = getWaterLevel(plant.watering);
  const waterLabel = getWaterLabel(plant.watering);
  const light = getLightInfo(plant.sunlight);
  const showCommonName =
    plant.commonName && plant.commonName.toLowerCase().trim() !== plant.scientificName.toLowerCase().trim();

  return (
    <button
      type="button"
      onClick={onClick}
      className="animate-fade-in-up text-left rounded-2xl bg-swamp-900 border border-swamp-700 overflow-hidden shadow-lg shadow-black/30 flex flex-col cursor-pointer transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-moss-400 focus-visible:ring-offset-2 focus-visible:ring-offset-swamp-950"
      style={style}
    >
      <div className="aspect-[4/3] w-full">
        {plant.imageUrl ? (
          <img
            src={plant.imageUrl}
            alt={plant.scientificName}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <LeafPlaceholder seed={plant.id} className="w-full h-full" />
        )}
      </div>

      <div className="flex flex-col gap-2 p-4 flex-1">
        <div>
          <h3 className="font-display italic text-lg text-parchment-100 leading-snug">
            {plant.scientificName}
          </h3>
          {showCommonName && (
            <p className="text-sm text-parchment-300 truncate">{plant.commonName}</p>
          )}
        </div>

        {(waterLevel || light) && (
          <div className="flex flex-wrap items-center gap-2 mt-auto pt-1">
            {waterLevel && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-swamp-800 px-2.5 py-1 text-xs text-parchment-300">
                <WaterDrops level={waterLevel} />
                {waterLabel}
              </span>
            )}
            {light && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-swamp-800 px-2.5 py-1 text-xs text-parchment-300">
                <SunArc level={light.level} />
                {light.label}
              </span>
            )}
          </div>
        )}

        <p className="text-[11px] uppercase tracking-wide text-parchment-500 pt-1">
          {plant.sources.join(' · ')}
        </p>
      </div>
    </button>
  );
}
