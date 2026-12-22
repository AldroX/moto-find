import {ArrowLeft, Check, Share2} from 'lucide-react';
import {useState} from 'react';
import type {Moto} from '../../types/moto.types';
import {
  formatDisplacement,
  formatPrice,
  getConditionLabel,
  getMotoFullName,
} from '../../utils/formatters';
import {buildMotoWhatsAppUrl} from '../../utils/whatsapp';
import {MotoCard} from '../catalog/MotoCard';
import {WhatsAppButton} from '../layout/WhatsAppButton';
import {MotoGallery} from '../moto/MotoGallery';
import {MotoSpecifications} from '../moto/MotoSpecifications';
import {EmptyState} from '../ui/EmptyState';
import {StatusText} from '../ui/StatusText';

interface MotoDetailPageProps {
  moto: Moto | null;
  relatedMotos: Moto[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  onNavigate: (path: string) => void;
  onSelectMoto: (slug: string) => void;
}

export function MotoDetailPage({
  moto,
  relatedMotos,
  loading,
  error,
  onRetry,
  onNavigate,
  onSelectMoto,
}: MotoDetailPageProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 animate-pulse">
          <div className="aspect-[4/3] rounded-lg bg-surface-elevated lg:col-span-7" />
          <div className="space-y-4 lg:col-span-5">
            <div className="h-4 w-32 rounded bg-surface-alt" />
            <div className="h-10 w-72 rounded bg-surface-elevated" />
            <div className="h-8 w-40 rounded bg-surface-elevated" />
            <div className="h-32 w-full rounded bg-surface-alt" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-16">
        <EmptyState
          variant="error"
          title="No se pudo cargar la ficha"
          description={error}
          actionLabel="Reintentar"
          onAction={onRetry}
        />
      </div>
    );
  }

  if (!moto) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-16">
        <EmptyState
          title="Motocicleta no encontrada"
          description="El enlace puede estar desactualizado o la unidad fue retirada del catálogo."
          actionLabel="Volver al catálogo"
          onAction={() => onNavigate('/catalogo')}
        />
      </div>
    );
  }

  const fullName = getMotoFullName(moto);
  const isAvailable = moto.status === 'disponible';

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 lg:px-8 lg:py-12">
      <div className="mb-6 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate('/catalogo')}
          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-ink-secondary transition-colors hover:text-ink whitespace-nowrap"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Volver al catálogo</span>
        </button>

        <button
          type="button"
          onClick={handleShare}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-line bg-surface px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-line-strong hover:bg-surface-hover whitespace-nowrap"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
              <span>Enlace copiado</span>
            </>
          ) : (
            <>
              <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Compartir</span>
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Galería principal */}
        <div className="lg:col-span-7">
          <div className="lg:sticky lg:top-24">
            <MotoGallery images={moto.images} motoName={fullName} />
          </div>
        </div>

        {/* Módulo de información y contacto */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-lg border border-line bg-surface p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-ink-secondary">
                <span className="font-medium text-ink">{moto.brand}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{moto.year}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {formatDisplacement(moto.displacement)}
                </span>
                <span aria-hidden="true">·</span>
                <span>{getConditionLabel(moto.condition)}</span>
              </div>
              <StatusText status={moto.status} />
            </div>

            <h1 className="mt-3 font-display text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
              {fullName}
            </h1>

            <p className="mt-4 text-3xl font-bold tracking-tight text-ink tabular-nums">
              {formatPrice(moto.price, moto.currency)}
            </p>

            {isAvailable ? (
              <div className="mt-6 space-y-2.5">
                <WhatsAppButton
                  href={buildMotoWhatsAppUrl(moto)}
                  label="Consultar esta moto por WhatsApp"
                  size="lg"
                  fullWidth
                />
                <p className="text-center text-xs text-ink-muted">
                  El mensaje se genera automáticamente con modelo, año y precio.
                </p>
              </div>
            ) : (
              <div className="mt-6 rounded-md border border-line-strong bg-surface-alt p-4">
                <p className="text-sm font-medium text-ink">
                  {moto.status === 'reservada'
                    ? 'Esta moto se encuentra reservada actualmente.'
                    : 'Esta moto ya fue vendida.'}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                  No está disponible para consultas de compra inmediata. Puedes
                  revisar otras unidades disponibles en el catálogo.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/catalogo')}
                  className="mt-3 inline-flex min-h-[38px] items-center justify-center rounded-md border border-line-strong bg-surface px-4 text-xs font-semibold text-ink transition-colors hover:bg-surface-hover"
                >
                  Ver motos disponibles
                </button>
              </div>
            )}

            {moto.description && (
              <div className="mt-6 border-t border-line pt-5">
                <h2 className="text-sm font-semibold text-ink">
                  Descripción
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {moto.description}
                </p>
              </div>
            )}
          </div>

          <MotoSpecifications moto={moto} />
        </div>
      </div>

      {relatedMotos.length > 0 && (
        <section className="mt-16 border-t border-line pt-12">
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink">
              Otras unidades disponibles
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('/catalogo')}
              className="text-sm font-semibold text-orange-600 hover:text-orange-500 dark:text-orange-400 dark:hover:text-orange-300 whitespace-nowrap"
            >
              Ver catálogo
            </button>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedMotos.slice(0, 3).map((item) => (
              <MotoCard key={item.id} moto={item} onSelect={onSelectMoto} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
