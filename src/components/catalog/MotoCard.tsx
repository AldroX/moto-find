import {ArrowUpRight} from 'lucide-react';
import type {Moto} from '../../types/moto.types';
import {
  formatDisplacement,
  formatPrice,
  getConditionLabel,
  getMotoFullName,
} from '../../utils/formatters';
import {buildMotoWhatsAppUrl} from '../../utils/whatsapp';
import {WhatsAppButton} from '../layout/WhatsAppButton';
import {SafeImage} from '../ui/SafeImage';
import {StatusText} from '../ui/StatusText';

interface MotoCardProps {
  moto: Moto;
  onSelect: (slug: string) => void;
  priority?: boolean;
}

export function MotoCard({moto, onSelect, priority = false}: MotoCardProps) {
  const primaryImage = moto.images.find((img) => img.isPrimary) ?? moto.images[0];
  const fullName = getMotoFullName(moto);
  const isAvailable = moto.status === 'disponible';

  const handleOpenDetail = (e: React.MouseEvent) => {
    e.preventDefault();
    onSelect(moto.slug);
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface transition-all duration-200 hover:-translate-y-0.5 hover:border-line-strong">
      <a
        href={`/motos/${moto.slug}`}
        onClick={handleOpenDetail}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-[#101215]"
        aria-label={`Ver detalle de ${fullName}`}
      >
        <SafeImage
          src={primaryImage?.url ?? ''}
          alt={primaryImage?.alt || fullName}
          width={800}
          height={600}
          loading={priority ? 'eager' : 'lazy'}
          fallbackLabel={fullName}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </a>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-ink-secondary">
          <div className="flex min-w-0 items-center gap-1.5 truncate">
            <span className="truncate font-medium text-ink">{moto.brand}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums shrink-0">{moto.year}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums shrink-0">
              {formatDisplacement(moto.displacement)}
            </span>
          </div>
          <span className="shrink-0 text-ink-muted">
            {getConditionLabel(moto.condition)}
          </span>
        </div>

        <h3 className="mt-2 text-lg font-semibold leading-snug text-ink">
          <a
            href={`/motos/${moto.slug}`}
            onClick={handleOpenDetail}
            className="transition-colors hover:text-orange-600 dark:hover:text-orange-400"
          >
            {moto.model}
          </a>
        </h3>

        <div className="mt-auto pt-4">
          <div className="flex items-baseline justify-between gap-3 border-t border-line pt-4">
            <p className="text-xl font-bold tracking-tight text-ink tabular-nums">
              {formatPrice(moto.price, moto.currency)}
            </p>
            <StatusText status={moto.status} />
          </div>

          <div
            className={`mt-4 grid gap-2.5 ${isAvailable ? 'grid-cols-2' : 'grid-cols-1'}`}
          >
            <a
              href={`/motos/${moto.slug}`}
              onClick={handleOpenDetail}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-md border border-line-strong bg-surface-alt px-3 py-2 text-xs font-semibold text-ink transition-colors hover:bg-surface-elevated whitespace-nowrap"
            >
              <span>Ver ficha</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>

            {isAvailable && (
              <WhatsAppButton
                href={buildMotoWhatsAppUrl(moto)}
                label="WhatsApp"
                size="sm"
                fullWidth
              />
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
