import {Check, Copy, RefreshCw} from 'lucide-react';
import {useState} from 'react';
import {isLiveSheetConfigured, SITE_CONFIG} from '../../config/site';
import type {DataSourceMode} from '../../types/moto.types';

interface IntegrationPageProps {
  source: DataSourceMode;
  fetchedAt: number | null;
  totalMotos: number;
  onForceRefresh: () => void;
}

const APPS_SCRIPT_SNIPPET = `function doGet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var motosSheet = ss.getSheetByName('Motos');
  var fotosSheet = ss.getSheetByName('Fotos');

  var motos = sheetToObjects(motosSheet);
  var fotos = sheetToObjects(fotosSheet);

  var payload = {
    motos: motos,
    fotos: fotos
  };

  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

function sheetToObjects(sheet) {
  if (!sheet) return [];
  var values = sheet.getDataRange().getValues();
  if (values.length < 2) return [];

  var headers = values[0].map(function (h) {
    return String(h).trim().toLowerCase();
  });

  return values.slice(1)
    .filter(function (row) {
      return row.some(function (cell) {
        return cell !== '' && cell !== null;
      });
    })
    .map(function (row) {
      var obj = {};
      headers.forEach(function (header, idx) {
        var val = row[idx];
        obj[header] = val instanceof Date ? val.toISOString().slice(0, 10) : val;
      });
      return obj;
    });
}`;

const DRIVE_TREE = `CatalogoMotos/
├── MOTO-001/
│   ├── frontal.jpg
│   ├── lateral.jpg
│   ├── trasera.jpg
│   └── motor.jpg
├── MOTO-002/
│   ├── frontal.jpg
│   └── lateral.jpg
└── MOTO-003/
    ├── frontal.jpg
    └── lateral.jpg`;

