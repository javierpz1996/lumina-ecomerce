import type { Category } from '@/types';

export const categories: Category[] = [
  {
    id: 'cat-sneakers',
    name: 'Zapatillas',
    slug: 'zapatillas',
    image:
      'https://images.puma.com/image/upload/f_auto,q_auto,w_800,b_rgb:FAFAFA/global/406644/01/sv01/fnd/ARG/fmt/png',
    icon: 'footsteps-outline',
    productCount: 12,
  },
  {
    id: 'cat-jackets',
    name: 'Camperas',
    slug: 'camperas',
    image:
      'https://images.puma.com/image/upload/f_auto,q_auto,w_800,b_rgb:FAFAFA/global/688381/01/mod01/fnd/ARG/fmt/png',
    icon: 'snow-outline',
    productCount: 11,
  },
  {
    id: 'cat-tees',
    name: 'Remeras',
    slug: 'remeras',
    image:
      'https://images.puma.com/image/upload/f_auto,q_auto,w_800,b_rgb:FAFAFA/global/527734/02/mod01/fnd/ARG/fmt/png',
    icon: 'shirt-outline',
    productCount: 10,
  },
  {
    id: 'cat-shorts',
    name: 'Shorts',
    slug: 'shorts',
    image:
      'https://images.puma.com/image/upload/f_auto,q_auto,w_800,b_rgb:FAFAFA/global/526585/50/fnd/ARG/fmt/png',
    icon: 'fitness-outline',
    productCount: 10,
  },
];
