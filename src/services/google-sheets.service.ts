import {isLiveSheetConfigured, SITE_CONFIG} from '../config/site';
import type {
  AppsScriptCatalogPayload,
  Moto,
  MotoCondition,
  MotoImage,
  MotoStatus,
  RawSheetMoto,
  RawSheetPhoto,
} from '../types/moto.types';
import {slugifyText} from '../utils/formatters';

const CACHE_KEY = 'motoruta_catalog_cache_v1';
const REQUEST_TIMEOUT_MS = 12000;

interface CacheEnvelope {
  fetchedAt: number;
  sourceUrl: string;
  motos: Moto[];
}

let memoryCache: CacheEnvelope | null = null;

function parseBoolean(value: unknown): boolean {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'number') return value === 1;
  const normalized = String(value ?? '').trim().toLowerCase();
  return ['true', '1', 'si', 'sí', 'yes', 'x', 'verdadero'].includes(normalized);
}

function parseNumber(value: unknown, fallback = 0): number {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  const cleaned = String(value ?? '')
    .replace(/[^0-9.,-]/g, '')
    .replace(/,/g, '');
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function normalizeStatus(value: unknown): MotoStatus {
  const normalized = String(value ?? '').trim().toLowerCase();
  if (normalized.startsWith('reserv')) return 'reservada';
  if (normalized.startsWith('vend')) return 'vendida';
  return 'disponible';
}

function normalizeCondition(value: unknown): MotoCondition {
  const normalized = String(value ?? '').trim().toLowerCase();
  if (normalized.startsWith('nuev') || normalized === 'new') return 'nueva';
  return 'usada';
}

/**
 * Normaliza URLs de imágenes manteniendo la integración desacoplada.
 * Convierte enlaces de visualización de Google Drive a enlaces embebibles de alta fiabilidad.
 * Si en el futuro se migra a Cloudinary u otro CDN, solo se ajusta esta función.
 */
export function normalizeImageUrl(rawUrl: string): string {
  const url = (rawUrl || '').trim();
  if (!url) return '';

  // Detecta enlaces de Google Drive (/file/d/ID/view, ?id=ID, /open?id=ID)
  const fileIdMatch =
    url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) ||
    url.match(/[?&]id=([a-zA-Z0-9_-]+)/) ||
    url.match(/\/d\/([a-zA-Z0-9_-]+)/);

  if (url.includes('drive.google.com') && fileIdMatch?.[1]) {
    const fileId = fileIdMatch[1];
    return `https://drive.google.com/thumbnail?id=${fileId}&sz=w1600`;
  }

  return url;
}

function transformPhoto(raw: RawSheetPhoto, index: number, fallbackAlt: string): MotoImage | null {
  const url = normalizeImageUrl(String(raw.url ?? ''));
  if (!url) return null;

  return {
    id: String(raw.id ?? `IMG-${index + 1}`),
    url,
    order: parseNumber(raw.orden ?? raw.order, index + 1),
    isPrimary: parseBoolean(raw.principal ?? raw.isPrimary),
    alt: String(raw.alt ?? '').trim() || fallbackAlt,
  };
}

function transformMoto(raw: RawSheetMoto, photosByMotoId: Map<string, MotoImage[]>): Moto | null {
  const id = String(raw.id ?? '').trim();
  const brand = String(raw.marca ?? raw.brand ?? '').trim();
  const model = String(raw.modelo ?? raw.model ?? '').trim();

  if (!id || (!brand && !model)) {
    return null;
  }

  const year = parseNumber(raw.año ?? raw.anio ?? raw.year, 0);
  const displacement = parseNumber(raw.cilindrada ?? raw.displacement, 0);
  const price = parseNumber(raw.precio ?? raw.price, 0);
  const currency = String(raw.moneda ?? raw.currency ?? 'USD').trim().toUpperCase() || 'USD';
  const slug =
    String(raw.slug ?? '').trim() ||
    slugifyText(`${brand}-${model}-${year || id}`);

  const rawPhotos = photosByMotoId.get(id) ?? [];
  const sortedPhotos = [...rawPhotos].sort((a, b) => {
    if (a.isPrimary && !b.isPrimary) return -1;
    if (!a.isPrimary && b.isPrimary) return 1;
    return a.order - b.order;
  });

  if (sortedPhotos.length > 0 && !sortedPhotos.some((p) => p.isPrimary)) {
    sortedPhotos[0] = {...sortedPhotos[0], isPrimary: true};
  }

  return {
    id,
    slug,
    brand,
    model,
    year,
    displacement,
    price,
    currency,
    condition: normalizeCondition(raw.condicion ?? raw.condition),
    status: normalizeStatus(raw.estado ?? raw.status),
    description: String(raw.descripcion ?? raw.description ?? '').trim(),
    featured: parseBoolean(raw.destacado ?? raw.featured),
    publishedAt: String(raw.fecha_publicacion ?? raw.publishedAt ?? '').trim() || undefined,
    images: sortedPhotos,
  };
}

