export type MotoStatus = 'disponible' | 'reservada' | 'vendida';

export type MotoCondition = 'nueva' | 'usada';

export interface MotoImage {
  id: string;
  url: string;
  order: number;
  isPrimary: boolean;
  alt: string;
}

export interface Moto {
  id: string;
  slug: string;
  brand: string;
  model: string;
  year: number;
  displacement: number;
  price: number;
  currency: string;
  condition: MotoCondition;
  status: MotoStatus;
  description: string;
  featured: boolean;
  publishedAt?: string;
  images: MotoImage[];
}

export type SortOption = 'price_asc' | 'price_desc' | 'year_desc' | 'year_asc';

export interface MotoFilterState {
  search: string;
  brand: string;
  model: string;
  minPrice: string;
  maxPrice: string;
  year: string;
  displacement: string;
  condition: string;
  status: string;
  sort: SortOption;
}

export type DataSourceMode = 'google-sheets' | 'preview';

export interface CatalogResult {
  motos: Moto[];
  source: DataSourceMode;
  fetchedAt: number;
  fromCache: boolean;
}

/**
 * Contratos sin transformar provenientes del endpoint de Google Apps Script.
 */
export interface RawSheetMoto {
  id?: string | number;
  slug?: string;
  marca?: string;
  brand?: string;
  modelo?: string;
  model?: string;
  año?: string | number;
  anio?: string | number;
  year?: string | number;
  cilindrada?: string | number;
  displacement?: string | number;
  precio?: string | number;
  price?: string | number;
  moneda?: string;
  currency?: string;
  condicion?: string;
  condition?: string;
  estado?: string;
  status?: string;
  descripcion?: string;
  description?: string;
  destacado?: string | boolean | number;
  featured?: string | boolean | number;
  fecha_publicacion?: string;
  publishedAt?: string;
}

export interface RawSheetPhoto {
  id?: string | number;
  moto_id?: string | number;
  motoId?: string | number;
  url?: string;
  orden?: string | number;
  order?: string | number;
  principal?: string | boolean | number;
  isPrimary?: string | boolean | number;
  alt?: string;
}

export interface AppsScriptCatalogPayload {
  motos: RawSheetMoto[];
  fotos?: RawSheetPhoto[];
  photos?: RawSheetPhoto[];
}
