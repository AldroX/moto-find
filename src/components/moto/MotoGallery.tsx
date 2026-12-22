import {ChevronLeft, ChevronRight, Maximize2, X} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import type {MotoImage} from '../../types/moto.types';
import {SafeImage} from '../ui/SafeImage';

interface MotoGalleryProps {
  images: MotoImage[];
  motoName: string;
}

export function MotoGallery({images, motoName}: MotoGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const safeImages =
    images.length > 0
      ? images
      : [
          {
            id: 'fallback',
            url: '',
            order: 1,
            isPrimary: true,
            alt: motoName,
          },
        ];

  const currentIndex = Math.min(activeIndex, safeImages.length - 1);
  const activeImage = safeImages[currentIndex];
  const hasMultiple = safeImages.length > 1;

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + safeImages.length) % safeImages.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % safeImages.length);
  };

  useEffect(() => {
    setActiveIndex(0);
  }, [motoName]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft' && hasMultiple) goPrev();
      if (e.key === 'ArrowRight' && hasMultiple) goNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || !hasMultiple) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 45) {
      if (delta > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  return (
    <div className="space-y-3">
      <div
        className="group relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-line bg-surface-alt"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <SafeImage
          src={activeImage.url}
          alt={activeImage.alt || motoName}
          width={1200}
          height={900}
          loading="eager"
          fallbackLabel={motoName}
          className="h-full w-full object-cover"
        />

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Fotografía anterior"
              className="absolute top-1/2 left-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/65 text-white transition-colors hover:bg-black/85"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Fotografía siguiente"
              className="absolute top-1/2 right-3 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/65 text-white transition-colors hover:bg-black/85"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        {activeImage.url && (
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Ampliar fotografía"
            className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-md bg-black/65 text-zinc-100 transition-colors hover:bg-black/85"
          >
            <Maximize2 className="h-4 w-4" />
          </button>
        )}

        {hasMultiple && (
          <div className="absolute bottom-3 left-3 rounded-md bg-black/65 px-2.5 py-1 text-xs font-medium text-zinc-200 tabular-nums">
            {currentIndex + 1} / {safeImages.length}
          </div>
        )}
      </div>

      {hasMultiple && (
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-5">
          {safeImages.map((image, idx) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Mostrar imagen ${idx + 1}: ${image.alt || motoName}`}
              className={`relative aspect-[4/3] overflow-hidden rounded-md border transition-all ${
                idx === currentIndex
                  ? 'border-orange-500 ring-1 ring-orange-500'
                  : 'border-line opacity-75 hover:opacity-100'
              }`}
            >
              <SafeImage
                src={image.url}
                alt={image.alt || motoName}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox pantalla completa */}
      {lightboxOpen && activeImage.url && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Galería ampliada de ${motoName}`}
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Cerrar vista ampliada"
            className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            className="relative flex max-h-[88vh] max-w-5xl items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <SafeImage
              src={activeImage.url}
              alt={activeImage.alt || motoName}
              loading="eager"
              className="max-h-[85vh] w-auto rounded-md object-contain"
            />
            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Anterior"
                  className="absolute left-3 flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Siguiente"
                  className="absolute right-3 flex h-11 w-11 items-center justify-center rounded-full bg-black/70 text-white hover:bg-black"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
