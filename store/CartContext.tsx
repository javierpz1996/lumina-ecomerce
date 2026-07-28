import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import { products } from '@/data';
import {
  addToCart as addToCartService,
  applyCoupon as applyCouponService,
  clearCart as clearCartService,
  getCart,
  removeCartItem as removeCartItemService,
  removeCoupon as removeCouponService,
  updateCartItemQuantity as updateCartItemQuantityService,
  type AddToCartInput,
} from '@/services';
import type { CartState } from '@/types';
import { calculateCartTotals, getCartItemCount, type CartTotals } from '@/utils';

type CartContextValue = {
  cart: CartState;
  totals: CartTotals;
  itemCount: number;
  isLoading: boolean;
  addItem: (input: AddToCartInput) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  clear: () => Promise<void>;
  applyCoupon: (code: string) => Promise<void>;
  removeCoupon: () => Promise<void>;
  refresh: () => Promise<void>;
};

const CartContext = createContext<CartContextValue | null>(null);

const EMPTY_CART: CartState = {
  items: [],
  updatedAt: new Date().toISOString(),
};

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartState>(EMPTY_CART);
  const [isLoading, setIsLoading] = useState(true);

  const refresh = useCallback(async () => {
    const next = await getCart();
    setCart(next);
  }, []);

  useEffect(() => {
    let active = true;

    (async () => {
      try {
        await refresh();
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    })();

    return () => {
      active = false;
    };
  }, [refresh]);

  const addItem = useCallback(async (input: AddToCartInput) => {
    const next = await addToCartService(input);
    setCart(next);
  }, []);

  const updateQuantity = useCallback(async (itemId: string, quantity: number) => {
    const next = await updateCartItemQuantityService(itemId, quantity);
    setCart(next);
  }, []);

  const removeItem = useCallback(async (itemId: string) => {
    const next = await removeCartItemService(itemId);
    setCart(next);
  }, []);

  const clear = useCallback(async () => {
    const next = await clearCartService();
    setCart(next);
  }, []);

  const applyCoupon = useCallback(async (code: string) => {
    const next = await applyCouponService(code);
    setCart(next);
  }, []);

  const removeCoupon = useCallback(async () => {
    const next = await removeCouponService();
    setCart(next);
  }, []);

  const totals = useMemo(() => calculateCartTotals(cart, products), [cart]);
  const itemCount = useMemo(() => getCartItemCount(cart), [cart]);

  const value = useMemo<CartContextValue>(
    () => ({
      cart,
      totals,
      itemCount,
      isLoading,
      addItem,
      updateQuantity,
      removeItem,
      clear,
      applyCoupon,
      removeCoupon,
      refresh,
    }),
    [
      cart,
      totals,
      itemCount,
      isLoading,
      addItem,
      updateQuantity,
      removeItem,
      clear,
      applyCoupon,
      removeCoupon,
      refresh,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart debe usarse dentro de CartProvider');
  }
  return context;
}
