import { Ionicons } from '@expo/vector-icons';
import { Stack, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, EmptyState, Input } from '@/components/ui';
import { useThemeColors } from '@/hooks';
import { useAuth, useCart, useOrders } from '@/store';
import type { UserAddress } from '@/types';
import {
  createOrderFromCart,
  formatCurrency,
  generateId,
  hasErrors,
  PAYMENT_METHODS,
  validateAddress,
} from '@/utils';

export default function CheckoutScreen() {
  const colors = useThemeColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user, isAuthenticated } = useAuth();
  const { cart, totals, itemCount, clear, isLoading: cartLoading } = useCart();
  const { addOrder } = useOrders();

  const defaultAddress = user?.addresses.find((a) => a.isDefault) ?? user?.addresses[0];

  const [fullName, setFullName] = useState(defaultAddress?.fullName ?? user?.name ?? '');
  const [phone, setPhone] = useState(defaultAddress?.phone ?? user?.phone ?? '');
  const [street, setStreet] = useState(defaultAddress?.street ?? '');
  const [city, setCity] = useState(defaultAddress?.city ?? '');
  const [state, setState] = useState(defaultAddress?.state ?? '');
  const [zipCode, setZipCode] = useState(defaultAddress?.zipCode ?? '');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [submitting, setSubmitting] = useState(false);

  const articleCount = useMemo(
    () => cart.items.reduce((sum, item) => sum + item.quantity, 0),
    [cart.items],
  );

  if (!cartLoading && itemCount === 0) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <Stack.Screen options={{ title: 'Checkout' }} />
        <EmptyState
          icon="bag-outline"
          title="Carrito vacío"
          description="Agregá productos antes de continuar con la compra."
          actionLabel="Ir a la tienda"
          onAction={() => router.replace('/(shop)')}
        />
      </View>
    );
  }

  const onConfirm = async () => {
    const nextErrors = validateAddress({
      fullName,
      phone,
      street,
      city,
      state,
      zipCode,
    });
    setErrors(nextErrors);

    if (hasErrors(nextErrors)) {
      return;
    }

    const shippingAddress: UserAddress = {
      id: defaultAddress?.id ?? generateId('addr'),
      label: defaultAddress?.label ?? 'Entrega',
      fullName: fullName.trim(),
      phone: phone.trim(),
      street: street.trim(),
      city: city.trim(),
      state: state.trim(),
      zipCode: zipCode.trim(),
      country: defaultAddress?.country ?? 'Argentina',
      isDefault: true,
    };

    try {
      setSubmitting(true);
      const order = createOrderFromCart({
        cart,
        userId: user?.id ?? 'guest',
        shippingAddress,
        paymentMethod:
          PAYMENT_METHODS.find((method) => method.id === paymentMethod)?.label ?? paymentMethod,
      });

      if (order.items.length === 0) {
        Alert.alert('Error', 'No hay productos válidos en el carrito.');
        return;
      }

      await addOrder(order);
      await clear();
      router.replace({
        pathname: '/order-confirmation',
        params: { id: order.id },
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'No se pudo confirmar el pedido.';
      Alert.alert('Error', message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Stack.Screen options={{ title: 'Checkout', headerBackTitle: 'Atrás' }} />

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={{
            padding: 20,
            paddingBottom: 120 + insets.bottom,
            gap: 20,
          }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {!isAuthenticated ? (
            <Pressable
              onPress={() => router.push('/(auth)/login')}
              style={{
                backgroundColor: colors.accentSoft,
                borderRadius: 16,
                padding: 14,
              }}
            >
              <Text style={{ color: colors.accent, fontWeight: '600' }}>
                ¿Querés guardar el pedido en tu cuenta? Iniciá sesión
              </Text>
            </Pressable>
          ) : null}

          <Section title="Envío">
            <View style={{ gap: 12 }}>
              <Input
                label="Nombre completo"
                value={fullName}
                onChangeText={setFullName}
                error={errors.fullName}
                leftIcon="person-outline"
              />
              <Input
                label="Teléfono"
                value={phone}
                onChangeText={setPhone}
                error={errors.phone}
                keyboardType="phone-pad"
                leftIcon="call-outline"
              />
              <Input
                label="Calle y número"
                value={street}
                onChangeText={setStreet}
                error={errors.street}
                leftIcon="home-outline"
              />
              <Input label="Ciudad" value={city} onChangeText={setCity} error={errors.city} />
              <View style={{ flexDirection: 'row', gap: 12 }}>
                <View style={{ flex: 1 }}>
                  <Input
                    label="Provincia"
                    value={state}
                    onChangeText={setState}
                    error={errors.state}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Input
                    label="CP"
                    value={zipCode}
                    onChangeText={setZipCode}
                    error={errors.zipCode}
                  />
                </View>
              </View>
            </View>
          </Section>

          <Section title="Pago">
            <View style={{ gap: 10 }}>
              {PAYMENT_METHODS.map((method) => {
                const selected = paymentMethod === method.id;
                return (
                  <Pressable
                    key={method.id}
                    onPress={() => setPaymentMethod(method.id)}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 12,
                      padding: 14,
                      borderRadius: 16,
                      borderWidth: 1.5,
                      borderColor: selected ? colors.primary : colors.border,
                      backgroundColor: colors.surface,
                    }}
                  >
                    <Ionicons
                      name={method.icon}
                      size={20}
                      color={selected ? colors.primary : colors.textSecondary}
                    />
                    <Text
                      style={{
                        color: colors.text,
                        fontWeight: selected ? '700' : '500',
                        flex: 1,
                      }}
                    >
                      {method.label}
                    </Text>
                    <Ionicons
                      name={selected ? 'radio-button-on' : 'radio-button-off'}
                      size={20}
                      color={selected ? colors.accent : colors.textMuted}
                    />
                  </Pressable>
                );
              })}
              <Text style={{ color: colors.textMuted, fontSize: 12 }}>
                Pago simulado · no se procesa ninguna transacción real
              </Text>
            </View>
          </Section>

          <Section title={`Resumen (${articleCount} ítems)`}>
            <View style={{ gap: 10 }}>
              <SummaryRow label="Subtotal" value={formatCurrency(totals.subtotal)} />
              <SummaryRow
                label="Envío"
                value={totals.shipping === 0 ? 'Gratis' : formatCurrency(totals.shipping)}
              />
              <SummaryRow
                label="Descuento"
                value={`-${formatCurrency(totals.discount)}`}
                valueColor={colors.success}
              />
              {cart.couponCode ? (
                <Text style={{ color: colors.textMuted, fontSize: 12 }}>
                  Cupón: {cart.couponCode}
                </Text>
              ) : null}
              <View style={{ height: 1, backgroundColor: colors.border, marginVertical: 4 }} />
              <SummaryRow label="Total" value={formatCurrency(totals.total)} bold />
            </View>
          </Section>
        </ScrollView>

        <View
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            paddingHorizontal: 20,
            paddingTop: 12,
            paddingBottom: Math.max(insets.bottom, 12),
            backgroundColor: colors.surface,
            borderTopWidth: 1,
            borderTopColor: colors.border,
          }}
        >
          <Button
            title={`Confirmar · ${formatCurrency(totals.total)}`}
            loading={submitting}
            onPress={() => void onConfirm()}
          />
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  const colors = useThemeColors();
  return (
    <View style={{ gap: 12 }}>
      <Text style={{ color: colors.text, fontSize: 18, fontWeight: '700' }}>{title}</Text>
      <View style={{ backgroundColor: colors.surface, borderRadius: 20, padding: 16 }}>
        {children}
      </View>
    </View>
  );
}

function SummaryRow({
  label,
  value,
  bold,
  valueColor,
}: {
  label: string;
  value: string;
  bold?: boolean;
  valueColor?: string;
}) {
  const colors = useThemeColors();
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      <Text
        style={{
          color: bold ? colors.text : colors.textSecondary,
          fontSize: bold ? 17 : 14,
          fontWeight: bold ? '700' : '400',
        }}
      >
        {label}
      </Text>
      <Text
        style={{
          color: valueColor ?? colors.text,
          fontSize: bold ? 17 : 14,
          fontWeight: bold ? '700' : '600',
        }}
      >
        {value}
      </Text>
    </View>
  );
}
