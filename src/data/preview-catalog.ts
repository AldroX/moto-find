import {ENGINE_DETAIL_IMAGE_PATH, HERO_IMAGE_PATH} from '../config/site';
import type {Moto} from '../types/moto.types';

/**
 * Datos de vista previa local utilizados únicamente cuando VITE_APPS_SCRIPT_URL
 * no está configurado. No representan registros reales de Google Sheets.
 */
export const PREVIEW_MOTOS: Moto[] = [
  {
    id: 'MOTO-001',
    slug: 'suzuki-gz-150-2024',
    brand: 'Suzuki',
    model: 'GZ 150',
    year: 2024,
    displacement: 150,
    price: 2150,
    currency: 'USD',
    condition: 'usada',
    status: 'disponible',
    featured: true,
    publishedAt: '2026-11-18',
    description:
      'Cruiser urbana ágil y económica con mantenimiento al día, detalles cromados impecables y doble escape en acero inoxidable. Ideal para recorridos diarios y escapadas de fin de semana.',
    images: [
      {
        id: 'IMG-001',
        url: '/src/assets/images/moto_suzuki_gn125_1797911074668.jpg',
        order: 1,
        isPrimary: true,
        alt: 'Suzuki GZ 150 negra vista tres cuartos frontal',
      },
      {
        id: 'IMG-002',
        url: ENGINE_DETAIL_IMAGE_PATH,
        order: 2,
        isPrimary: false,
        alt: 'Detalle mecánico del motor y sistema de transmisión',
      },
    ],
  },
  {
    id: 'MOTO-002',
    slug: 'triumph-street-triple-765-2023',
    brand: 'Triumph',
    model: 'Street Triple 765',
    year: 2023,
    displacement: 765,
    price: 10800,
    currency: 'USD',
    condition: 'usada',
    status: 'disponible',
    featured: true,
    publishedAt: '2026-11-24',
    description:
      'Naked de alto rendimiento en acabado gris mate con triple cilindro, frenos radiales Brembo y electrónica de asistencia en curva. Entrega inmediata con historial de servicio verificado.',
    images: [
      {
        id: 'IMG-003',
        url: '/src/assets/images/moto_yamaha_mt03_1797911075221.jpg',
        order: 1,
        isPrimary: true,
        alt: 'Triumph Street Triple 765 gris mate vista tres cuartos frontal',
      },
      {
        id: 'IMG-004',
        url: ENGINE_DETAIL_IMAGE_PATH,
        order: 2,
        isPrimary: false,
        alt: 'Detalle del bloque de motor y escape cepillado',
      },
    ],
  },
  {
    id: 'MOTO-003',
    slug: 'triumph-tiger-900-rally-2024',
    brand: 'Triumph',
    model: 'Tiger 900 Rally',
    year: 2024,
    displacement: 888,
    price: 14900,
    currency: 'USD',
    condition: 'nueva',
    status: 'disponible',
    featured: true,
    publishedAt: '2026-12-02',
    description:
      'Trail de aventura preparada para rutas largas y terrenos mixtos. Equipada con parabrisas alto, defensas tubulares, soportes para maletas y neumáticos de uso dual.',
    images: [
      {
        id: 'IMG-005',
        url: '/src/assets/images/moto_honda_cb500x_1797911075302.jpg',
        order: 1,
        isPrimary: true,
        alt: 'Triumph Tiger 900 Rally bronce satinado vista lateral frontal',
      },
      {
        id: 'IMG-006',
        url: ENGINE_DETAIL_IMAGE_PATH,
        order: 2,
        isPrimary: false,
        alt: 'Detalle de transmisión y escape de acero inoxidable',
      },
    ],
  },
  {
    id: 'MOTO-004',
    slug: 'suzuki-gsx-r1000-2022',
    brand: 'Suzuki',
    model: 'GSX-R1000',
    year: 2022,
    displacement: 999,
    price: 13500,
    currency: 'USD',
    condition: 'usada',
    status: 'disponible',
    featured: true,
    publishedAt: '2026-12-08',
    description:
      'Deportiva carenada con acabado grafito mate y líneas en naranja quemado. Chasis ligero de aluminio, escape compacto y excelente respuesta en aceleración.',
    images: [
      {
        id: 'IMG-007',
        url: '/src/assets/images/moto_kawasaki_ninja400_1797911076350.jpg',
        order: 1,
        isPrimary: true,
        alt: 'Suzuki GSX-R1000 grafito mate con líneas naranja',
      },
      {
        id: 'IMG-008',
        url: ENGINE_DETAIL_IMAGE_PATH,
        order: 2,
        isPrimary: false,
        alt: 'Detalle de estriberas mecanizadas y cadena de arrastre',
      },
    ],
  },
  {
    id: 'MOTO-005',
    slug: 'ducati-streetfighter-v4-2023',
    brand: 'Ducati',
    model: 'Streetfighter V4',
    year: 2023,
    displacement: 1103,
    price: 21900,
    currency: 'USD',
    condition: 'usada',
    status: 'reservada',
    featured: false,
    publishedAt: '2026-12-10',
    description:
      'Unidad actualmente reservada. Supernaked con motor V4, alerones biplano, suspensión electrónica y acabado negro carbón mate.',
    images: [
      {
        id: 'IMG-009',
        url: HERO_IMAGE_PATH,
        order: 1,
        isPrimary: true,
        alt: 'Ducati Streetfighter V4 en estudio oscuro',
      },
      {
        id: 'IMG-010',
        url: ENGINE_DETAIL_IMAGE_PATH,
        order: 2,
        isPrimary: false,
        alt: 'Detalle del motor y escape de titanio',
      },
    ],
  },
  {
    id: 'MOTO-006',
    slug: 'yamaha-mt-07-2021',
    brand: 'Yamaha',
    model: 'MT-07',
    year: 2021,
    displacement: 689,
    price: 7400,
    currency: 'USD',
    condition: 'usada',
    status: 'vendida',
    featured: false,
    publishedAt: '2026-10-15',
    description:
      'Unidad vendida. Bicilíndrica de par lineal con excelente versatilidad en ciudad y carretera.',
    images: [
      {
        id: 'IMG-011',
        url: ENGINE_DETAIL_IMAGE_PATH,
        order: 1,
        isPrimary: true,
        alt: 'Detalle mecánico Yamaha MT-07',
      },
    ],
  },
];
