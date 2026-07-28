import type { Product, ProductFilters } from '@/types';

export function filterProducts(products: Product[], filters: ProductFilters): Product[] {
  let result = [...products];

  if (filters.query?.trim()) {
    const q = filters.query.trim().toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.tags.some((tag) => tag.toLowerCase().includes(q)),
    );
  }

  if (filters.categoryId) {
    result = result.filter((p) => p.categoryId === filters.categoryId);
  }

  if (filters.brands?.length) {
    result = result.filter((p) => filters.brands?.includes(p.brand));
  }

  if (filters.minPrice !== undefined) {
    result = result.filter((p) => p.price >= (filters.minPrice ?? 0));
  }

  if (filters.maxPrice !== undefined) {
    result = result.filter((p) => p.price <= (filters.maxPrice ?? Number.MAX_SAFE_INTEGER));
  }

  if (filters.minRating !== undefined) {
    result = result.filter((p) => p.rating >= (filters.minRating ?? 0));
  }

  if (filters.colors?.length) {
    result = result.filter((p) => p.colors.some((c) => filters.colors?.includes(c.id)));
  }

  if (filters.sizes?.length) {
    result = result.filter((p) => p.sizes?.some((s) => filters.sizes?.includes(s)));
  }

  switch (filters.sortBy) {
    case 'price_asc':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price_desc':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'best_sellers':
      result.sort((a, b) => b.soldCount - a.soldCount);
      break;
    case 'newest':
      result.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
      break;
    case 'popularity':
    default:
      result.sort((a, b) => b.rating * b.reviewCount - a.rating * a.reviewCount);
      break;
  }

  return result;
}

export function getRelatedProducts(products: Product[], product: Product, limit = 6): Product[] {
  return products
    .filter((p) => p.id !== product.id && p.categoryId === product.categoryId)
    .slice(0, limit);
}
