"use client";

import type { ReactNode } from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import {
  ArrowLeft,
  Droplet,
  Sun,
  Thermometer,
  FlaskConical,
  Scissors,
  Skull,
  Globe2,
  MapPinned,
  Compass,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { cn } from "@/client/lib/utils";
import { IconButton } from "@/client/components/ui/IconButton";
import { LeafPlaceholder } from "./LeafPlaceholder";
import { WaterDrops, SunArc } from "./PlantMeters";
import { getWaterLevel, getLightInfo } from "@/client/lib/plantMeta";
import type { PlantCardData } from "./PlantCard";

interface PlantDetailResponse {
  scientificName: string;
  commonName?: string;
  imageUrl?: string;
  sources: string[];
  watering?: { category?: string; days?: string };
  light?: { perenualCategory?: string; trefleScale?: number };
  temperature?: { minC?: number; maxC?: number };
  soil?: { phMin?: number; phMax?: number };
  pruning?: { months?: string[]; frequency?: string };
  toxicity?: { humans?: boolean; pets?: boolean };
  origin?: string[];
  nativeRange?: string[];
  recommendations: string[];
}

interface PlantDetailViewProps {
  plant: PlantCardData & { perenualId?: number; trefleId?: number; gbifKey?: number };
  onClose: () => void;
}

export function PlantDetailView({ plant, onClose }: PlantDetailViewProps) {
  const { data, isLoading } = useQuery({
    queryKey: ['plantDetail', plant.scientificName, plant.perenualId, plant.trefleId, plant.gbifKey],
    queryFn: async (): Promise<PlantDetailResponse> => {
      const res = await fetch('/api/plant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scientificName: plant.scientificName,
          commonName: plant.commonName,
          imageUrl: plant.imageUrl,
          sources: plant.sources,
          perenualId: plant.perenualId,
          trefleId: plant.trefleId,
          gbifKey: plant.gbifKey,
        }),
      });
      if (!res.ok) throw new Error('Detail request failed');
      return res.json();
    },
  });

  const showCommonName =
    plant.commonName && plant.commonName.toLowerCase().trim() !== plant.scientificName.toLowerCase().trim();

  return (
    <BaseDialog.Root open onOpenChange={(open) => !open && onClose()}>
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="fixed inset-0 z-40 bg-black/60 transition-opacity data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <BaseDialog.Popup
          className={cn(
            "fixed inset-0 z-50 flex flex-col overflow-y-auto bg-swamp-900 text-parchment-100 outline-none",
            "md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-2xl md:max-h-[85vh] md:rounded-3xl md:border md:border-swamp-700 md:shadow-2xl md:shadow-black/50",
            "data-[starting-style]:opacity-0 data-[starting-style]:scale-95 data-[ending-style]:opacity-0 data-[ending-style]:scale-95 transition-all duration-300 animate-scale-in"
          )}
        >
          <div className="sticky top-0 z-10 flex items-center gap-2 bg-swamp-900/95 backdrop-blur border-b border-swamp-700 p-3">
            <BaseDialog.Close
              render={
                <IconButton
                  aria-label="Назад"
                  variant="ghost"
                  className="min-w-11 min-h-11 text-parchment-100 hover:bg-swamp-800"
                >
                  <ArrowLeft className="size-5" />
                </IconButton>
              }
            />
            <BaseDialog.Title className="font-display italic text-parchment-100 truncate">
              {plant.scientificName}
            </BaseDialog.Title>
          </div>

          <div className="aspect-[4/3] md:aspect-[16/9] w-full shrink-0">
            {plant.imageUrl ? (
              <img src={plant.imageUrl} alt={plant.scientificName} className="w-full h-full object-cover" />
            ) : (
              <LeafPlaceholder seed={plant.id} className="w-full h-full" />
            )}
          </div>

          <div className="flex flex-col gap-6 p-5 pb-10">
            <div>
              <h2 className="font-display italic text-2xl text-parchment-100">{plant.scientificName}</h2>
              {showCommonName && <p className="text-parchment-300 mt-1">{plant.commonName}</p>}
              <div className="flex flex-wrap gap-1.5 mt-3">
                {plant.sources.map((source) => (
                  <span
                    key={source}
                    className="rounded-full bg-swamp-800 px-2.5 py-1 text-[11px] uppercase tracking-wide text-parchment-300"
                  >
                    {source}
                  </span>
                ))}
              </div>
            </div>

            {isLoading && (
              <div className="space-y-3 motion-safe:animate-pulse">
                <div className="h-16 rounded-2xl bg-swamp-800" />
                <div className="h-16 rounded-2xl bg-swamp-800" />
                <div className="h-16 rounded-2xl bg-swamp-800" />
              </div>
            )}

            {!isLoading && data && <DetailSections data={data} />}
          </div>
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}

