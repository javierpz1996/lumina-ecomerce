import { Ionicons } from '@expo/vector-icons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, EmptyState, Loading } from '@/components/ui';
import { useThemeColors } from '@/hooks';
import { useOrders } from '@/store';
import type { Order } from '@/types';
import { formatCurrency } from '@/utils';

export default function OrderConfirmationScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const orderId = Array.isArray(id) ? id[0] : id;
  const colors = useThemeColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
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
      <Stack.Screen options={{ headerShown: false }} />

      {loading ? (
        <Loading fullScreen message="Confirmando pedido..." />
      ) : !order ? (
        <EmptyState
          icon="alert-circle-outline"
          title="Pedido no encontrado"
          description="No pudimos recuperar el detalle de esta compra."
          actionLabel="Ir al inicio"
          onAction={() => router.replace('/(shop)')}
        />
      ) : (
        <ScrollView
          contentContainerStyle={{
            paddingHorizontal: 20,
            paddingTop: insets.top + 40,
            paddingBottom: insets.bottom + 40,
            alignItems: 'center',
          }}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View entering={ZoomIn.springify()} style={{ marginBottom: 20 }}>
            <View
              style={{
                width: 88,
                height: 88,
                borderRadius: 44,
                backgroundColor: colors.success,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Ionicons name="checkmark" size={44} color="#FFFFFF" />
            </View>
          </Animated.View>

          <Animated.View
            entering={FadeInDown.delay(120).springify()}
            style={{ alignItems: 'center', gap: 8, marginBottom: 28 }}
          >
            <Text
              style={{
                color: colors.text,
                fontSize: 30,
                fontWeight: '700',
                letterSpacing: -0.5,
                textAlign: 'center',
              }}
            >
              ¡Pedido confirmado!
            </Text>
            <Text
              style={{
                color: colors.textSecondary,
                fontSize: 15,
                textAlign: 'center',
                lineHeight: 22,
              }}
            >
              Tu compra se guardó en este dispositivo. Vas a poder verla en Mis pedidos.
            </Text>
          </Animated.View>

          <Animated.View
            entering={FadeInDown.delay(200).springify()}
            style={{
              alignSelf: 'stretch',
              backgroundColor: colors.surface,
              borderRadius: 24,
              padding: 20,
              gap: 12,
              marginBottom: 24,
            }}
          >
            <InfoRow label="Número" value={order.id} />
            <InfoRow label="Estado" value="Confirmado" />
            <InfoRow label="Pago" value={order.paymentMethod} />
            <InfoRow label="Artículos" value={String(order.items.length)} />
            <InfoRow label="Total" value={formatCurrency(order.total)} bold />
            <View style={{ height: 1, backgroundColor: colors.border, marginVertical: 4 }} />
            <Text style={{ color: colors.textSecondary, fontSize: 13, lineHeight: 20 }}>
              {order.shippingAddress.fullName}
              {'\n'}
              {order.shippingAddress.street}
              {'\n'}
              {order.shippingAddress.city}, {order.shippingAddress.state}{' '}
              {order.shippingAddress.zipCode}
            </Text>
          </Animated.View>

          <View style={{ alignSelf: 'stretch', gap: 10 }}>
            <Button
              title="Ver pedido"
              onPress={() =>
                router.replace({
                  pathname: '/orders/[id]',
                  params: { id: order.id },
                })
              }
            />
            <Button
              title="Seguir comprando"
              variant="outline"
              onPress={() => router.replace('/(shop)')}
            />
          </View>
        </ScrollView>
      )}
    </View>
  );
}

function InfoRow({
  label,
  value,
  bold,
}: {
  label: string;
  value: string;
  bold?: boolean;
}) {
  const colors = useThemeColors();
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 12 }}>
      <Text style={{ color: colors.textSecondary, fontSize: 14 }}>{label}</Text>
      <Text
        style={{
          color: colors.text,
          fontSize: 14,
          fontWeight: bold ? '700' : '600',
          flexShrink: 1,
          textAlign: 'right',
        }}
      >
        {value}
      </Text>
    </View>
  );
}
