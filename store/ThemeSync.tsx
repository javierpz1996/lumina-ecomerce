import { useEffect } from 'react';
import { Appearance } from 'react-native';

import { useAuth } from './AuthContext';

export function ThemeSync() {
  const { user, isLoading } = useAuth();

  useEffect(() => {
    if (isLoading) {
      return;
    }

    const mode = user?.preferences.darkMode ?? 'system';
    if (mode === 'system') {
      Appearance.setColorScheme(null);
    } else {
      Appearance.setColorScheme(mode);
    }
  }, [isLoading, user?.preferences.darkMode]);

  return null;
}
