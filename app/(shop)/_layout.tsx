import { Stack } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { AppHeader, SideMenu } from '@/components/navigation';
import { useThemeColors } from '@/hooks';

export default function ShopLayout() {
  const colors = useThemeColors();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <AppHeader onOpenMenu={() => setMenuOpen(true)} />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'fade',
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="search" />
        <Stack.Screen name="favorites" />
        <Stack.Screen name="cart" />
        <Stack.Screen name="profile" />
      </Stack>
      <SideMenu visible={menuOpen} onClose={() => setMenuOpen(false)} />
    </View>
  );
}
