export function SkeletonCard() {
  return (
    <div className="rounded-2xl bg-swamp-900 border border-swamp-700 overflow-hidden shadow-lg shadow-black/30 motion-safe:animate-pulse">
      <div className="aspect-[4/3] w-full bg-swamp-800" />
      <div className="flex flex-col gap-3 p-4">
        <div className="h-4 w-3/4 rounded-full bg-swamp-800" />
        <div className="h-3 w-1/2 rounded-full bg-swamp-800" />
        <div className="h-5 w-2/3 rounded-full bg-swamp-800 mt-1" />
      </div>
    </div>
  );
}
