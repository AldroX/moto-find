import {ArrowRight} from 'lucide-react';
import {HERO_IMAGE_PATH, SITE_CONFIG} from '../../config/site';
import type {Moto} from '../../types/moto.types';
import {MotoGrid} from '../catalog/MotoGrid';
import {WhatsAppButton} from '../layout/WhatsAppButton';
import {EmptyState} from '../ui/EmptyState';
import {SafeImage} from '../ui/SafeImage';
import {CatalogSkeleton} from '../ui/Skeleton';

interface HomePageProps {
  featuredMotos: Moto[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  onNavigate: (path: string) => void;
  onSelectMoto: (slug: string) => void;
}

const STEPS = [
  {
    number: '01.',
    title: 'Explora el catálogo',
    description:
      'Revisa fotografías en alta resolución, año, cilindrada, condición y precio de cada unidad publicada.',
  },
  {
    number: '02.',
    title: 'Filtra a tu medida',
    description:
      'Combina marca, modelo, rango de precio, año y cilindrada al instante sin recargar la página.',
  },
  {
    number: '03.',
    title: 'Escríbenos por WhatsApp',
    description:
      'Envía el detalle de la moto que te interesa con un clic para coordinar visitas o resolver dudas.',
  },
];

export function HomePage({
  featuredMotos,
  loading,
  error,
  onRetry,
  onNavigate,
  onSelectMoto,
}: HomePageProps) {
  return (
    <div>
      {/* Hero principal */}
      <section className="relative overflow-hidden border-b border-[#1e2128] bg-[#0b0c0e]">
        <div className="relative mx-auto flex min-h-[500px] max-w-7xl items-center px-5 py-20 lg:min-h-[600px] lg:px-8">
          <div className="absolute inset-0 -mx-0 lg:-mx-0">
            <SafeImage
              src={HERO_IMAGE_PATH}
              alt="Motocicleta destacada en sala de exhibición oscura"
              loading="eager"
              className="h-full w-full object-cover object-center lg:object-[72%_center]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#0d0e10] via-[#0d0e10]/85 to-[#0d0e10]/25"
              aria-hidden="true"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#0d0e10] via-transparent to-[#0d0e10]/40"
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 max-w-xl">
            <h1 className="font-display text-5xl font-bold leading-[0.98] tracking-tight text-zinc-50 sm:text-6xl lg:text-7xl">
              Encuentra tu próxima moto lista para rodar
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-zinc-300 sm:text-lg">
              Catálogo actualizado de motocicletas nuevas y usadas con fichas
              técnicas claras y trato directo por WhatsApp.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/catalogo')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-orange-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-500 whitespace-nowrap"
              >
                <span>Ver catálogo</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
              <WhatsAppButton
                label="Consultar por WhatsApp"
                variant="media"
                size="lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sección de motos destacadas */}
      <section
        id="destacadas"
        className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24"
      >
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Motos destacadas
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">
              Unidades seleccionadas actualmente activas en el catálogo.
            </p>
          </div>
          <a
            href="/catalogo"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/catalogo');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-600 transition-colors hover:text-orange-500 dark:text-orange-400 dark:hover:text-orange-300 whitespace-nowrap"
          >
            <span>Ver todas las motos</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {loading && <CatalogSkeleton count={4} />}

        {!loading && error && (
          <EmptyState
            variant="error"
            title="No pudimos cargar las motos destacadas"
            description={error}
            actionLabel="Reintentar"
            onAction={onRetry}
          />
        )}

        {!loading && !error && featuredMotos.length === 0 && (
          <EmptyState
            title="Sin unidades destacadas por el momento"
            description="Explora el catálogo completo para revisar todas las motocicletas disponibles."
            actionLabel="Ir al catálogo"
            onAction={() => onNavigate('/catalogo')}
          />
        )}

        {!loading && !error && featuredMotos.length > 0 && (
          <MotoGrid
            motos={featuredMotos.slice(0, 4)}
            onSelectMoto={onSelectMoto}
            columns={4}
            prioritizeFirst={4}
          />
        )}
      </section>

      {/* Flujo comercial directo */}
      <section className="border-t border-line bg-surface-alt">
        <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Compra simple, trato directo
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {STEPS.map((step) => (
              <div key={step.number} className="border-t border-line-strong pt-5">
                <h3 className="text-base font-semibold text-ink">
                  <span className="mr-2 font-display text-lg font-bold text-orange-600 dark:text-orange-400 tabular-nums">
                    {step.number}
                  </span>
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cierre comercial directo */}
      <section className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-16 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              ¿Buscas una cilindrada o modelo específico?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary sm:text-base">
              Escríbenos directamente a {SITE_CONFIG.businessName} por WhatsApp y
              te enviamos fotos adicionales, historial y disponibilidad real.
            </p>
          </div>
          <WhatsAppButton label="Escribir por WhatsApp" size="lg" />
        </div>
      </section>
    </div>
  );
}