export function IntegrationPage({
  source,
  fetchedAt,
  totalMotos,
  onForceRefresh,
}: IntegrationPageProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyScript = async () => {
    try {
      await navigator.clipboard.writeText(APPS_SCRIPT_SNIPPET);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-5 py-10 lg:px-8 lg:py-14">
      <div className="border-b border-line pb-7">
        <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          Integración con Google Sheets y Drive
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary">
          El catálogo funciona en modo de solo lectura sin backend propio ni base
          de datos tradicional. Administra inventario y fotografías directamente
          desde tu hoja de cálculo <strong className="text-ink">CatalogoMotos</strong>.
        </p>
      </div>

      {/* Estado de fuente actual */}
      <section className="mt-8 rounded-lg border border-line bg-surface p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-semibold text-ink">
              Origen de datos activo
            </h2>
            <p className="mt-1 text-sm text-ink-secondary">
              {source === 'google-sheets'
                ? 'Conectado al endpoint público de Google Apps Script (caché de 5 minutos).'
                : 'Modo de vista previa local. Define VITE_APPS_SCRIPT_URL para conectar tu hoja real.'}
            </p>
            <p className="mt-2 text-xs text-ink-muted tabular-nums">
              Unidades cargadas: {totalMotos}
              {fetchedAt && (
                <>
                  {' '}· Última lectura:{' '}
                  {new Date(fetchedAt).toLocaleTimeString('es-ES', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </>
              )}
              {!isLiveSheetConfigured() && ' · WhatsApp: pendiente en VITE_WHATSAPP_NUMBER'}
            </p>
          </div>
          <button
            type="button"
            onClick={onForceRefresh}
            className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-md border border-line-strong bg-surface-alt px-4 text-xs font-semibold text-ink transition-colors hover:bg-surface-elevated whitespace-nowrap shrink-0"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Limpiar caché y recargar</span>
          </button>
        </div>
      </section>

      {/* Estructura de pestañas */}
      <section className="mt-10 space-y-6">
        <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
          01. Estructura de Google Sheets
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-line bg-surface p-5">
            <h3 className="text-sm font-semibold text-ink">
              Pestaña: Motos
            </h3>
            <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-ink-secondary">
              <li><code className="text-orange-600 dark:text-orange-400">id</code> — identificador único (ej. MOTO-001)</li>
              <li><code className="text-orange-600 dark:text-orange-400">slug</code> — URL amigable opcional</li>
              <li><code className="text-orange-600 dark:text-orange-400">marca</code>, <code className="text-orange-600 dark:text-orange-400">modelo</code>, <code className="text-orange-600 dark:text-orange-400">año</code></li>
              <li><code className="text-orange-600 dark:text-orange-400">cilindrada</code> — valor numérico en cc</li>
              <li><code className="text-orange-600 dark:text-orange-400">precio</code>, <code className="text-orange-600 dark:text-orange-400">moneda</code> (USD, MXN, EUR…)</li>
              <li><code className="text-orange-600 dark:text-orange-400">condicion</code> — nueva | usada</li>
              <li><code className="text-orange-600 dark:text-orange-400">estado</code> — disponible | reservada | vendida</li>
              <li><code className="text-orange-600 dark:text-orange-400">descripcion</code> — texto comercial</li>
              <li><code className="text-orange-600 dark:text-orange-400">destacado</code> — TRUE | FALSE</li>
              <li><code className="text-orange-600 dark:text-orange-400">fecha_publicacion</code> — YYYY-MM-DD</li>
            </ul>
          </div>

          <div className="rounded-lg border border-line bg-surface p-5">
            <h3 className="text-sm font-semibold text-ink">
              Pestaña: Fotos (relación 1:N)
            </h3>
            <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-ink-secondary">
              <li><code className="text-orange-600 dark:text-orange-400">id</code> — identificador único (ej. IMG-001)</li>
              <li><code className="text-orange-600 dark:text-orange-400">moto_id</code> — coincide con id en Motos</li>
              <li><code className="text-orange-600 dark:text-orange-400">url</code> — enlace público de Google Drive o CDN</li>
              <li><code className="text-orange-600 dark:text-orange-400">orden</code> — posición en la galería (1, 2, 3…)</li>
              <li><code className="text-orange-600 dark:text-orange-400">principal</code> — TRUE | FALSE</li>
              <li><code className="text-orange-600 dark:text-orange-400">alt</code> — descripción accesible de la foto</li>
            </ul>
            <p className="mt-4 text-xs text-ink-muted">
              Los enlaces de Google Drive se transforman automáticamente al
              formato embebible en <code>normalizeImageUrl()</code> para facilitar
              una futura migración a Cloudinary.
            </p>
          </div>
        </div>
      </section>

      {/* Estructura Google Drive */}
      <section className="mt-10 space-y-4">
        <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
          02. Carpetas en Google Drive
        </h2>
        <pre className="overflow-x-auto rounded-lg border border-line bg-surface-alt p-5 text-xs leading-relaxed text-ink">
          {DRIVE_TREE}
        </pre>
        <p className="text-xs text-ink-secondary">
          Asigna permiso público de solo lectura (&quot;Cualquier persona con el
          enlace — Lector&quot;) únicamente a las fotografías que quieras publicar.
        </p>
      </section>

      {/* Google Apps Script */}
      <section className="mt-10 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            03. Endpoint en Google Apps Script
          </h2>
          <button
            type="button"
            onClick={handleCopyScript}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-line-strong bg-surface-alt px-3.5 text-xs font-semibold text-ink transition-colors hover:bg-surface-elevated"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                <span>Código copiado</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Copiar Code.gs</span>
              </>
            )}
          </button>
        </div>

        <pre className="overflow-x-auto rounded-lg border border-line bg-surface-alt p-5 text-xs leading-relaxed text-ink">
          {APPS_SCRIPT_SNIPPET}
        </pre>
      </section>

      {/* Variables de entorno */}
      <section className="mt-10 space-y-4">
        <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
          04. Variables públicas requeridas
        </h2>
        <div className="overflow-hidden rounded-lg border border-line bg-surface">
          <dl className="divide-y divide-line text-xs">
            {[
              {
                key: 'VITE_APPS_SCRIPT_URL',
                desc: 'URL publicada del Web App de Google Apps Script (solo lectura).',
                val: SITE_CONFIG.appsScriptUrl ? 'Configurada' : 'Pendiente',
              },
              {
                key: 'VITE_WHATSAPP_NUMBER',
                desc: 'Número con código de país, solo dígitos (ej. 5215512345678).',
                val: SITE_CONFIG.whatsappNumber ? 'Configurado' : 'Pendiente',
              },
              {
                key: 'VITE_BUSINESS_NAME',
                desc: 'Nombre comercial del catálogo.',
                val: SITE_CONFIG.businessName,
              },
              {
                key: 'VITE_SITE_URL',
                desc: 'Dominio final para Open Graph y canonical.',
                val: SITE_CONFIG.siteUrl || 'Pendiente',
              },
            ].map((item) => (
              <div
                key={item.key}
                className="flex flex-col gap-1 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <dt className="font-semibold text-orange-600 dark:text-orange-400">{item.key}</dt>
                  <dd className="mt-0.5 text-ink-secondary">{item.desc}</dd>
                </div>
                <span className="shrink-0 text-ink">{item.val}</span>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}
