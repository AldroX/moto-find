import {SITE_CONFIG} from '../../config/site';
import {WhatsAppButton} from './WhatsAppButton';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({onNavigate}: FooterProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="border-t border-line bg-footer">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="font-display text-2xl font-bold tracking-wide text-ink"
            >
              {SITE_CONFIG.businessName}
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-secondary">
              Catálogo curado de motocicletas nuevas y usadas. Consulta fichas
              técnicas, galerías detalladas y coordina tu visita directamente por
              WhatsApp.
            </p>
            {(SITE_CONFIG.contactCity || SITE_CONFIG.contactEmail) && (
              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
                {SITE_CONFIG.contactCity && <span>{SITE_CONFIG.contactCity}</span>}
                {SITE_CONFIG.contactCity && SITE_CONFIG.contactEmail && (
                  <span aria-hidden="true">·</span>
                )}
                {SITE_CONFIG.contactEmail && (
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="hover:text-ink"
                  >
                    {SITE_CONFIG.contactEmail}
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-ink">
              Navegación
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-secondary">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleLink(e, '/')}
                  className="transition-colors hover:text-orange-600 dark:hover:text-orange-400"
                >
                  Inicio
                </a>
              </li>
              <li>
                <a
                  href="/catalogo"
                  onClick={(e) => handleLink(e, '/catalogo')}
                  className="transition-colors hover:text-orange-600 dark:hover:text-orange-400"
                >
                  Catálogo completo
                </a>
              </li>
              <li>
                <a
                  href="/#destacadas"
                  onClick={(e) => handleLink(e, '/#destacadas')}
                  className="transition-colors hover:text-orange-600 dark:hover:text-orange-400"
                >
                  Motos destacadas
                </a>
              </li>
              <li>
                <a
                  href="/integracion"
                  onClick={(e) => handleLink(e, '/integracion')}
                  className="transition-colors hover:text-orange-600 dark:hover:text-orange-400"
                >
                  Guía Google Sheets
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold text-ink">
              Atención comercial
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
              Sin carritos ni registros. Escríbenos directo para verificar
              disponibilidad, coordinar una prueba o resolver dudas técnicas.
            </p>
            <div className="mt-5">
              <WhatsAppButton label="Consultar por WhatsApp" size="md" />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.businessName}. Catálogo
            informativo de solo lectura.
          </p>
          <p>Precios y disponibilidad sujetos a confirmación por WhatsApp.</p>
        </div>
      </div>
    </footer>
  );
}
