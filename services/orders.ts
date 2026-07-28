import { STORAGE_KEYS } from '@/constants';
import { getItem, setItem } from '@/services/storage';
import type { Order } from '@/types';

export async function getOrders(): Promise<Order[]> {
  return (await getItem<Order[]>(STORAGE_KEYS.ORDERS)) ?? [];
}

export async function getOrdersByUser(userId: string): Promise<Order[]> {
  const orders = await getOrders();
  return orders
    .filter((order) => order.userId === userId)
    .sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));
}

export async function getOrderById(orderId: string): Promise<Order | null> {
  const orders = await getOrders();
  return orders.find((order) => order.id === orderId) ?? null;
}

export async function saveOrder(order: Order): Promise<Order> {
  const orders = await getOrders();
  await setItem(STORAGE_KEYS.ORDERS, [order, ...orders]);
  return order;
}

export async function updateOrderStatus(
  orderId: string,
  status: Order['status'],
): Promise<Order> {
  const orders = await getOrders();
  const index = orders.findIndex((order) => order.id === orderId);

  if (index === -1) {
    throw new Error('Pedido no encontrado.');
  }

  const updated: Order = {
    ...orders[index],
    status,
    updatedAt: new Date().toISOString(),
  };

  orders[index] = updated;
  await setItem(STORAGE_KEYS.ORDERS, orders);
  return updated;
}
