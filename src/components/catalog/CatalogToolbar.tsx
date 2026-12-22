import {SlidersHorizontal} from 'lucide-react';
import type {SortOption} from '../../types/moto.types';
import {SORT_OPTIONS} from '../../utils/filters';
import {MotoSearch} from './MotoSearch';

interface CatalogToolbarProps {
  search: string;
  onSearchChange: (value: string) => void;
  sort: SortOption;
  onSortChange: (value: SortOption) => void;
  totalCount: number;
  activeFilterCount: number;
  onOpenMobileFilters: () => void;
}

export function CatalogToolbar({
  search,
  onSearchChange,
  sort,
  onSortChange,
  totalCount,
  activeFilterCount,
  onOpenMobileFilters,
}: CatalogToolbarProps) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex-1">
          <MotoSearch value={search} onChange={onSearchChange} />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileFilters}
            className="inline-flex h-11 items-center gap-2 rounded-md border border-line bg-surface px-4 text-sm font-medium text-ink transition-colors hover:border-line-strong hover:bg-surface-hover whitespace-nowrap shrink-0 lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4 text-orange-600 dark:text-orange-400" aria-hidden="true" />
            <span>Filtros</span>
            {activeFilterCount > 0 && (
              <span className="text-orange-600 dark:text-orange-400 tabular-nums">({activeFilterCount})</span>
            )}
          </button>

          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            aria-label="Ordenar motocicletas"
            className="h-11 flex-1 rounded-md border border-line bg-surface px-3.5 text-sm text-ink transition-colors focus:border-orange-500 focus:outline-none sm:w-56 sm:flex-none"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-ink-secondary">
        <p>
          <span className="font-semibold text-ink tabular-nums">{totalCount}</span>{' '}
          {totalCount === 1 ? 'motocicleta encontrada' : 'motocicletas encontradas'}
        </p>
        <p className="hidden text-ink-muted sm:block">
          Las motos vendidas se ocultan por defecto.
        </p>
      </div>
    </div>
  );
}
