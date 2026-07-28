import { products } from '@/data';
import type { CartState, Order, OrderItem, UserAddress } from '@/types';
import { calculateCartTotals } from '@/utils/cart';
import { generateId } from '@/utils/format';

export function buildOrderItems(cart: CartState): OrderItem[] {
  const items: OrderItem[] = [];

  for (const item of cart.items) {
    const product = products.find((p) => p.id === item.productId);
    if (!product) {
      continue;
    }

    items.push({
      productId: product.id,
      name: product.name,
      brand: product.brand,
      image: product.images[0],
      price: product.price,
      quantity: item.quantity,
      selectedColor: product.colors.find((c) => c.id === item.selectedColorId)?.name,
      selectedSize: item.selectedSize,
    });
  }

  return items;
}

export function createOrderFromCart(input: {
  cart: CartState;
  userId: string;
  shippingAddress: UserAddress;
  paymentMethod: string;
}): Order {
  const items = buildOrderItems(input.cart);
  const totals = calculateCartTotals(input.cart, products);
  const now = new Date().toISOString();

  return {
    id: generateId('order'),
    userId: input.userId,
    items,
    subtotal: totals.subtotal,
    shipping: totals.shipping,
    discount: totals.discount,
    total: totals.total,
    couponCode: input.cart.couponCode,
    status: 'confirmed',
    shippingAddress: input.shippingAddress,
    paymentMethod: input.paymentMethod,
    createdAt: now,
    updatedAt: now,
  };
}

export const PAYMENT_METHODS = [
  { id: 'card', label: 'Tarjeta', icon: 'card-outline' as const },
  { id: 'transfer', label: 'Transferencia', icon: 'swap-horizontal-outline' as const },
  { id: 'cash', label: 'Efectivo', icon: 'cash-outline' as const },
] as const;
