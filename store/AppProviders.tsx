import type { ReactNode } from 'react';

import { AuthProvider } from './AuthContext';
import { CartProvider } from './CartContext';
import { FavoritesProvider } from './FavoritesContext';
import { OrdersProvider } from './OrdersContext';
import { SettingsProvider } from './SettingsContext';
import { ThemeSync } from './ThemeSync';

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <SettingsProvider>
      <AuthProvider>
        <ThemeSync />
        <FavoritesProvider>
          <CartProvider>
            <OrdersProvider>{children}</OrdersProvider>
          </CartProvider>
        </FavoritesProvider>
      </AuthProvider>
    </SettingsProvider>
  );
}
