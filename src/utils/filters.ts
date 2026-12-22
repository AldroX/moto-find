import type {Moto, MotoFilterState, SortOption} from '../types/moto.types';

export const DEFAULT_FILTERS: MotoFilterState = {
  search: '',
  brand: '',
  model: '',
  minPrice: '',
  maxPrice: '',
  year: '',
  displacement: '',
  condition: '',
  status: '',
  sort: 'year_desc',
};

export interface DisplacementBucket {
  value: string;
  label: string;
  min: number;
  max: number;
}

export const DISPLACEMENT_BUCKETS: DisplacementBucket[] = [
  {value: 'hasta-250', label: 'Hasta 250 cc', min: 0, max: 250},
  {value: '251-500', label: '251 a 500 cc', min: 251, max: 500},
  {value: '501-900', label: '501 a 900 cc', min: 501, max: 900},
  {value: 'mas-900', label: 'Más de 900 cc', min: 901, max: Number.POSITIVE_INFINITY},
];

export const SORT_OPTIONS: Array<{value: SortOption; label: string}> = [
  {value: 'price_asc', label: 'Precio: menor a mayor'},
  {value: 'price_desc', label: 'Precio: mayor a menor'},
  {value: 'year_desc', label: 'Año: más reciente'},
  {value: 'year_asc', label: 'Año: más antiguo'},
];

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function getAvailableBrands(motos: Moto[]): string[] {
  return Array.from(new Set(motos.map((m) => m.brand).filter(Boolean))).sort((a, b) =>
    a.localeCompare(b, 'es')
  );
}

export function getAvailableModels(motos: Moto[], selectedBrand?: string): string[] {
  const source = selectedBrand
    ? motos.filter((m) => m.brand === selectedBrand)
    : motos;
  return Array.from(new Set(source.map((m) => m.model).filter(Boolean))).sort((a, b) =>
    a.localeCompare(b, 'es')
  );
}

export function getAvailableYears(motos: Moto[]): number[] {
  return Array.from(new Set(motos.map((m) => m.year).filter((y) => y > 0))).sort(
    (a, b) => b - a
  );
}

export function countActiveFilters(filters: MotoFilterState): number {
  let count = 0;
  if (filters.search.trim()) count += 1;
  if (filters.brand) count += 1;
  if (filters.model) count += 1;
  if (filters.minPrice.trim()) count += 1;
  if (filters.maxPrice.trim()) count += 1;
  if (filters.year) count += 1;
  if (filters.displacement) count += 1;
  if (filters.condition) count += 1;
  if (filters.status) count += 1;
  return count;
}

export function filterAndSortMotos(motos: Moto[], filters: MotoFilterState): Moto[] {
  const searchQuery = normalizeText(filters.search);
  const minPrice = filters.minPrice.trim() !== '' ? Number(filters.minPrice) : null;
  const maxPrice = filters.maxPrice.trim() !== '' ? Number(filters.maxPrice) : null;
  const targetYear = filters.year !== '' ? Number(filters.year) : null;
  const displacementBucket = DISPLACEMENT_BUCKETS.find(
    (bucket) => bucket.value === filters.displacement
  );

  const filtered = motos.filter((moto) => {
    // Las motos vendidas no aparecen en el catálogo principal por defecto
    if (!filters.status && moto.status === 'vendida') {
      return false;
    }

    if (filters.status && moto.status !== filters.status) {
      return false;
    }

    if (searchQuery) {
      const haystack = normalizeText(`${moto.brand} ${moto.model} ${moto.year} ${moto.displacement}cc`);
      if (!haystack.includes(searchQuery)) {
        return false;
      }
    }

    if (filters.brand && moto.brand !== filters.brand) {
      return false;
    }

    if (filters.model && moto.model !== filters.model) {
      return false;
    }

    if (minPrice !== null && Number.isFinite(minPrice) && moto.price < minPrice) {
      return false;
    }

    if (maxPrice !== null && Number.isFinite(maxPrice) && moto.price > maxPrice) {
      return false;
    }

    if (targetYear !== null && Number.isFinite(targetYear) && moto.year !== targetYear) {
      return false;
    }

    if (displacementBucket) {
      if (
        moto.displacement < displacementBucket.min ||
        moto.displacement > displacementBucket.max
      ) {
        return false;
      }
    }

    if (filters.condition && moto.condition !== filters.condition) {
      return false;
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    switch (filters.sort) {
      case 'price_asc':
        return a.price - b.price;
      case 'price_desc':
        return b.price - a.price;
      case 'year_desc':
        return b.year - a.year || a.price - b.price;
      case 'year_asc':
        return a.year - b.year || a.price - b.price;
    }
  });
}
