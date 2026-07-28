import { Redirect, Stack, useRouter } from 'expo-router';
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

import { Button, EmptyState, Input } from '@/components/ui';
import { useThemeColors } from '@/hooks';
import { useAuth } from '@/store';
import type { UserAddress } from '@/types';
import { generateId, hasErrors, validateAddress } from '@/utils';

const AVATAR_COLORS = ['#1D1D1F', '#0071E3', '#34C759', '#FF9500', '#AF52DE', '#FF3B30'];

export default function EditProfileScreen() {
  const colors = useThemeColors();
  const router = useRouter();
  const { user, isAuthenticated, isLoading, updateProfile } = useAuth();

  const [name, setName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [avatar, setAvatar] = useState(user?.avatar ?? AVATAR_COLORS[0]);
  const [addresses, setAddresses] = useState<UserAddress[]>(user?.addresses ?? []);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});

  const [addressFormOpen, setAddressFormOpen] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState<string | null>(null);
  const [label, setLabel] = useState('Casa');
  const [fullName, setFullName] = useState('');
  const [addrPhone, setAddrPhone] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [addressErrors, setAddressErrors] = useState<Record<string, string | undefined>>({});

  const initial = useMemo(() => user?.name?.charAt(0).toUpperCase() ?? 'U', [user?.name]);

  if (!isLoading && !isAuthenticated) {
    return <Redirect href="/(auth)/login" />;
  }

  if (!user) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <Stack.Screen options={{ title: 'Editar perfil' }} />
        <EmptyState title="Cargando perfil..." />
      </View>
    );
  }

  const openNewAddress = () => {
    setEditingAddressId(null);
    setLabel('Casa');
    setFullName(name || user.name);
    setAddrPhone(phone || user.phone || '');
    setStreet('');
    setCity('');
    setState('');
    setZipCode('');
    setAddressErrors({});
    setAddressFormOpen(true);
  };

  const openEditAddress = (address: UserAddress) => {
    setEditingAddressId(address.id);
    setLabel(address.label);
    setFullName(address.fullName);
    setAddrPhone(address.phone);
    setStreet(address.street);
    setCity(address.city);
    setState(address.state);
    setZipCode(address.zipCode);
    setAddressErrors({});
    setAddressFormOpen(true);
  };

  const saveAddress = () => {
    const nextErrors = validateAddress({
      fullName,
      phone: addrPhone,
      street,
      city,
      state,
      zipCode,
    });
    setAddressErrors(nextErrors);
    if (hasErrors(nextErrors)) {
      return;
    }

    const payload: UserAddress = {
      id: editingAddressId ?? generateId('addr'),
      label: label.trim() || 'Dirección',
      fullName: fullName.trim(),
      phone: addrPhone.trim(),
      street: street.trim(),
      city: city.trim(),
      state: state.trim(),
      zipCode: zipCode.trim(),
      country: 'Argentina',
      isDefault: addresses.length === 0 || addresses.some((a) => a.id === editingAddressId && a.isDefault),
    };

    setAddresses((prev) => {
      if (editingAddressId) {
        return prev.map((item) => (item.id === editingAddressId ? payload : item));
      }
      return [...prev, payload];
    });
    setAddressFormOpen(false);
  };

  const removeAddress = (addressId: string) => {
    Alert.alert('Eliminar dirección', '¿Querés borrar esta dirección?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar',
        style: 'destructive',
        onPress: () => {
          setAddresses((prev) => {
            const next = prev.filter((item) => item.id !== addressId);
            if (next.length && !next.some((item) => item.isDefault)) {
              next[0] = { ...next[0], isDefault: true };
            }
            return next;
          });
        },
      },
    ]);
  };

  const setDefaultAddress = (addressId: string) => {
    setAddresses((prev) =>
      prev.map((item) => ({
        ...item,
        isDefault: item.id === addressId,
      })),
    );
  };

  const onSave = async () => {
    const nextErrors: Record<string, string | undefined> = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Ingresá un nombre válido';
    }
    if (phone.trim() && phone.trim().length < 8) {
      nextErrors.phone = 'Teléfono inválido';
    }
    setErrors(nextErrors);
    if (hasErrors(nextErrors)) {
      return;
    }

    try {
      setSaving(true);
      await updateProfile({
        name: name.trim(),
        phone: phone.trim() || undefined,
        avatar,
        addresses,
      });
      Alert.alert('Guardado', 'Tu perfil se actualizó correctamente.', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'No se pudo guardar.';
      Alert.alert('Error', message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Stack.Screen options={{ title: 'Editar perfil' }} />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={{ padding: 20, gap: 20, paddingBottom: 40 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={{ alignItems: 'center', gap: 12 }}>
            <View
              style={{
                width: 84,
                height: 84,
                borderRadius: 42,
                backgroundColor: avatar,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ color: '#FFFFFF', fontSize: 32, fontWeight: '700' }}>{initial}</Text>
            </View>
            <Text style={{ color: colors.textSecondary, fontSize: 13 }}>Color de avatar</Text>
            <View style={{ flexDirection: 'row', gap: 10 }}>
              {AVATAR_COLORS.map((color) => (
                <Pressable
                  key={color}
                  onPress={() => setAvatar(color)}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 14,
                    backgroundColor: color,
                    borderWidth: avatar === color ? 2 : 0,
                    borderColor: colors.accent,
                  }}
                />
              ))}
            </View>
          </View>

          <View
            style={{
              backgroundColor: colors.surface,
              borderRadius: 20,
              padding: 16,
              gap: 12,
            }}
          >
            <Input
              label="Nombre"
              value={name}
              onChangeText={setName}
              error={errors.name}
              leftIcon="person-outline"
            />
            <Input
              label="Email"
              value={user.email}
              editable={false}
              leftIcon="mail-outline"
            />
            <Text style={{ color: colors.textMuted, fontSize: 12, marginTop: -4 }}>
              El email no se puede cambiar
            </Text>
            <Input
              label="Teléfono"
              value={phone}
              onChangeText={setPhone}
              error={errors.phone}
              keyboardType="phone-pad"
              leftIcon="call-outline"
            />
          </View>

          <View style={{ gap: 12 }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <Text style={{ color: colors.text, fontSize: 18, fontWeight: '700' }}>
                Direcciones
              </Text>
              <Pressable onPress={openNewAddress}>
                <Text style={{ color: colors.accent, fontWeight: '700' }}>Agregar</Text>
              </Pressable>
            </View>

            {addresses.length === 0 ? (
              <View
                style={{
                  backgroundColor: colors.surface,
                  borderRadius: 16,
                  padding: 16,
                }}
              >
                <Text style={{ color: colors.textSecondary }}>
                  Todavía no tenés direcciones guardadas.
                </Text>
              </View>
            ) : (
              addresses.map((address) => (
                <View
                  key={address.id}
                  style={{
                    backgroundColor: colors.surface,
                    borderRadius: 16,
                    padding: 16,
                    gap: 8,
                  }}
                >
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Text style={{ color: colors.text, fontWeight: '700' }}>
                      {address.label}
                      {address.isDefault ? ' · Principal' : ''}
                    </Text>
                    <Pressable onPress={() => openEditAddress(address)}>
                      <Text style={{ color: colors.accent, fontWeight: '600' }}>Editar</Text>
                    </Pressable>
                  </View>
                  <Text style={{ color: colors.textSecondary, lineHeight: 20 }}>
                    {address.fullName}
                    {'\n'}
                    {address.street}
                    {'\n'}
                    {address.city}, {address.state} {address.zipCode}
                  </Text>
                  <View style={{ flexDirection: 'row', gap: 16, marginTop: 4 }}>
                    {!address.isDefault ? (
                      <Pressable onPress={() => setDefaultAddress(address.id)}>
                        <Text style={{ color: colors.text, fontWeight: '600' }}>
                          Hacer principal
                        </Text>
                      </Pressable>
                    ) : null}
                    <Pressable onPress={() => removeAddress(address.id)}>
                      <Text style={{ color: colors.danger, fontWeight: '600' }}>Eliminar</Text>
                    </Pressable>
                  </View>
                </View>
              ))
            )}
          </View>

          {addressFormOpen ? (
            <View
              style={{
                backgroundColor: colors.surface,
                borderRadius: 20,
                padding: 16,
                gap: 12,
              }}
            >
              <Text style={{ color: colors.text, fontSize: 16, fontWeight: '700' }}>
                {editingAddressId ? 'Editar dirección' : 'Nueva dirección'}
              </Text>
              <Input label="Etiqueta" value={label} onChangeText={setLabel} placeholder="Casa" />
              <Input
                label="Nombre"
                value={fullName}
                onChangeText={setFullName}
                error={addressErrors.fullName}
              />
              <Input
                label="Teléfono"
                value={addrPhone}
                onChangeText={setAddrPhone}
                error={addressErrors.phone}
                keyboardType="phone-pad"
              />
              <Input
                label="Calle"
                value={street}
                onChangeText={setStreet}
                error={addressErrors.street}
              />
              <Input label="Ciudad" value={city} onChangeText={setCity} error={addressErrors.city} />
              <View style={{ flexDirection: 'row', gap: 12 }}>
                <View style={{ flex: 1 }}>
                  <Input
                    label="Provincia"
                    value={state}
                    onChangeText={setState}
                    error={addressErrors.state}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Input
                    label="CP"
                    value={zipCode}
                    onChangeText={setZipCode}
                    error={addressErrors.zipCode}
                  />
                </View>
              </View>
              <View style={{ flexDirection: 'row', gap: 10 }}>
                <View style={{ flex: 1 }}>
                  <Button
                    title="Cancelar"
                    variant="outline"
                    onPress={() => setAddressFormOpen(false)}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <Button title="Guardar dirección" onPress={saveAddress} />
                </View>
              </View>
            </View>
          ) : null}

          <Button title="Guardar cambios" loading={saving} onPress={() => void onSave()} />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
