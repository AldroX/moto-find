import type {Moto, MotoCondition, MotoStatus} from '../types/moto.types';

export function formatPrice(price: number, currency: string): string {
  const safeCurrency = (currency || 'USD').trim().toUpperCase();
  const numericPrice = Number.isFinite(price) ? price : 0;

  try {
    const formatted = new Intl.NumberFormat('es-ES', {
      maximumFractionDigits: 0,
    }).format(numericPrice);
    return `${safeCurrency} ${formatted}`;
  } catch {
    return `${safeCurrency} ${Math.round(numericPrice).toLocaleString('es-ES')}`;
  }
}

export function formatDisplacement(cc: number): string {
  const safeCc = Number.isFinite(cc) ? Math.round(cc) : 0;
  return `${safeCc.toLocaleString('es-ES')} cc`;
}

export function getStatusLabel(status: MotoStatus): string {
  switch (status) {
    case 'disponible':
      return 'Disponible';
    case 'reservada':
      return 'Reservada';
    case 'vendida':
      return 'Vendida';
  }
}

export function getConditionLabel(condition: MotoCondition): string {
  return condition === 'nueva' ? 'Nueva' : 'Usada';
}

export function getMotoFullName(moto: Pick<Moto, 'brand' | 'model'>): string {
  return `${moto.brand} ${moto.model}`.trim();
}

export function slugifyText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function formatPublishedDate(raw?: string): string {
  if (!raw) return '—';
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return raw;
  return new Intl.DateTimeFormat('es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(parsed);
}
