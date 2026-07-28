import { useRouter } from 'expo-router';
import { useCallback } from 'react';
import { Dimensions, FlatList, Text, View } from 'react-native';

import { ProductCard } from '@/components/product';
import { EmptyState, Loading } from '@/components/ui';
import { useThemeColors } from '@/hooks';
import { useCart, useFavorites } from '@/store';
import type { Product } from '@/types';

const PRODUCT_WIDTH = (Dimensions.get('window').width - 52) / 2;

export default function FavoritesScreen() {
  const colors = useThemeColors();
  const router = useRouter();
  const { favorites, isLoading, isFavorite, toggleFavorite } = useFavorites();
  const { addItem } = useCart();

  const renderItem = useCallback(
    ({ item, index }: { item: Product; index: number }) => (
      <ProductCard
        product={item}
        index={index}
        width={PRODUCT_WIDTH}
        isFavorite={isFavorite(item.id)}
        onToggleFavorite={(id) => {
          void toggleFavorite(id);
        }}
        onAddToCart={(id) => {
          void addItem({ productId: id });
        }}
      />
    ),
    [addItem, isFavorite, toggleFavorite],
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ paddingHorizontal: 20, paddingTop: 12, paddingBottom: 12 }}>
        <Text style={{ color: colors.text, fontSize: 28, fontWeight: '900', letterSpacing: -0.8, textTransform: 'uppercase' }}>
          Favoritos
        </Text>
        {!isLoading && favorites.length > 0 ? (
          <Text style={{ color: colors.textSecondary, marginTop: 4 }}>
            {favorites.length} producto{favorites.length === 1 ? '' : 's'}
          </Text>
        ) : null}
      </View>

      {isLoading ? (
        <Loading message="Cargando favoritos..." />
      ) : favorites.length === 0 ? (
        <EmptyState
          icon="heart-outline"
          title="Sin favoritos"
          description="Guardá productos que te gusten y van a aparecer acá."
          actionLabel="Explorar"
          onAction={() => router.push('/(shop)')}
        />
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={{ gap: 12, paddingHorizontal: 20 }}
          contentContainerStyle={{ paddingBottom: 40, gap: 12 }}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}
