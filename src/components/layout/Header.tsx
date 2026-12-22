import {Menu, Moon, Sun, X} from 'lucide-react';
import {useState} from 'react';
import {SITE_CONFIG} from '../../config/site';
import type {ThemeMode} from '../../hooks/useTheme';
import {WhatsAppButton} from './WhatsAppButton';

export type AppRoute = 'home' | 'catalog' | 'detail' | 'integration';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  {label: 'Inicio', path: '/'},
  {label: 'Catálogo', path: '/catalogo'},
  {label: 'Destacadas', path: '/#destacadas'},
  {label: 'Integración', path: '/integracion'},
];

export function Header({
  currentPath,
  onNavigate,
  theme,
  onToggleTheme,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    path: string
  ) => {
    event.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  const isDark = theme === 'dark';
  const themeLabel = isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro';

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-canvas/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-5 lg:px-8">
        {/* Zona 1: Wordmark único */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="font-display text-2xl font-bold tracking-wide text-ink whitespace-nowrap shrink-0"
        >
          {SITE_CONFIG.businessName}
        </a>

        {/* Zona 2: Enlaces de navegación de una sola línea */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-7 text-sm font-medium text-ink-secondary md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.path === '/'
                ? currentPath === '/'
                : item.path === '/catalogo'
                  ? currentPath.startsWith('/catalogo') ||
                    currentPath.startsWith('/motos/')
                  : currentPath === item.path;

            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-ink after:absolute after:right-0 after:bottom-0 after:left-0 after:h-px after:bg-orange-500'
                    : 'hover:text-ink'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zona 3: Acción principal + selector de tema */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={themeLabel}
            title={themeLabel}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-surface text-ink-secondary transition-colors hover:border-line-strong hover:text-ink shrink-0"
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <div className="hidden md:block">
            <WhatsAppButton size="sm" label="WhatsApp" />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-surface text-ink transition-colors hover:border-line-strong hover:bg-surface-hover md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menú móvil desplegable */}
      {mobileOpen && (
        <div className="border-t border-line bg-surface px-5 py-4 md:hidden">
          <nav aria-label="Menú móvil" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-ink transition-colors hover:bg-surface-hover"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 border-t border-line pt-3">
            <WhatsAppButton label="Escribir por WhatsApp" fullWidth />
          </div>
        </div>
      )}
    </header>
  );
}
