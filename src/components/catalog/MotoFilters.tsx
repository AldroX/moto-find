import {RotateCcw, X} from 'lucide-react';
import type {Moto, MotoFilterState} from '../../types/moto.types';
import {
  DISPLACEMENT_BUCKETS,
  getAvailableBrands,
  getAvailableModels,
  getAvailableYears,
} from '../../utils/filters';

interface MotoFiltersProps {
  motos: Moto[];
  filters: MotoFilterState;
  activeCount: number;
  onChange: (patch: Partial<MotoFilterState>) => void;
  onReset: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const inputClass =
  'h-10 w-full rounded-md border border-line-strong bg-input px-3 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-orange-500 focus:outline-none';

const labelClass = 'mb-1.5 block text-xs font-medium text-ink-secondary';

export function MotoFilters({
  motos,
  filters,
  activeCount,
  onChange,
  onReset,
  mobileOpen,
  onCloseMobile,
}: MotoFiltersProps) {
  const brands = getAvailableBrands(motos);
  const models = getAvailableModels(motos, filters.brand || undefined);
  const years = getAvailableYears(motos);

  const filterContent = (
    <div className="space-y-5">
      <div className="flex items-center justify-between border-b border-line pb-3.5">
        <h2 className="text-sm font-semibold text-ink">
          Filtros
          {activeCount > 0 && (
            <span className="ml-2 font-normal text-orange-600 dark:text-orange-400 tabular-nums">
              ({activeCount})
            </span>
          )}
        </h2>
        <div className="flex items-center gap-2">
          {activeCount > 0 && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 text-xs font-medium text-ink-secondary transition-colors hover:text-ink whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Limpiar</span>
            </button>
          )}
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Cerrar filtros"
            className="inline-flex h-8 w-8 items-center justify-center rounded text-ink-secondary hover:bg-surface-elevated hover:text-ink lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div>
        <label htmlFor="filter-brand" className={labelClass}>
          Marca
        </label>
        <select
          id="filter-brand"
          value={filters.brand}
          onChange={(e) => onChange({brand: e.target.value, model: ''})}
          className={inputClass}
        >
          <option value="">Todas las marcas</option>
          {brands.map((brand) => (
            <option key={brand} value={brand}>
              {brand}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="filter-model" className={labelClass}>
          Modelo
        </label>
        <select
          id="filter-model"
          value={filters.model}
          onChange={(e) => onChange({model: e.target.value})}
          className={inputClass}
        >
          <option value="">Todos los modelos</option>
          {models.map((model) => (
            <option key={model} value={model}>
              {model}
            </option>
          ))}
        </select>
      </div>

      <div>
        <span className={labelClass}>Rango de precio</span>
        <div className="grid grid-cols-2 gap-2.5">
          <input
            type="number"
            min="0"
            inputMode="numeric"
            value={filters.minPrice}
            onChange={(e) => onChange({minPrice: e.target.value})}
            placeholder="Mínimo"
            aria-label="Precio mínimo"
            className={`${inputClass} tabular-nums`}
          />
          <input
            type="number"
            min="0"
            inputMode="numeric"
            value={filters.maxPrice}
            onChange={(e) => onChange({maxPrice: e.target.value})}
            placeholder="Máximo"
            aria-label="Precio máximo"
            className={`${inputClass} tabular-nums`}
          />
        </div>
      </div>

      <div>
        <label htmlFor="filter-year" className={labelClass}>
          Año
        </label>
        <select
          id="filter-year"
          value={filters.year}
          onChange={(e) => onChange({year: e.target.value})}
          className={`${inputClass} tabular-nums`}
        >
          <option value="">Todos los años</option>
          {years.map((year) => (
            <option key={year} value={String(year)}>
              {year}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="filter-displacement" className={labelClass}>
          Cilindrada
        </label>
        <select
          id="filter-displacement"
          value={filters.displacement}
          onChange={(e) => onChange({displacement: e.target.value})}
          className={inputClass}
        >
          <option value="">Todas las cilindradas</option>
          {DISPLACEMENT_BUCKETS.map((bucket) => (
            <option key={bucket.value} value={bucket.value}>
              {bucket.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="filter-condition" className={labelClass}>
          Condición
        </label>
        <select
          id="filter-condition"
          value={filters.condition}
          onChange={(e) => onChange({condition: e.target.value})}
          className={inputClass}
        >
          <option value="">Nueva o usada</option>
          <option value="nueva">Nueva</option>
          <option value="usada">Usada</option>
        </select>
      </div>

      <div>
        <label htmlFor="filter-status" className={labelClass}>
          Estado
        </label>
        <select
          id="filter-status"
          value={filters.status}
          onChange={(e) => onChange({status: e.target.value})}
          className={inputClass}
        >
          <option value="">Activas (sin vendidas)</option>
          <option value="disponible">Disponible</option>
          <option value="reservada">Reservada</option>
          <option value="vendida">Vendida</option>
        </select>
      </div>

      <button
        type="button"
        onClick={onCloseMobile}
        className="mt-2 h-11 w-full rounded-md bg-orange-600 text-sm font-semibold text-white transition-colors hover:bg-orange-500 lg:hidden"
      >
        Ver resultados
      </button>
    </div>
  );

  return (
    <>
      {/* Sidebar en escritorio */}
      <aside className="hidden lg:block">
        <div className="sticky top-24 rounded-lg border border-line bg-surface p-5">
          {filterContent}
        </div>
      </aside>

      {/* Panel desplegable en móvil/tablet */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-y-auto border-l border-line bg-surface p-5 shadow-2xl">
            {filterContent}
          </div>
        </div>
      )}
    </>
  );
}
