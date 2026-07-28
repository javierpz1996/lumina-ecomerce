import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { useColorScheme } from 'react-native';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AppProviders } from '@/store';
import { paperDarkTheme, paperLightTheme } from '@/theme';

import '../global.css';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 1000 * 60 * 5,
            retry: 1,
          },
        },
      }),
  );

  const isDark = colorScheme === 'dark';

  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <PaperProvider theme={isDark ? paperDarkTheme : paperLightTheme}>
          <AppProviders>
            <StatusBar style={isDark ? 'light' : 'dark'} />
            <Stack screenOptions={{ headerShown: false, animation: 'fade' }}>
              <Stack.Screen name="index" />
              <Stack.Screen name="splash" />
              <Stack.Screen name="(auth)" />
              <Stack.Screen name="(shop)" />
              <Stack.Screen
                name="product/[id]"
                options={{ headerShown: true, title: 'Producto', animation: 'slide_from_right' }}
              />
              <Stack.Screen
                name="category/[id]"
                options={{ headerShown: true, title: 'Categoría', animation: 'slide_from_right' }}
              />
              <Stack.Screen
                name="checkout"
                options={{ headerShown: true, title: 'Checkout', animation: 'slide_from_bottom' }}
              />
              <Stack.Screen
                name="order-confirmation"
                options={{ headerShown: false, animation: 'fade' }}
              />
              <Stack.Screen
                name="orders/index"
                options={{ headerShown: true, title: 'Mis pedidos' }}
              />
              <Stack.Screen
                name="orders/[id]"
                options={{ headerShown: true, title: 'Detalle' }}
              />
              <Stack.Screen
                name="edit-profile"
                options={{ headerShown: true, title: 'Editar perfil' }}
              />
              <Stack.Screen
                name="settings"
                options={{ headerShown: true, title: 'Configuración' }}
              />
            </Stack>
          </AppProviders>
        </PaperProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}
