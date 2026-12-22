import type {Moto} from '../../types/moto.types';
import {
  formatDisplacement,
  formatPublishedDate,
  getConditionLabel,
  getStatusLabel,
} from '../../utils/formatters';

interface MotoSpecificationsProps {
  moto: Moto;
}

export function MotoSpecifications({moto}: MotoSpecificationsProps) {
  const rows: Array<{label: string; value: string; numeric?: boolean}> = [
    {label: 'Marca', value: moto.brand},
    {label: 'Modelo', value: moto.model},
    {label: 'Año', value: String(moto.year), numeric: true},
    {
      label: 'Cilindrada',
      value: formatDisplacement(moto.displacement),
      numeric: true,
    },
    {label: 'Condición', value: getConditionLabel(moto.condition)},
    {label: 'Estado', value: getStatusLabel(moto.status)},
    {label: 'Moneda', value: moto.currency.toUpperCase()},
    {label: 'Referencia', value: moto.id, numeric: true},
  ];

  if (moto.publishedAt) {
    rows.push({
      label: 'Publicación',
      value: formatPublishedDate(moto.publishedAt),
      numeric: true,
    });
  }

  return (
    <div className="overflow-hidden rounded-lg border border-line bg-surface">
      <div className="border-b border-line px-5 py-3.5">
        <h2 className="text-sm font-semibold text-ink">
          Ficha técnica
        </h2>
      </div>
      <dl className="divide-y divide-line">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-4 px-5 py-3 text-sm"
          >
            <dt className="text-ink-secondary">{row.label}</dt>
            <dd
              className={`font-medium text-ink ${row.numeric ? 'tabular-nums' : ''}`}
            >
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
