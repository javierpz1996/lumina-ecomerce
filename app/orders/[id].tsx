import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image, ScrollView, Text, View } from 'react-native';

import { Button, EmptyState, Loading } from '@/components/ui';
import { useThemeColors } from '@/hooks';
import { useOrders } from '@/store';
import type { Order } from '@/types';
import { formatCurrency } from '@/utils';

export default function OrderDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const orderId = Array.isArray(id) ? id[0] : id;
  const colors = useThemeColors();
  const router = useRouter();
  const { getById, orders } = useOrders();
  const [order, setOrder] = useState<Order | null>(
    () => orders.find((item) => item.id === orderId) ?? null,
  );
  const [loading, setLoading] = useState(!order);

  useEffect(() => {
    let active = true;

    (async () => {
      if (!orderId) {
        setLoading(false);
        return;
      }

      const cached = orders.find((item) => item.id === orderId);
      if (cached) {
        setOrder(cached);
        setLoading(false);
        return;
      }

      const next = await getById(orderId);
      if (active) {
        setOrder(next);
        setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [getById, orderId, orders]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Stack.Screen options={{ title: 'Detalle del pedido' }} />

      {loading ? (
        <Loading fullScreen />
      ) : !order ? (
        <EmptyState
          icon="receipt-outline"
          title="Pedido no encontrado"
          actionLabel="Volver"
          onAction={() => router.back()}
        />
      ) : (
        <ScrollView contentContainerStyle={{ padding: 20, gap: 16, paddingBottom: 40 }}>
          <View
            style={{
              backgroundColor: colors.surface,
              borderRadius: 20,
              padding: 16,
              gap: 8,
            }}
          >
            <Text style={{ color: colors.textMuted, fontSize: 12, fontWeight: '600' }}>
              {order.id}
            </Text>
            <Text style={{ color: colors.text, fontSize: 22, fontWeight: '700' }}>
              {formatCurrency(order.total)}
            </Text>
            <Text style={{ color: colors.success, fontWeight: '600', textTransform: 'capitalize' }}>
              {order.status}
            </Text>
            <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
              {new Date(order.createdAt).toLocaleString('es-AR')}
            </Text>
          </View>

          <Text style={{ color: colors.text, fontSize: 18, fontWeight: '700' }}>Artículos</Text>
          {order.items.map((item) => (
            <View
              key={`${item.productId}-${item.selectedSize ?? ''}-${item.selectedColor ?? ''}`}
              style={{
                flexDirection: 'row',
                gap: 12,
                backgroundColor: colors.surface,
                borderRadius: 16,
                padding: 12,
              }}
            >
              <Image
                source={{ uri: item.image }}
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 12,
                  backgroundColor: colors.surfaceSecondary,
                }}
              />
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={{ color: colors.text, fontWeight: '600' }}>{item.name}</Text>
                <Text style={{ color: colors.textMuted, fontSize: 12 }}>
                  {[item.selectedColor, item.selectedSize].filter(Boolean).join(' · ') || item.brand}
                </Text>
                <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
                  {item.quantity} × {formatCurrency(item.price)}
                </Text>
              </View>
            </View>
          ))}

          <View
            style={{
              backgroundColor: colors.surface,
              borderRadius: 20,
              padding: 16,
              gap: 8,
            }}
          >
            <Text style={{ color: colors.text, fontWeight: '700', marginBottom: 4 }}>Envío</Text>
            <Text style={{ color: colors.textSecondary, lineHeight: 20 }}>
              {order.shippingAddress.fullName}
              {'\n'}
              {order.shippingAddress.street}
              {'\n'}
              {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
              {order.shippingAddress.zipCode}
              {'\n'}
              {order.shippingAddress.phone}
            </Text>
          </View>

          <Button title="Volver a la tienda" onPress={() => router.replace('/(shop)')} />
        </ScrollView>
      )}
    </View>
  );
}
