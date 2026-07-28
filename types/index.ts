export type ProductColor = {
  id: string;
  name: string;
  hex: string;
};

export type ProductSize = string;

export type Product = {
  id: string;
  name: string;
  brand: string;
  description: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviewCount: number;
  images: string[];
  categoryId: string;
  colors: ProductColor[];
  sizes?: ProductSize[];
  stock: number;
  tags: string[];
  specifications: Record<string, string>;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isNew?: boolean;
  isOnSale?: boolean;
  soldCount: number;
  createdAt: string;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  image: string;
  icon: string;
  productCount: number;
};

export type Banner = {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  ctaLabel: string;
  linkType: 'category' | 'product' | 'sale';
  linkId?: string;
};

export type Promotion = {
  id: string;
  title: string;
  description: string;
  code: string;
  discountType: 'percent' | 'fixed';
  discountValue: number;
  minOrderAmount?: number;
  image?: string;
};

export type UserAddress = {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
};

export type UserPreferences = {
  notificationsEnabled: boolean;
  darkMode: 'system' | 'light' | 'dark';
  language: 'es' | 'en';
  currency: 'USD' | 'EUR' | 'ARS';
};

export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
  phone?: string;
  avatar?: string;
  addresses: UserAddress[];
  preferences: UserPreferences;
  createdAt: string;
};

export type AuthSession = {
  userId: string;
  email: string;
  token: string;
  loggedInAt: string;
};

export type CartItem = {
  id: string;
  productId: string;
  quantity: number;
  selectedColorId?: string;
  selectedSize?: string;
  addedAt: string;
};

export type CartState = {
  items: CartItem[];
  couponCode?: string;
  updatedAt: string;
};

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export type OrderItem = {
  productId: string;
  name: string;
  brand: string;
  image: string;
  price: number;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
};

export type Order = {
  id: string;
  userId: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  couponCode?: string;
  status: OrderStatus;
  shippingAddress: UserAddress;
  paymentMethod: string;
  createdAt: string;
  updatedAt: string;
};

export type SortOption =
  | 'popularity'
  | 'price_asc'
  | 'price_desc'
  | 'best_sellers'
  | 'newest';

export type ProductFilters = {
  query?: string;
  categoryId?: string;
  brands?: string[];
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  colors?: string[];
  sizes?: string[];
  sortBy?: SortOption;
};

export type AppSettings = {
  hasSeenOnboarding: boolean;
  lastOpenedAt?: string;
};
