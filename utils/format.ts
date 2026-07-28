import { APP_CONFIG } from '@/constants';

export function formatCurrency(amount: number, symbol = APP_CONFIG.currencySymbol): string {
  const formatted = amount.toLocaleString('es-AR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `${symbol} ${formatted}`;
}

/** Formato argentino: `$ 115.701,65` */
export function formatCurrencyAR(amount: number): string {
  const formatted = amount.toLocaleString('es-AR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return `$ ${formatted}`;
}

export function priceWithoutNationalTax(price: number, taxRate = 0.21): number {
  return price / (1 + taxRate);
}

export function calculateDiscount(price: number, originalPrice?: number): number | undefined {
  if (!originalPrice || originalPrice <= price) {
    return undefined;
  }

  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export function generateId(prefix: string): string {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
