import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { categories } from '@/data';
import { useThemeColors } from '@/hooks';
import { useAuth } from '@/store';

type SideMenuProps = {
  visible: boolean;
  onClose: () => void;
};

type MenuItem = {
  label: string;
  href: string;
  icon: keyof typeof Ionicons.glyphMap;
};

const MAIN_LINKS: MenuItem[] = [
  { label: 'Inicio', href: '/(shop)', icon: 'home-outline' },
  { label: 'Buscar', href: '/search', icon: 'search-outline' },
  { label: 'Favoritos', href: '/favorites', icon: 'heart-outline' },
  { label: 'Bolsa', href: '/cart', icon: 'bag-outline' },
  { label: 'Cuenta', href: '/profile', icon: 'person-outline' },
  { label: 'Mis pedidos', href: '/orders', icon: 'receipt-outline' },
  { label: 'Configuración', href: '/settings', icon: 'settings-outline' },
];

export function SideMenu({ visible, onClose }: SideMenuProps) {
  const colors = useThemeColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { isAuthenticated, user, logout } = useAuth();

  const navigate = (href: string) => {
    onClose();
    router.push(href as never);
  };

  return (
    <Modal visible={visible} animationType="fade" transparent onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <View
          style={{
            paddingTop: insets.top + 8,
            paddingHorizontal: 16,
            paddingBottom: 12,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottomWidth: 1,
            borderBottomColor: colors.separator,
          }}
        >
          <Text
            style={{
              color: colors.text,
              fontSize: 22,
              fontWeight: '900',
              textTransform: 'uppercase',
              letterSpacing: -0.6,
            }}
          >
            Menú
          </Text>
          <Pressable
            onPress={onClose}
            hitSlop={10}
            style={{
              width: 40,
              height: 40,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="close" size={28} color={colors.text} />
          </Pressable>
        </View>

        <ScrollView
          contentContainerStyle={{ paddingBottom: insets.bottom + 40 }}
          showsVerticalScrollIndicator={false}
        >
          <View style={{ paddingHorizontal: 8, paddingTop: 12 }}>
            {MAIN_LINKS.map((item) => (
              <Pressable
                key={item.href}
                onPress={() => navigate(item.href)}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 14,
                  paddingVertical: 16,
                  paddingHorizontal: 12,
                  borderBottomWidth: 1,
                  borderBottomColor: colors.separator,
                }}
              >
                <Ionicons name={item.icon} size={22} color={colors.text} />
                <Text
                  style={{
                    color: colors.text,
                    fontSize: 18,
                    fontWeight: '700',
                    textTransform: 'uppercase',
                    letterSpacing: -0.3,
                  }}
                >
                  {item.label}
                </Text>
              </Pressable>
            ))}
          </View>

          <View style={{ paddingHorizontal: 20, paddingTop: 28, gap: 8 }}>
            <Text
              style={{
                color: colors.textSecondary,
                fontSize: 12,
                fontWeight: '700',
                letterSpacing: 1,
                textTransform: 'uppercase',
                marginBottom: 4,
              }}
            >
              Categorías
            </Text>
            {categories.map((category) => (
              <Pressable
                key={category.id}
                onPress={() => navigate(`/category/${category.id}`)}
                style={{ paddingVertical: 12 }}
              >
                <Text
                  style={{
                    color: colors.text,
                    fontSize: 16,
                    fontWeight: '600',
                    textTransform: 'uppercase',
                  }}
                >
                  {category.name}
                </Text>
              </Pressable>
            ))}
          </View>

          <View style={{ paddingHorizontal: 20, paddingTop: 32, gap: 12 }}>
            {isAuthenticated && user ? (
              <>
                <Text style={{ color: colors.textSecondary, fontSize: 14 }}>
                  Hola, {user.name}
                </Text>
                <Pressable
                  onPress={() => {
                    onClose();
                    void logout();
                  }}
                >
                  <Text
                    style={{
                      color: colors.text,
                      fontSize: 16,
                      fontWeight: '700',
                      textDecorationLine: 'underline',
                    }}
                  >
                    Cerrar sesión
                  </Text>
                </Pressable>
              </>
            ) : (
              <Pressable onPress={() => navigate('/(auth)/login')}>
                <Text
                  style={{
                    color: colors.text,
                    fontSize: 16,
                    fontWeight: '700',
                    textDecorationLine: 'underline',
                  }}
                >
                  Iniciar sesión
                </Text>
              </Pressable>
            )}
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}
