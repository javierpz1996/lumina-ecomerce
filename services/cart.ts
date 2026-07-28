import { STORAGE_KEYS } from '@/constants';
import { getItem, setItem } from '@/services/storage';
import type { CartItem, CartState } from '@/types';
import { generateId } from '@/utils';

const EMPTY_CART: CartState = {
  items: [],
  updatedAt: new Date().toISOString(),
};

export async function getCart(): Promise<CartState> {
  return (await getItem<CartState>(STORAGE_KEYS.CART)) ?? EMPTY_CART;
}

export async function saveCart(cart: CartState): Promise<CartState> {
  const next: CartState = {
    ...cart,
    updatedAt: new Date().toISOString(),
  };
  await setItem(STORAGE_KEYS.CART, next);
  return next;
}

export type AddToCartInput = {
  productId: string;
  quantity?: number;
  selectedColorId?: string;
  selectedSize?: string;
};

export async function addToCart(input: AddToCartInput): Promise<CartState> {
  const cart = await getCart();
  const quantity = input.quantity ?? 1;

  const existing = cart.items.find(
    (item) =>
      item.productId === input.productId &&
      item.selectedColorId === input.selectedColorId &&
      item.selectedSize === input.selectedSize,
  );

  let items: CartItem[];

  if (existing) {
    items = cart.items.map((item) =>
      item.id === existing.id
        ? { ...item, quantity: item.quantity + quantity }
        : item,
    );
  } else {
    items = [
      ...cart.items,
      {
        id: generateId('cart'),
        productId: input.productId,
        quantity,
        selectedColorId: input.selectedColorId,
        selectedSize: input.selectedSize,
        addedAt: new Date().toISOString(),
      },
    ];
  }

  return saveCart({ ...cart, items });
}

export async function updateCartItemQuantity(
  itemId: string,
  quantity: number,
): Promise<CartState> {
  const cart = await getCart();

  if (quantity <= 0) {
    return saveCart({
      ...cart,
      items: cart.items.filter((item) => item.id !== itemId),
    });
  }

  return saveCart({
    ...cart,
    items: cart.items.map((item) =>
      item.id === itemId ? { ...item, quantity } : item,
    ),
  });
}

export async function removeCartItem(itemId: string): Promise<CartState> {
  const cart = await getCart();
  return saveCart({
    ...cart,
    items: cart.items.filter((item) => item.id !== itemId),
  });
}

export async function clearCart(): Promise<CartState> {
  return saveCart({ items: [], couponCode: undefined, updatedAt: new Date().toISOString() });
}

export async function applyCoupon(code: string): Promise<CartState> {
  const cart = await getCart();
  return saveCart({
    ...cart,
    couponCode: code.trim().toUpperCase(),
  });
}

export async function removeCoupon(): Promise<CartState> {
  const cart = await getCart();
  return saveCart({
    ...cart,
    couponCode: undefined,
  });
}
