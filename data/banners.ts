import type { Banner, Promotion } from '@/types';

export const homeAnnouncements = [
  {
    id: 'ann-1',
    text: 'Hasta 6 cuotas sin interés con todos los bancos',
  },
  {
    id: 'ann-2',
    text: 'Envío gratis en compras mayores de $120.000',
  },
  {
    id: 'ann-3',
    text: 'Pedí hoy y te llega al próximo día',
  },
] as const;

export const banners: Banner[] = [
  {
    id: 'banner-1',
    title: 'NUEVA TEMPORADA',
    subtitle: 'Lo último para entrenar, salir y competir',
    image: 'https://highxtar.com/wp-content/uploads/2026/04/thumb-oasis-adidas-originals-1-1440x1080.jpg',
    ctaLabel: 'Comprar',
    linkType: 'sale',
  },
  {
    id: 'banner-2',
    title: 'SNEAKERS ICONICOS',
    subtitle: 'Estilos que marcan el ritmo',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1400&q=80',
    ctaLabel: 'Explorar',
    linkType: 'category',
    linkId: 'cat-sneakers',
  },
  {
    id: 'banner-3',
    title: 'CAMPERAS',
    subtitle: 'Abrigo con actitud PUMA',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1400&q=80',
    ctaLabel: 'Ver colección',
    linkType: 'category',
    linkId: 'cat-jackets',
  },
];

export const promotions: Promotion[] = [
  {
    id: 'promo-1',
    title: 'Bienvenida',
    description: '10% en tu primera compra sobre $50',
    code: 'WELCOME10',
    discountType: 'percent',
    discountValue: 10,
    minOrderAmount: 50,
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80',
  },
  {
    id: 'promo-2',
    title: 'Flash Sale',
    description: '20% en pedidos mayores a $120',
    code: 'SAVE20',
    discountType: 'percent',
    discountValue: 20,
    minOrderAmount: 120,
    image: 'https://images.unsplash.com/photo-1607083206968-13611e3d76db?w=800&q=80',
  },
  {
    id: 'promo-3',
    title: 'Envío smart',
    description: '$15 de descuento desde $80',
    code: 'FLAT15',
    discountType: 'fixed',
    discountValue: 15,
    minOrderAmount: 80,
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
  },
];
