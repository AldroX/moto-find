import {useCallback, useEffect, useMemo, useState} from 'react';
import {Footer} from './components/layout/Footer';
import {Header} from './components/layout/Header';
import {FloatingWhatsAppButton} from './components/layout/WhatsAppButton';
import {CatalogPage} from './components/pages/CatalogPage';
import {HomePage} from './components/pages/HomePage';
import {IntegrationPage} from './components/pages/IntegrationPage';
import {MotoDetailPage} from './components/pages/MotoDetailPage';
import {SITE_CONFIG} from './config/site';
import {useTheme} from './hooks/useTheme';
import {clearCatalogCache, getCatalog} from './services/moto.service';
import type {DataSourceMode, Moto} from './types/moto.types';
import {formatPrice, getMotoFullName} from './utils/formatters';

function getCurrentRoute(): string {
  return window.location.pathname || '/';
}

function updateDocumentMeta(title: string, description: string) {
  document.title = title;
  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', content);
  };
  setMeta('meta[name="description"]', description);
  setMeta('meta[property="og:title"]', title);
  setMeta('meta[property="og:description"]', description);
  setMeta('meta[name="twitter:title"]', title);
  setMeta('meta[name="twitter:description"]', description);
}

function updateVehicleJsonLd(moto: Moto | null) {
  const existing = document.getElementById('ld-json-vehicle');
  if (!moto) {
    existing?.remove();
    return;
  }

  const script = existing ?? document.createElement('script');
  script.id = 'ld-json-vehicle';
  script.setAttribute('type', 'application/ld+json');
  const fullName = getMotoFullName(moto);
  const availability =
    moto.status === 'disponible'
      ? 'https://schema.org/InStock'
      : moto.status === 'reservada'
        ? 'https://schema.org/LimitedAvailability'
        : 'https://schema.org/SoldOut';

  script.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Motorcycle',
    name: `${fullName} (${moto.year})`,
    brand: {'@type': 'Brand', name: moto.brand},
    model: moto.model,
    vehicleModelDate: String(moto.year),
    description: moto.description,
    image: moto.images.map((img) => img.url),
    offers: {
      '@type': 'Offer',
      price: moto.price,
      priceCurrency: moto.currency,
      availability,
    },
  });

  if (!existing) {
    document.head.appendChild(script);
  }
}

export default function App() {
  const {theme, toggleTheme} = useTheme();
  const [pathname, setPathname] = useState<string>(getCurrentRoute);
  const [motos, setMotos] = useState<Moto[]>([]);
  const [source, setSource] = useState<DataSourceMode>('preview');
  const [fetchedAt, setFetchedAt] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadCatalog = useCallback(async (forceRefresh = false) => {
    setLoading(true);
    setError(null);
    try {
      const result = await getCatalog(forceRefresh);
      setMotos(result.motos);
      setSource(result.source);
      setFetchedAt(result.fetchedAt);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'No pudimos obtener los datos del catálogo.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadCatalog(false);
  }, [loadCatalog]);

  useEffect(() => {
    const handlePopState = () => setPathname(getCurrentRoute());
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((target: string) => {
    if (target.startsWith('/#')) {
      const hashId = target.slice(2);
      if (window.location.pathname !== '/') {
        window.history.pushState({}, '', '/');
        setPathname('/');
        window.setTimeout(() => {
          document.getElementById(hashId)?.scrollIntoView({behavior: 'smooth'});
        }, 60);
      } else {
        document.getElementById(hashId)?.scrollIntoView({behavior: 'smooth'});
      }
      return;
    }

    if (window.location.pathname !== target) {
      window.history.pushState({}, '', target);
      setPathname(target);
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, []);

  const handleSelectMoto = useCallback(
    (slug: string) => {
      navigate(`/motos/${slug}`);
    },
    [navigate]
  );

  const handleForceRefresh = useCallback(() => {
    clearCatalogCache();
    void loadCatalog(true);
  }, [loadCatalog]);

  const detailSlug = pathname.startsWith('/motos/')
    ? decodeURIComponent(pathname.replace('/motos/', '').replace(/\/+$/, ''))
    : null;

  const selectedMoto = useMemo(() => {
    if (!detailSlug) return null;
    return motos.find((m) => m.slug === detailSlug) ?? null;
  }, [detailSlug, motos]);

  const featuredMotos = useMemo(
    () => motos.filter((m) => m.featured && m.status !== 'vendida'),
    [motos]
  );

  const relatedMotos = useMemo(() => {
    if (!selectedMoto) return [];
    return motos.filter(
      (m) => m.id !== selectedMoto.id && m.status === 'disponible'
    );
  }, [motos, selectedMoto]);

  // SEO dinámico por ruta
  useEffect(() => {
    const brand = SITE_CONFIG.businessName;

    if (detailSlug && selectedMoto) {
      const name = getMotoFullName(selectedMoto);
      updateDocumentMeta(
        `${name} ${selectedMoto.year} — ${brand}`,
        `${name} ${selectedMoto.year} (${selectedMoto.displacement} cc) · ${formatPrice(selectedMoto.price, selectedMoto.currency)}. Consulta ficha técnica y disponibilidad por WhatsApp.`
      );
      updateVehicleJsonLd(selectedMoto);
      return;
    }

    updateVehicleJsonLd(null);

    if (pathname.startsWith('/catalogo')) {
      updateDocumentMeta(
        `Catálogo de Motos — ${brand}`,
        'Explora todas las motos disponibles. Filtra por marca, modelo, precio, año y cilindrada y contacta directo por WhatsApp.'
      );
      return;
    }

    if (pathname.startsWith('/integracion')) {
      updateDocumentMeta(
        `Integración Google Sheets — ${brand}`,
        'Guía técnica para conectar el catálogo con Google Sheets, Google Drive y Google Apps Script.'
      );
      return;
    }

    updateDocumentMeta(
      `${brand} — Catálogo de Motos Seleccionadas`,
      'Explora nuestro catálogo de motos nuevas y usadas con fichas técnicas completas, galerías fotográficas y contacto directo por WhatsApp.'
    );
  }, [detailSlug, pathname, selectedMoto]);

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <Header
        currentPath={pathname}
        onNavigate={navigate}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main className="flex-1">
        {detailSlug !== null ? (
          <MotoDetailPage
            moto={selectedMoto}
            relatedMotos={relatedMotos}
            loading={loading}
            error={error}
            onRetry={() => void loadCatalog(true)}
            onNavigate={navigate}
            onSelectMoto={handleSelectMoto}
          />
        ) : pathname.startsWith('/catalogo') ? (
          <CatalogPage
            motos={motos}
            loading={loading}
            error={error}
            source={source}
            onRetry={handleForceRefresh}
            onSelectMoto={handleSelectMoto}
            onNavigate={navigate}
          />
        ) : pathname.startsWith('/integracion') ? (
          <IntegrationPage
            source={source}
            fetchedAt={fetchedAt}
            totalMotos={motos.length}
            onForceRefresh={handleForceRefresh}
          />
        ) : (
          <HomePage
            featuredMotos={featuredMotos}
            loading={loading}
            error={error}
            onRetry={handleForceRefresh}
            onNavigate={navigate}
            onSelectMoto={handleSelectMoto}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />
      <FloatingWhatsAppButton />
    </div>
  );
}
