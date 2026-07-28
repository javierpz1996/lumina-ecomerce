import { useRouter } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';

import { Button } from '@/components/ui';
import { useThemeColors } from '@/hooks';
import { useAuth } from '@/store';

export default function ProfileScreen() {
  const colors = useThemeColors();
  const router = useRouter();
  const { user, isAuthenticated, logout, isLoading } = useAuth();

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 12,
          paddingBottom: 40,
          gap: 16,
        }}
        showsVerticalScrollIndicator={false}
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
          Cuenta
        </Text>

        {isLoading ? (
          <Text style={{ color: colors.textSecondary }}>Cargando sesión...</Text>
        ) : isAuthenticated && user ? (
          <View
            style={{
              backgroundColor: colors.surface,
              borderRadius: 20,
              padding: 20,
              gap: 8,
            }}
          >
            <View
              style={{
                width: 64,
                height: 64,
                borderRadius: 32,
                backgroundColor: user.avatar || colors.surfaceSecondary,
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 4,
              }}
            >
              <Text style={{ color: '#FFFFFF', fontSize: 24, fontWeight: '700' }}>
                {user.name.trim().charAt(0).toUpperCase()}
              </Text>
            </View>
            <Text style={{ color: colors.text, fontSize: 20, fontWeight: '700' }}>{user.name}</Text>
            <Text style={{ color: colors.textSecondary }}>{user.email}</Text>
            {user.phone ? (
              <Text style={{ color: colors.textSecondary }}>{user.phone}</Text>
            ) : null}
            <Text style={{ color: colors.textMuted, fontSize: 12, marginTop: 4 }}>
              {user.addresses.length} dirección{user.addresses.length === 1 ? '' : 'es'} · tema{' '}
              {user.preferences.darkMode}
            </Text>
            <View style={{ marginTop: 12, gap: 10 }}>
              <Button
                title="Editar perfil"
                variant="outline"
                onPress={() => router.push('/edit-profile')}
              />
              <Button
                title="Mis pedidos"
                variant="outline"
                onPress={() => router.push('/orders')}
              />
              <Button
                title="Configuración"
                variant="outline"
                onPress={() => router.push('/settings')}
              />
              <Button title="Cerrar sesión" variant="danger" onPress={() => void logout()} />
            </View>
          </View>
        ) : (
          <View
            style={{
              backgroundColor: colors.surface,
              borderRadius: 20,
              padding: 20,
              gap: 12,
            }}
          >
            <Text style={{ color: colors.text, fontSize: 18, fontWeight: '600' }}>
              Iniciá sesión
            </Text>
            <Text style={{ color: colors.textSecondary, lineHeight: 22 }}>
              Creá una cuenta local para guardar pedidos, direcciones y preferencias. Carrito y
              favoritos ya persisten aunque no estés logueado.
            </Text>
            <Button title="Iniciar sesión" onPress={() => router.push('/(auth)/login')} />
            <Button
              title="Crear cuenta"
              variant="outline"
              onPress={() => router.push('/(auth)/register')}
            />
            <Button
              title="Configuración"
              variant="ghost"
              onPress={() => router.push('/settings')}
            />
          </View>
        )}
      </ScrollView>
    </View>
  );
}
