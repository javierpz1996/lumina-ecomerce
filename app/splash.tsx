import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';

import { APP_CONFIG } from '@/constants';
import { useAuth, useCart, useFavorites, useSettings } from '@/store';

export default function SplashScreen() {
  const { isLoading: authLoading } = useAuth();
  const { isLoading: cartLoading } = useCart();
  const { isLoading: favoritesLoading } = useFavorites();
  const { isLoading: settingsLoading } = useSettings();
  const [minTimeDone, setMinTimeDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMinTimeDone(true), 700);
    return () => clearTimeout(timer);
  }, []);

  const storesReady = !authLoading && !cartLoading && !favoritesLoading && !settingsLoading;

  if (storesReady && minTimeDone) {
    return <Redirect href="/(shop)" />;
  }

  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#111111',
      }}
    >
      <Text
        style={{
          fontSize: 42,
          fontWeight: '900',
          letterSpacing: -1,
          color: '#FFFFFF',
          textTransform: 'uppercase',
          marginBottom: 10,
        }}
      >
        {APP_CONFIG.name}
      </Text>
      <Text
        style={{
          fontSize: 14,
          color: '#B2B2B2',
          marginBottom: 28,
          fontWeight: '500',
          letterSpacing: 1,
          textTransform: 'uppercase',
        }}
      >
        {APP_CONFIG.tagline}
      </Text>
      <ActivityIndicator color="#FFFFFF" />
    </View>
  );
}
