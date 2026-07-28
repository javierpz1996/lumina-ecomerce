import { useRouter } from 'expo-router';
import { FlatList, Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmptyState, Loading } from '@/components/ui';
import { useThemeColors } from '@/hooks';
import { useOrders } from '@/store';
import type { Order } from '@/types';
import { formatCurrency } from '@/utils';

export default function OrdersScreen() {
  const colors = useThemeColors();
  const router = useRouter();
  const { orders, isLoading } = useOrders();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }} edges={['top']}>
      <View style={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 12 }}>
        <Text style={{ color: colors.text, fontSize: 30, fontWeight: '700', letterSpacing: -0.5 }}>
          Mis pedidos
        </Text>
      </View>

      {isLoading ? (
        <Loading message="Cargando pedidos..." />
      ) : orders.length === 0 ? (
        <EmptyState
          icon="receipt-outline"
          title="Sin pedidos"
          description="Cuando confirmes una compra, va a aparecer acá."
          actionLabel="Ir a la tienda"
          onAction={() => router.push('/(shop)')}
        />
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 32, gap: 12 }}
          renderItem={({ item }) => <OrderCard order={item} />}
        />
      )}
    </SafeAreaView>
  );
}

function OrderCard({ order }: { order: Order }) {
  const colors = useThemeColors();
  const router = useRouter();

  return (
    <Pressable
      onPress={() => router.push(`/orders/${order.id}`)}
      style={{
        backgroundColor: colors.surface,
        borderRadius: 20,
        padding: 16,
        gap: 8,
      }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 12 }}>
        <Text style={{ color: colors.text, fontWeight: '700', flex: 1 }} numberOfLines={1}>
          {order.id}
        </Text>
        <Text style={{ color: colors.text, fontWeight: '700' }}>
          {formatCurrency(order.total)}
        </Text>
      </View>
      <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
        {new Date(order.createdAt).toLocaleString('es-AR')} · {order.items.length} artículo
        {order.items.length === 1 ? '' : 's'}
      </Text>
      <Text style={{ color: colors.success, fontWeight: '600', textTransform: 'capitalize' }}>
        {order.status}
      </Text>
    </Pressable>
  );
}
