import { useRouter } from 'expo-router';
import { useMemo } from 'react';
import { Alert, Pressable, ScrollView, Text, View } from 'react-native';

import { CartItem } from '@/components/product';
import { Button, EmptyState, Loading } from '@/components/ui';
import { products } from '@/data';
import { useThemeColors } from '@/hooks';
import { useCart } from '@/store';
import { formatCurrency } from '@/utils';

export default function CartScreen() {
  const colors = useThemeColors();
  const router = useRouter();
  const {
    cart,
    totals,
    isLoading,
    updateQuantity,
    removeItem,
    clear,
    applyCoupon,
    removeCoupon,
  } = useCart();

  const lines = useMemo(
    () =>
      cart.items
        .map((item) => {
          const product = products.find((p) => p.id === item.productId);
          return product ? { item, product } : null;
        })
        .filter((line): line is NonNullable<typeof line> => line !== null),
    [cart.items],
  );

  const handleApplyDemoCoupon = async () => {
    await applyCoupon('WELCOME10');
  };

  if (isLoading) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <Loading fullScreen message="Cargando carrito..." />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View
        style={{
          paddingHorizontal: 20,
          paddingTop: 12,
          paddingBottom: 12,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Text
          style={{
            color: colors.text,
            fontSize: 28,
            fontWeight: '900',
            letterSpacing: -0.8,
            textTransform: 'uppercase',
          }}
        >
          Bolsa
        </Text>
        {lines.length > 0 ? (
          <Pressable
            onPress={() => {
              Alert.alert('Vaciar carrito', '¿Querés eliminar todos los productos?', [
                { text: 'Cancelar', style: 'cancel' },
                {
                  text: 'Vaciar',
                  style: 'destructive',
                  onPress: () => {
                    void clear();
                  },
                },
              ]);
            }}
          >
            <Text style={{ color: colors.danger, fontWeight: '600' }}>Vaciar</Text>
          </Pressable>
        ) : null}
      </View>

      {lines.length === 0 ? (
        <EmptyState
          icon="bag-outline"
          title="Tu carrito está vacío"
          description="Agregá productos desde Inicio o Favoritos."
          actionLabel="Seguir comprando"
          onAction={() => router.push('/(shop)')}
        />
      ) : (
        <>
          <ScrollView
            contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24, gap: 12 }}
            showsVerticalScrollIndicator={false}
          >
            {lines.map(({ item, product }) => (
              <CartItem
                key={item.id}
                item={item}
                product={product}
                onQuantityChange={(itemId, quantity) => {
                  void updateQuantity(itemId, quantity);
                }}
                onRemove={(itemId) => {
                  void removeItem(itemId);
                }}
              />
            ))}

            <View
              style={{
                marginTop: 8,
                backgroundColor: colors.surface,
                borderRadius: 20,
                padding: 16,
                gap: 10,
              }}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ color: colors.textSecondary }}>Subtotal</Text>
                <Text style={{ color: colors.text, fontWeight: '600' }}>
                  {formatCurrency(totals.subtotal)}
                </Text>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ color: colors.textSecondary }}>Envío</Text>
                <Text style={{ color: colors.text, fontWeight: '600' }}>
                  {totals.shipping === 0 ? 'Gratis' : formatCurrency(totals.shipping)}
                </Text>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ color: colors.textSecondary }}>Descuento</Text>
                <Text style={{ color: colors.success, fontWeight: '600' }}>
                  -{formatCurrency(totals.discount)}
                </Text>
              </View>
              {totals.couponMessage ? (
                <Text style={{ color: colors.textMuted, fontSize: 12 }}>{totals.couponMessage}</Text>
              ) : null}
              <View
                style={{
                  height: 1,
                  backgroundColor: colors.border,
                  marginVertical: 4,
                }}
              />
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={{ color: colors.text, fontSize: 18, fontWeight: '700' }}>Total</Text>
                <Text style={{ color: colors.text, fontSize: 18, fontWeight: '700' }}>
                  {formatCurrency(totals.total)}
                </Text>
              </View>

              {cart.couponCode ? (
                <Button title="Quitar cupón" variant="ghost" onPress={() => void removeCoupon()} />
              ) : (
                <Button
                  title="Aplicar WELCOME10"
                  variant="outline"
                  onPress={() => void handleApplyDemoCoupon()}
                />
              )}
            </View>
          </ScrollView>

          <View style={{ paddingHorizontal: 20, paddingBottom: 24, gap: 10 }}>
            <Button title="Pasar por caja" onPress={() => router.push('/checkout')} />
          </View>
        </>
      )}
    </View>
  );
}
