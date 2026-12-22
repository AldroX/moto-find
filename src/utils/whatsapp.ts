import {SITE_CONFIG} from '../config/site';
import type {Moto} from '../types/moto.types';
import {formatPrice, getMotoFullName} from './formatters';

function getPhoneNumber(override?: string): string {
  const raw = (override ?? SITE_CONFIG.whatsappNumber).replace(/\D/g, '');
  return raw;
}

export function hasConfiguredWhatsApp(override?: string): boolean {
  return getPhoneNumber(override).length >= 8;
}

export function buildMotoWhatsAppMessage(moto: Moto): string {
  const fullName = getMotoFullName(moto);
  const priceText = formatPrice(moto.price, moto.currency);

  return [
    'Hola, estoy interesado en la moto:',
    '',
    fullName,
    `Año: ${moto.year}`,
    `Cilindrada: ${moto.displacement} cc`,
    `Precio: ${priceText}`,
    '',
    '¿Podrían darme más información?',
  ].join('\n');
}

export function buildMotoWhatsAppUrl(moto: Moto, phoneOverride?: string): string {
  const phone = getPhoneNumber(phoneOverride);
  const message = encodeURIComponent(buildMotoWhatsAppMessage(moto));
  if (!phone) {
    return `https://wa.me/?text=${message}`;
  }
  return `https://wa.me/${phone}?text=${message}`;
}

export function buildGeneralWhatsAppUrl(customMessage?: string, phoneOverride?: string): string {
  const phone = getPhoneNumber(phoneOverride);
  const message = encodeURIComponent(
    customMessage ||
      `Hola, vengo del catálogo web de ${SITE_CONFIG.businessName}. Quisiera recibir información sobre las motos disponibles.`
  );
  if (!phone) {
    return `https://wa.me/?text=${message}`;
  }
  return `https://wa.me/${phone}?text=${message}`;
}
