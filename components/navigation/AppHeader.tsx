import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { APP_CONFIG } from '@/constants';
import { useThemeColors } from '@/hooks';
import { useCart } from '@/store';

type AppHeaderProps = {
  onOpenMenu: () => void;
};

export function AppHeader({ onOpenMenu }: AppHeaderProps) {
  const colors = useThemeColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { itemCount } = useCart();

  const goHome = () => {
    router.push('/(shop)');
  };

  return (
    <View
      style={{
        paddingTop: insets.top,
        backgroundColor: colors.background,
        borderBottomWidth: 1,
        borderBottomColor: colors.separator,
      }}
    >
      <View
        style={{
          height: 56,
          paddingHorizontal: 12,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Pressable onPress={goHome} hitSlop={8} style={{ paddingHorizontal: 4 }}>
          <Text
            style={{
              color: colors.text,
              fontSize: 20,
              fontWeight: '900',
              letterSpacing: -0.6,
              textTransform: 'uppercase',
            }}
          >
            {APP_CONFIG.name}
          </Text>
        </Pressable>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <HeaderIcon
            icon="search-outline"
            onPress={() => router.push('/search')}
            color={colors.text}
          />
          <HeaderIcon
            icon="bag-outline"
            onPress={() => router.push('/cart')}
            color={colors.text}
            badge={itemCount > 0 ? itemCount : undefined}
            badgeColor={colors.text}
            badgeTextColor={colors.onPrimary}
          />
          <HeaderIcon
            icon="person-outline"
            onPress={() => router.push('/profile')}
            color={colors.text}
          />
          <HeaderIcon icon="menu-outline" onPress={onOpenMenu} color={colors.text} />
        </View>
      </View>
    </View>
  );
}

type HeaderIconProps = {
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  color: string;
  badge?: number;
  badgeColor?: string;
  badgeTextColor?: string;
};

function HeaderIcon({
  icon,
  onPress,
  color,
  badge,
  badgeColor = '#111',
  badgeTextColor = '#fff',
}: HeaderIconProps) {
  return (
    <Pressable
      onPress={onPress}
      hitSlop={8}
      style={{
        width: 40,
        height: 40,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Ionicons name={icon} size={24} color={color} />
      {badge !== undefined ? (
        <View
          style={{
            position: 'absolute',
            top: 4,
            right: 2,
            minWidth: 16,
            height: 16,
            borderRadius: 8,
            backgroundColor: badgeColor,
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: 3,
          }}
        >
          <Text style={{ color: badgeTextColor, fontSize: 10, fontWeight: '700' }}>
            {badge > 99 ? '99+' : badge}
          </Text>
        </View>
      ) : null}
    </Pressable>
  );
}
