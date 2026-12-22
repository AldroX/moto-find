import {RefreshCw} from 'lucide-react';
import {useMemo, useState} from 'react';
import type {DataSourceMode, Moto, MotoFilterState} from '../../types/moto.types';
import {
  countActiveFilters,
  DEFAULT_FILTERS,
  filterAndSortMotos,
} from '../../utils/filters';
import {CatalogToolbar} from '../catalog/CatalogToolbar';
import {MotoFilters} from '../catalog/MotoFilters';
import {MotoGrid} from '../catalog/MotoGrid';
import {EmptyState} from '../ui/EmptyState';
import {CatalogSkeleton} from '../ui/Skeleton';

interface CatalogPageProps {
  motos: Moto[];
  loading: boolean;
  error: string | null;
  source: DataSourceMode;
  onRetry: () => void;
  onSelectMoto: (slug: string) => void;
  onNavigate: (path: string) => void;
}

export function CatalogPage({
  motos,
  loading,
  error,
  source,
  onRetry,
  onSelectMoto,
  onNavigate,
}: CatalogPageProps) {
  const [filters, setFilters] = useState<MotoFilterState>(DEFAULT_FILTERS);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const updateFilters = (patch: Partial<MotoFilterState>) => {
    setFilters((prev) => ({...prev, ...patch}));
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const activeFilterCount = useMemo(() => countActiveFilters(filters), [filters]);

  const filteredMotos = useMemo(
    () => filterAndSortMotos(motos, filters),
    [motos, filters]
  );

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-14">
      <div className="mb-8 flex flex-col gap-3 border-b border-line pb-7 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Catálogo de motos
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-ink-secondary">
            Filtra por marca, modelo, precio, año o cilindrada. Consulta cada
            ficha técnica y contacta directamente por WhatsApp.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs text-ink-muted">
          {source === 'preview' && (
            <button
              type="button"
              onClick={() => onNavigate('/integracion')}
              className="transition-colors hover:text-orange-600 dark:hover:text-orange-400 whitespace-nowrap"
            >
              Conectar Google Sheets →
            </button>
          )}
          <button
            type="button"
            onClick={onRetry}
            disabled={loading}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-line bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-line-strong hover:bg-surface-hover disabled:opacity-50 whitespace-nowrap"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span>Actualizar</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[264px_minmax(0,1fr)]">
        <MotoFilters
          motos={motos}
          filters={filters}
          activeCount={activeFilterCount}
          onChange={updateFilters}
          onReset={resetFilters}
          mobileOpen={mobileFiltersOpen}
          onCloseMobile={() => setMobileFiltersOpen(false)}
        />

        <div className="min-w-0 space-y-6">
          <CatalogToolbar
            search={filters.search}
            onSearchChange={(search) => updateFilters({search})}
            sort={filters.sort}
            onSortChange={(sort) => updateFilters({sort})}
            totalCount={filteredMotos.length}
            activeFilterCount={activeFilterCount}
            onOpenMobileFilters={() => setMobileFiltersOpen(true)}
          />

          {loading && <CatalogSkeleton count={6} />}

          {!loading && error && (
            <EmptyState
              variant="error"
              title="Error al obtener los datos del catálogo"
              description={error}
              actionLabel="Reintentar"
              onAction={onRetry}
            />
          )}

          {!loading && !error && motos.length === 0 && (
            <EmptyState
              title="El catálogo está vacío"
              description="Agrega registros en la pestaña Motos de Google Sheets para comenzar a mostrar unidades."
              actionLabel="Ver guía de integración"
              onAction={() => onNavigate('/integracion')}
            />
          )}

          {!loading && !error && motos.length > 0 && filteredMotos.length === 0 && (
            <EmptyState
              title="Sin resultados para estos filtros"
              description="Prueba ampliando el rango de precio, cambiando de marca o limpiando los filtros activos."
              actionLabel="Limpiar filtros"
              onAction={resetFilters}
            />
          )}

          {!loading && !error && filteredMotos.length > 0 && (
            <MotoGrid
              motos={filteredMotos}
              onSelectMoto={onSelectMoto}
              columns={3}
              prioritizeFirst={3}
            />
          )}
        </div>
      </div>
    </div>
  );
}
