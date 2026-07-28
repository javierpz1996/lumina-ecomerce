import { APP_CONFIG, COUPONS } from '@/constants';
import type { CartState, Product } from '@/types';

export type CartTotals = {
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
  itemCount: number;
  couponValid: boolean;
  couponMessage?: string;
};

export function getCartItemCount(cart: CartState): number {
  return cart.items.reduce((sum, item) => sum + item.quantity, 0);
}

export function calculateCartTotals(
  cart: CartState,
  products: Product[],
): CartTotals {
  const productMap = new Map(products.map((product) => [product.id, product]));

  const subtotal = cart.items.reduce((sum, item) => {
    const product = productMap.get(item.productId);
    if (!product) {
      return sum;
    }
    return sum + product.price * item.quantity;
  }, 0);

  const itemCount = getCartItemCount(cart);
  let discount = 0;
  let couponValid = false;
  let couponMessage: string | undefined;

  if (cart.couponCode) {
    const coupon = Object.values(COUPONS).find((item) => item.code === cart.couponCode);

    if (!coupon) {
      couponMessage = 'Cupón inválido';
    } else if (subtotal < coupon.minOrder) {
      couponMessage = `Mínimo ${APP_CONFIG.currencySymbol}${coupon.minOrder} para este cupón`;
    } else {
      couponValid = true;
      discount =
        coupon.type === 'percent'
          ? (subtotal * coupon.value) / 100
          : coupon.value;
      couponMessage = `Cupón ${coupon.code} aplicado`;
    }
  }

  const shipping =
    itemCount === 0 || subtotal - discount >= APP_CONFIG.freeShippingThreshold
      ? 0
      : APP_CONFIG.shippingCost;

  const total = Math.max(subtotal - discount + shipping, 0);

  return {
    subtotal,
    shipping,
    discount,
    total,
    itemCount,
    couponValid,
    couponMessage,
  };
}
