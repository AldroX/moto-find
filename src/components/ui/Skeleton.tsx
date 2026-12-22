export function CatalogSkeleton({count = 6}: {count?: number}) {
  return (
    <div
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
      aria-busy="true"
      aria-label="Cargando catálogo de motocicletas"
    >
      {Array.from({length: count}).map((_, idx) => (
        <div
          key={idx}
          className="overflow-hidden rounded-lg border border-line bg-surface animate-pulse"
        >
          <div className="aspect-[4/3] w-full bg-surface-elevated" />
          <div className="space-y-3 p-5">
            <div className="h-3 w-32 rounded bg-surface-alt" />
            <div className="h-5 w-48 rounded bg-surface-elevated" />
            <div className="flex items-center justify-between pt-3">
              <div className="h-6 w-28 rounded bg-surface-elevated" />
              <div className="h-4 w-20 rounded bg-surface-alt" />
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="h-10 rounded-md bg-surface-alt" />
              <div className="h-10 rounded-md bg-surface-alt" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
