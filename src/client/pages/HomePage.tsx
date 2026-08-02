import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Search, Sprout, CloudOff, RotateCw } from 'lucide-react';
import Page from '@/client/components/Page';
import { Input } from '@/client/components/ui/Input';
import { Button } from '@/client/components/ui/Button';
import { PlantCard, type PlantCardData } from '@/client/components/plants/PlantCard';
import { SkeletonCard } from '@/client/components/plants/SkeletonCard';
import { PlantDetailView } from '@/client/components/plants/PlantDetailView';

interface SearchPlantsResponse {
  results: PlantCardData[];
  sourceStatus: {
    perenual: boolean;
    trefle: boolean;
    gbif: boolean;
  };
}

function useDebouncedValue<T>(value: T, delayMs: number): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);

  return debounced;
}

export default function HomePage() {
  const [inputValue, setInputValue] = useState('');
  const [selectedPlant, setSelectedPlant] = useState<PlantCardData | null>(null);
  const debouncedQuery = useDebouncedValue(inputValue.trim(), 450);
  const hasQuery = debouncedQuery.length > 0;

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['searchPlants', debouncedQuery],
    queryFn: async (): Promise<SearchPlantsResponse> => {
      const res = await fetch(`/api/search?query=${encodeURIComponent(debouncedQuery)}`);
      if (!res.ok) throw new Error('Search request failed');
      return res.json();
    },
    enabled: hasQuery,
  });

  const results = data?.results ?? [];
  const allSourcesFailed =
    !!data && !data.sourceStatus.perenual && !data.sourceStatus.trefle && !data.sourceStatus.gbif;
  const showFailure = hasQuery && !isLoading && (isError || allSourcesFailed);
  const showEmpty = hasQuery && !isLoading && !showFailure && results.length === 0;
  const showResults = hasQuery && !isLoading && !showFailure && results.length > 0;

  return (
    <Page className="bg-swamp-950" seo={{ title: 'Справочник растений' }}>
      <div className="max-w-6xl w-full mx-auto flex flex-col flex-1 gap-6 py-4">
        <div className={hasQuery ? '' : 'flex-1 flex flex-col items-center justify-center'}>
          <div className="w-full max-w-2xl mx-auto">
            <h1 className="sr-only">Справочник растений</h1>
            <div className="relative">
              <Search
                className="absolute left-5 top-1/2 -translate-y-1/2 text-parchment-500 w-5 h-5 pointer-events-none"
                aria-hidden="true"
              />
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Найди растение…"
                aria-label="Поиск растений"
                size="lg"
                className="!h-14 !text-lg !pl-13 rounded-full bg-swamp-900 border-swamp-600 text-parchment-100 placeholder:text-parchment-500 focus-visible:!ring-moss-400 shadow-lg shadow-black/30"
              />
            </div>
          </div>
        </div>

        {!hasQuery && <WelcomeState />}

        {hasQuery && isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {showFailure && <FailureState onRetry={() => refetch()} />}
        {showEmpty && <EmptyState />}

        {showResults && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {results.map((plant, i) => (
              <PlantCard
                key={plant.id}
                plant={plant}
                style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
                onClick={() => setSelectedPlant(plant)}
              />
            ))}
          </div>
        )}
      </div>

      {selectedPlant && (
        <PlantDetailView plant={selectedPlant} onClose={() => setSelectedPlant(null)} />
      )}
    </Page>
  );
}

function WelcomeState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 animate-fade-in px-4">
      <Sprout className="w-12 h-12 text-fern-400" aria-hidden="true" />
      <p className="font-display italic text-xl text-parchment-100">Начни вводить название растения</p>
      <p className="text-sm text-parchment-500 max-w-sm">
        Ищем сразу по трём источникам: уход, ботаника и природный ареал вида.
      </p>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center gap-3 animate-fade-in px-4 py-12">
      <Sprout className="w-10 h-10 text-parchment-500" aria-hidden="true" />
      <p className="font-display italic text-lg text-parchment-100">Ничего не найдено</p>
      <p className="text-sm text-parchment-500 max-w-sm">
        Проверь написание или попробуй латинское название
      </p>
    </div>
  );
}

function FailureState({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center gap-4 animate-fade-in px-4 py-12">
      <CloudOff className="w-10 h-10 text-clay-400" aria-hidden="true" />
      <p className="font-display italic text-lg text-parchment-100">Не получилось загрузить данные</p>
      <p className="text-sm text-parchment-500 max-w-sm">Проверь подключение и попробуй ещё раз</p>
      <Button
        onClick={onRetry}
        leftIcon={<RotateCw className="w-4 h-4" />}
        className="bg-moss-600 hover:bg-moss-700 active:bg-moss-700 text-parchment-50 shadow-md"
      >
        Повторить
      </Button>
    </div>
  );
}
