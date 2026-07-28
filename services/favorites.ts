import { STORAGE_KEYS } from '@/constants';
import { getItem, setItem } from '@/services/storage';

export async function getFavorites(): Promise<string[]> {
  return (await getItem<string[]>(STORAGE_KEYS.FAVORITES)) ?? [];
}

export async function saveFavorites(ids: string[]): Promise<string[]> {
  await setItem(STORAGE_KEYS.FAVORITES, ids);
  return ids;
}

export async function toggleFavorite(productId: string): Promise<string[]> {
  const favorites = await getFavorites();
  const next = favorites.includes(productId)
    ? favorites.filter((id) => id !== productId)
    : [...favorites, productId];
  return saveFavorites(next);
}

export async function isFavorite(productId: string): Promise<boolean> {
  const favorites = await getFavorites();
  return favorites.includes(productId);
}
