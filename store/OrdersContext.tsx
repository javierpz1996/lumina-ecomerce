import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import {
  getOrderById,
  getOrdersByUser,
  saveOrder as saveOrderService,
  updateOrderStatus as updateOrderStatusService,
} from '@/services';
import type { Order } from '@/types';

import { useAuth } from './AuthContext';

type OrdersContextValue = {
  orders: Order[];
  isLoading: boolean;
  getById: (orderId: string) => Promise<Order | null>;
  addOrder: (order: Order) => Promise<Order>;
  updateStatus: (orderId: string, status: Order['status']) => Promise<void>;
  refresh: () => Promise<void>;
};

const OrdersContext = createContext<OrdersContextValue | null>(null);

export function OrdersProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const refresh = useCallback(async () => {
    const userId = user?.id ?? 'guest';
    const next = await getOrdersByUser(userId);
    setOrders(next);
  }, [user]);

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

  const getById = useCallback(async (orderId: string) => getOrderById(orderId), []);

  const addOrder = useCallback(async (order: Order) => {
    const saved = await saveOrderService(order);
    setOrders((prev) => [saved, ...prev]);
    return saved;
  }, []);

  const updateStatus = useCallback(async (orderId: string, status: Order['status']) => {
    const updated = await updateOrderStatusService(orderId, status);
    setOrders((prev) => prev.map((order) => (order.id === orderId ? updated : order)));
  }, []);

  const value = useMemo<OrdersContextValue>(
    () => ({
      orders,
      isLoading,
      getById,
      addOrder,
      updateStatus,
      refresh,
    }),
    [orders, isLoading, getById, addOrder, updateStatus, refresh],
  );

  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>;
}

export function useOrders(): OrdersContextValue {
  const context = useContext(OrdersContext);
  if (!context) {
    throw new Error('useOrders debe usarse dentro de OrdersProvider');
  }
  return context;
}
