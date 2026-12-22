import type {Moto} from '../../types/moto.types';
import {MotoCard} from './MotoCard';

interface MotoGridProps {
  motos: Moto[];
  onSelectMoto: (slug: string) => void;
  columns?: 2 | 3 | 4;
  prioritizeFirst?: number;
}

export function MotoGrid({
  motos,
  onSelectMoto,
  columns = 3,
  prioritizeFirst = 3,
}: MotoGridProps) {
  const gridCols =
    columns === 4
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
      : columns === 2
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3';

  return (
    <div className={`grid gap-6 ${gridCols}`}>
      {motos.map((moto, index) => (
        <MotoCard
          key={moto.id}
          moto={moto}
          onSelect={onSelectMoto}
          priority={index < prioritizeFirst}
        />
      ))}
    </div>
  );
}
