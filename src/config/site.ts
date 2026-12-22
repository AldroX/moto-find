const env = import.meta.env;

export const SITE_CONFIG = {
  businessName: (env.VITE_BUSINESS_NAME as string | undefined)?.trim() || 'MotoRuta',
  appsScriptUrl: (env.VITE_APPS_SCRIPT_URL as string | undefined)?.trim() || '',
  whatsappNumber: ((env.VITE_WHATSAPP_NUMBER as string | undefined) || '').replace(/\D/g, ''),
  contactEmail: (env.VITE_CONTACT_EMAIL as string | undefined)?.trim() || '',
  contactCity: (env.VITE_CONTACT_CITY as string | undefined)?.trim() || '',
  siteUrl: (env.VITE_SITE_URL as string | undefined)?.trim() || '',
  cacheTtlMs: 5 * 60 * 1000, // 5 minutos
} as const;

export const HERO_IMAGE_PATH = '/src/assets/images/hero_moto_showroom_1797911074718.jpg';
export const ENGINE_DETAIL_IMAGE_PATH = '/src/assets/images/moto_detail_engine_1797911076935.jpg';

export function isLiveSheetConfigured(): boolean {
  return Boolean(SITE_CONFIG.appsScriptUrl && SITE_CONFIG.appsScriptUrl.startsWith('http'));
}
