import {isLiveSheetConfigured} from '../config/site';
import {PREVIEW_MOTOS} from '../data/preview-catalog';
import type {CatalogResult, Moto} from '../types/moto.types';
import {clearSheetsCache, getMotosFromSheet} from './google-sheets.service';

export async function getCatalog(forceRefresh = false): Promise<CatalogResult> {
  if (!isLiveSheetConfigured()) {
    return {
      motos: PREVIEW_MOTOS,
      source: 'preview',
      fetchedAt: Date.now(),
      fromCache: false,
    };
  }

  const result = await getMotosFromSheet(forceRefresh);
  return {
    motos: result.motos,
    source: 'google-sheets',
    fetchedAt: result.fetchedAt,
    fromCache: result.fromCache,
  };
}

export async function getAllMotos(forceRefresh = false): Promise<Moto[]> {
  const {motos} = await getCatalog(forceRefresh);
  return motos;
}

export async function getAvailableMotos(): Promise<Moto[]> {
  const motos = await getAllMotos();
  return motos.filter((moto) => moto.status === 'disponible');
}

export async function getFeaturedMotos(): Promise<Moto[]> {
  const motos = await getAllMotos();
  return motos.filter((moto) => moto.featured && moto.status !== 'vendida');
}

export async function getMotoBySlug(slug: string): Promise<Moto | null> {
  const motos = await getAllMotos();
  return motos.find((moto) => moto.slug === slug) ?? null;
}

export function clearCatalogCache(): void {
  clearSheetsCache();
}
