import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import { products } from '@/data';
import { getFavorites, saveFavorites, toggleFavorite as toggleFavoriteService } from '@/services';
import type { Product } from '@/types';

type FavoritesContextValue = {
  favoriteIds: string[];
  favorites: Product[];
  isLoading: boolean;
  isFavorite: (productId: string) => boolean;
  toggleFavorite: (productId: string) => Promise<void>;
  clearFavorites: () => Promise<void>;
  refresh: () => Promise<void>;
};

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const refresh = useCallback(async () => {
    const next = await getFavorites();
    setFavoriteIds(next);
  }, []);

  useEffect(() => {
    let active = true;

    (async () => {
      try {
        await refresh();
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    })();

    return () => {
      active = false;
    };
  }, [refresh]);

  const toggleFavorite = useCallback(async (productId: string) => {
    const next = await toggleFavoriteService(productId);
    setFavoriteIds(next);
  }, []);

  const clearFavorites = useCallback(async () => {
    await saveFavorites([]);
    setFavoriteIds([]);
  }, []);

  const isFavorite = useCallback(
    (productId: string) => favoriteIds.includes(productId),
    [favoriteIds],
  );

  const favorites = useMemo(
    () => products.filter((product) => favoriteIds.includes(product.id)),
    [favoriteIds],
  );

  const value = useMemo<FavoritesContextValue>(
    () => ({
      favoriteIds,
      favorites,
      isLoading,
      isFavorite,
      toggleFavorite,
      clearFavorites,
      refresh,
    }),
    [favoriteIds, favorites, isLoading, isFavorite, toggleFavorite, clearFavorites, refresh],
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites(): FavoritesContextValue {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites debe usarse dentro de FavoritesProvider');
  }
  return context;
}
