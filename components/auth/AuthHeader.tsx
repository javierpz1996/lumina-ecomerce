import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useThemeColors } from '@/hooks';
import { APP_CONFIG } from '@/constants';

type AuthHeaderProps = {
  title: string;
  subtitle: string;
  showBack?: boolean;
};

export function AuthHeader({ title, subtitle, showBack = true }: AuthHeaderProps) {
  const colors = useThemeColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={{ paddingTop: insets.top + 8, marginBottom: 28 }}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 24,
        }}
      >
        {showBack ? (
          <Pressable
            hitSlop={10}
            onPress={() => {
              if (router.canGoBack()) {
                router.back();
              } else {
                router.replace('/profile');
              }
            }}
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: colors.surface,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="arrow-back" size={20} color={colors.text} />
          </Pressable>
        ) : (
          <View style={{ width: 40 }} />
        )}
        <Text
          style={{
            color: colors.textMuted,
            fontSize: 12,
            fontWeight: '700',
            letterSpacing: 1.4,
            textTransform: 'uppercase',
          }}
        >
          {APP_CONFIG.name}
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <Text
        style={{
          color: colors.text,
          fontSize: 32,
          fontWeight: '700',
          letterSpacing: -0.6,
        }}
      >
        {title}
      </Text>
      <Text
        style={{
          color: colors.textSecondary,
          fontSize: 15,
          lineHeight: 22,
          marginTop: 8,
        }}
      >
        {subtitle}
      </Text>
    </View>
  );
}