function normalizePayload(payload: unknown): Moto[] {
  if (!payload || typeof payload !== 'object') {
    throw new Error('La respuesta de Google Apps Script no tiene un formato JSON válido.');
  }

  const data = payload as AppsScriptCatalogPayload;
  if (!Array.isArray(data.motos)) {
    throw new Error('El endpoint debe devolver un arreglo en la propiedad "motos".');
  }

  const rawPhotos = Array.isArray(data.fotos)
    ? data.fotos
    : Array.isArray(data.photos)
      ? data.photos
      : [];

  const photosByMotoId = new Map<string, MotoImage[]>();
  rawPhotos.forEach((rawPhoto, index) => {
    const motoId = String(rawPhoto.moto_id ?? rawPhoto.motoId ?? '').trim();
    if (!motoId) return;

    const image = transformPhoto(rawPhoto, index, `Fotografía de ${motoId}`);
    if (!image) return;

    const existing = photosByMotoId.get(motoId) ?? [];
    existing.push(image);
    photosByMotoId.set(motoId, existing);
  });

  const motos: Moto[] = [];
  data.motos.forEach((rawMoto) => {
    const moto = transformMoto(rawMoto, photosByMotoId);
    if (moto) {
      motos.push(moto);
    }
  });

  return motos;
}

function readLocalStorageCache(): CacheEnvelope | null {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as CacheEnvelope;
    if (
      !parsed ||
      typeof parsed.fetchedAt !== 'number' ||
      !Array.isArray(parsed.motos) ||
      parsed.sourceUrl !== SITE_CONFIG.appsScriptUrl
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeLocalStorageCache(envelope: CacheEnvelope): void {
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(envelope));
  } catch {
    // Ignora errores de cuota en navegadores restringidos
  }
}

export function clearSheetsCache(): void {
  memoryCache = null;
  try {
    window.localStorage.removeItem(CACHE_KEY);
  } catch {
    // Ignora si localStorage no está disponible
  }
}

export async function getMotosFromSheet(forceRefresh = false): Promise<{
  motos: Moto[];
  fetchedAt: number;
  fromCache: boolean;
}> {
  if (!isLiveSheetConfigured()) {
    throw new Error('VITE_APPS_SCRIPT_URL no está configurada.');
  }

  const now = Date.now();
  const ttl = SITE_CONFIG.cacheTtlMs;

  if (!forceRefresh) {
    if (
      memoryCache &&
      memoryCache.sourceUrl === SITE_CONFIG.appsScriptUrl &&
      now - memoryCache.fetchedAt < ttl
    ) {
      return {
        motos: memoryCache.motos,
        fetchedAt: memoryCache.fetchedAt,
        fromCache: true,
      };
    }

    const stored = readLocalStorageCache();
    if (stored && now - stored.fetchedAt < ttl) {
      memoryCache = stored;
      return {
        motos: stored.motos,
        fetchedAt: stored.fetchedAt,
        fromCache: true,
      };
    }
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(SITE_CONFIG.appsScriptUrl, {
      method: 'GET',
      headers: {Accept: 'application/json'},
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Error al consultar el catálogo (HTTP ${response.status}).`);
    }

    const json = await response.json();
    const motos = normalizePayload(json);
    const envelope: CacheEnvelope = {
      fetchedAt: now,
      sourceUrl: SITE_CONFIG.appsScriptUrl,
      motos,
    };

    memoryCache = envelope;
    writeLocalStorageCache(envelope);

    return {motos, fetchedAt: now, fromCache: false};
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new Error('La conexión con Google Sheets excedió el tiempo de espera.');
    }
    throw error instanceof Error
      ? error
      : new Error('No se pudo conectar con el endpoint de Google Sheets.');
  } finally {
    window.clearTimeout(timeoutId);
  }
}
