export const STORAGE_KEYS = {
  USERS: '@ecommerce/users',
  SESSION: '@ecommerce/session',
  CART: '@ecommerce/cart',
  FAVORITES: '@ecommerce/favorites',
  ORDERS: '@ecommerce/orders',
  SETTINGS: '@ecommerce/settings',
} as const;

export const APP_CONFIG = {
  name: 'Lumina',
  tagline: 'Movete. Destacá. Repetí.',
  currency: 'ARS',
  currencySymbol: '$',
  freeShippingThreshold: 189999,
  shippingCost: 9999,
  taxRate: 0.21,
} as const;

export const COUPONS = {
  WELCOME10: { code: 'WELCOME10', type: 'percent' as const, value: 10, minOrder: 50 },
  SAVE20: { code: 'SAVE20', type: 'percent' as const, value: 20, minOrder: 120 },
  FLAT15: { code: 'FLAT15', type: 'fixed' as const, value: 15, minOrder: 80 },
} as const;

export const SORT_OPTIONS = [
  { value: 'popularity', label: 'Destacados' },
  { value: 'price_asc', label: 'Precio: menor' },
  { value: 'price_desc', label: 'Precio: mayor' },
  { value: 'best_sellers', label: 'Más vendidos' },
  { value: 'newest', label: 'Novedades' },
] as const;

/** Talles de zapatillas (ARG) con equivalente EUR */
export const SNEAKER_SIZES = [
  { value: '34.5', label: '34.5 (35.5 EUR)' },
  { value: '35', label: '35 (36 EUR)' },
  { value: '36', label: '36 (37 EUR)' },
  { value: '36.5', label: '36.5 (37.5 EUR)' },
  { value: '37', label: '37 (38 EUR)' },
  { value: '37.5', label: '37.5 (38.5 EUR)' },
  { value: '38', label: '38 (39 EUR)' },
  { value: '39', label: '39 (40 EUR)' },
  { value: '39.5', label: '39.5 (40.5 EUR)' },
  { value: '40', label: '40 (41 EUR)' },
  { value: '41', label: '41 (42 EUR)' },
  { value: '41.5', label: '41.5 (42.5 EUR)' },
  { value: '42', label: '42 (43 EUR)' },
  { value: '43', label: '43 (44 EUR)' },
  { value: '43.5', label: '43.5 (44.5 EUR)' },
  { value: '44', label: '44 (45 EUR)' },
  { value: '45', label: '45 (46 EUR)' },
  { value: '46', label: '46 (47 EUR)' },
  { value: '47', label: '47 (48 EUR)' },
] as const;

export const NATIONAL_TAX_RATE = 0.21;
