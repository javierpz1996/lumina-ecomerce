import { Ionicons } from '@expo/vector-icons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import {
  Dimensions,
  FlatList,
  ImageBackground,
  Pressable,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ProductCard } from '@/components/product';
import { EmptyState, FilterChip } from '@/components/ui';
import { SORT_OPTIONS } from '@/constants';
import { categories, products } from '@/data';
import { useThemeColors } from '@/hooks';
import { useCart, useFavorites } from '@/store';
import type { Product, SortOption } from '@/types';
import { filterProducts } from '@/utils';

const SCREEN_WIDTH = Dimensions.get('window').width;
const PRODUCT_WIDTH = (SCREEN_WIDTH - 52) / 2;
const HERO_HEIGHT = 210;

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const categoryId = Array.isArray(id) ? id[0] : id;
  const colors = useThemeColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addItem } = useCart();

  const [sortBy, setSortBy] = useState<SortOption>('popularity');
  const [onlySale, setOnlySale] = useState(false);

  const category = useMemo(
    () => categories.find((item) => item.id === categoryId),
    [categoryId],
  );

  const results = useMemo(() => {
    if (!category) {
      return [];
    }

    let list = filterProducts(products, {
      categoryId: category.id,
      sortBy,
    });

    if (onlySale) {
      list = list.filter((product) => Boolean(product.isOnSale));
    }

    return list;
  }, [category, onlySale, sortBy]);

  const renderItem = useCallback(
    ({ item, index }: { item: Product; index: number }) => (
      <ProductCard
        product={item}
        index={index}
        width={PRODUCT_WIDTH}
        isFavorite={isFavorite(item.id)}
        onToggleFavorite={(productId) => {
          void toggleFavorite(productId);
        }}
        onAddToCart={(productId) => {
          void addItem({ productId });
        }}
      />
    ),
    [addItem, isFavorite, toggleFavorite],
  );

  if (!category) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <Stack.Screen options={{ headerShown: false }} />
        <EmptyState
          icon="grid-outline"
          title="Categoría no encontrada"
          description="Esta colección no existe o fue eliminada."
          actionLabel="Volver al inicio"
          onAction={() => router.replace('/(shop)')}
        />
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Stack.Screen options={{ headerShown: false }} />

      <FlatList
        data={results}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={{ gap: 12, paddingHorizontal: 20 }}
        contentContainerStyle={{ paddingBottom: 32, gap: 12 }}
        showsVerticalScrollIndicator={false}
        initialNumToRender={6}
        windowSize={7}
        removeClippedSubviews
        ListHeaderComponent={
          <View>
            <ImageBackground
              source={{ uri: category.image }}
              style={{ width: SCREEN_WIDTH, height: HERO_HEIGHT }}
              resizeMode="cover"
            >
              <View
                style={{
                  flex: 1,
                  backgroundColor: 'rgba(0,0,0,0.35)',
                  paddingTop: insets.top + 8,
                  paddingHorizontal: 16,
                  justifyContent: 'space-between',
                  paddingBottom: 20,
                }}
              >
                <Pressable
                  onPress={() => router.back()}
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

                <View>
                  <Text
                    style={{
                      color: '#FFFFFF',
                      fontSize: 32,
                      fontWeight: '700',
                      letterSpacing: -0.5,
                    }}
                  >
                    {category.name}
                  </Text>
                  <Text style={{ color: 'rgba(255,255,255,0.85)', marginTop: 4, fontSize: 14 }}>
                    {results.length} producto{results.length === 1 ? '' : 's'}
                    {onlySale ? ' en oferta' : ''}
                  </Text>
                </View>
              </View>
            </ImageBackground>

            <View style={{ paddingTop: 16, paddingBottom: 8, gap: 12 }}>
              <FlatList
                horizontal
                data={[...SORT_OPTIONS]}
                keyExtractor={(item) => item.value}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 20, gap: 8 }}
                renderItem={({ item }) => (
                  <FilterChip
                    label={item.label}
                    selected={sortBy === item.value}
                    onPress={() => setSortBy(item.value)}
                  />
                )}
              />

              <View style={{ paddingHorizontal: 20 }}>
                <FilterChip
                  label="Solo ofertas"
                  selected={onlySale}
                  onPress={() => setOnlySale((prev) => !prev)}
                />
              </View>
            </View>
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            icon="search-outline"
            title="Sin productos"
            description={
              onlySale
                ? 'No hay ofertas en esta categoría ahora.'
                : 'Todavía no hay productos en esta colección.'
            }
            actionLabel={onlySale ? 'Ver todos' : 'Ir a buscar'}
            onAction={() => {
              if (onlySale) {
                setOnlySale(false);
              } else {
                router.push('/search');
              }
            }}
          />
        }
        renderItem={renderItem}
      />
    </View>
  );
}