function DetailSections({ data }: { data: PlantDetailResponse }) {
  const waterLevel = getWaterLevel(data.watering?.category);
  const light = getLightInfo(data.light?.perenualCategory ? [data.light.perenualCategory] : undefined);

  const hasNeeds =
    data.watering || data.light || data.temperature || data.soil || data.pruning || data.toxicity || data.origin;

  return (
    <div className="flex flex-col gap-6">
      {hasNeeds && (
        <section className="flex flex-col gap-3">
          <h3 className="font-display text-lg text-parchment-100">Потребности</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {data.watering && (
              <InfoCard icon={<Droplet className="size-5 text-fern-400" />} label="Полив">
                <div className="flex items-center gap-2">
                  {waterLevel && <WaterDrops level={waterLevel} size="lg" />}
                  <span>
                    {data.watering.category}
                    {data.watering.days ? ` · раз в ${data.watering.days} дн.` : ''}
                  </span>
                </div>
              </InfoCard>
            )}

            {data.light && (
              <InfoCard icon={<Sun className="size-5 text-fern-400" />} label="Свет">
                <div className="flex flex-col gap-1.5">
                  {data.light.perenualCategory && (
                    <div className="flex items-center gap-2">
                      {light && <SunArc level={light.level} size="lg" />}
                      <span>{light?.label ?? data.light.perenualCategory} (Perenual)</span>
                    </div>
                  )}
                  {typeof data.light.trefleScale === 'number' && (
                    <span className="text-sm text-parchment-300">
                      Шкала света: {data.light.trefleScale}/10 (Trefle)
                    </span>
                  )}
                </div>
              </InfoCard>
            )}

            {data.temperature && (
              <InfoCard icon={<Thermometer className="size-5 text-fern-400" />} label="Температура">
                {data.temperature.minC ?? '?'}–{data.temperature.maxC ?? '?'} °C
              </InfoCard>
            )}

            {data.soil && (
              <InfoCard icon={<FlaskConical className="size-5 text-fern-400" />} label="Почва">
                pH {data.soil.phMin ?? '?'}–{data.soil.phMax ?? '?'}
              </InfoCard>
            )}

            {data.pruning && (
              <InfoCard icon={<Scissors className="size-5 text-fern-400" />} label="Обрезка">
                {data.pruning.months && data.pruning.months.length > 0 && (
                  <div>{data.pruning.months.join(', ')}</div>
                )}
                {data.pruning.frequency && <div className="text-parchment-300">{data.pruning.frequency}</div>}
              </InfoCard>
            )}

            {data.toxicity && (
              <InfoCard icon={<Skull className="size-5 text-clay-400" />} label="Токсичность">
                <div className="flex flex-col gap-0.5 text-sm">
                  {typeof data.toxicity.humans === 'boolean' && (
                    <span>Для людей: {data.toxicity.humans ? 'Токсично' : 'Безопасно'}</span>
                  )}
                  {typeof data.toxicity.pets === 'boolean' && (
                    <span>Для питомцев: {data.toxicity.pets ? 'Токсично' : 'Безопасно'}</span>
                  )}
                </div>
              </InfoCard>
            )}

            {data.origin && (
              <InfoCard icon={<Globe2 className="size-5 text-fern-400" />} label="Происхождение">
                {data.origin.join(', ')}
              </InfoCard>
            )}
          </div>
        </section>
      )}

      {data.nativeRange && (
        <section className="flex flex-col gap-2">
          <h3 className="font-display text-lg text-parchment-100 flex items-center gap-2">
            <MapPinned className="size-5 text-fern-400" />
            Где встречается в природе
          </h3>
          <p className="text-sm text-parchment-300">{data.nativeRange.join(', ')}</p>
          <p className="text-xs text-parchment-500 italic">
            Это природный ареал вида (GBIF), а не рекомендация по разведению дома
          </p>
        </section>
      )}

      {data.recommendations.length > 0 && (
        <section className="flex flex-col gap-2">
          <h3 className="font-display text-lg text-parchment-100 flex items-center gap-2">
            <Compass className="size-5 text-fern-400" />
            Рекомендация по размещению
          </h3>
          <ul className="flex flex-col gap-1.5">
            {data.recommendations.map((rec) => (
              <li key={rec} className="text-sm text-parchment-300 rounded-xl bg-swamp-800 px-3 py-2">
                {rec}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function InfoCard({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-2xl bg-swamp-800 border border-swamp-700 p-3.5 flex flex-col gap-1.5">
      <div className="flex items-center gap-2 text-sm text-parchment-300">
        {icon}
        {label}
      </div>
      <div className="text-parchment-100">{children}</div>
    </div>
  );
}
