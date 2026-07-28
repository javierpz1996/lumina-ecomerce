import { Ionicons } from '@expo/vector-icons';
import { useCallback, useMemo, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Pressable,
  Text,
  View,
} from 'react-native';

import { ProductCard } from '@/components/product';
import {
  countActiveFilters,
  DEFAULT_SEARCH_FILTERS,
  SearchFiltersSheet,
  toProductFilters,
  type SearchFilterState,
} from '@/components/search';
import { EmptyState, FilterChip, SearchBar } from '@/components/ui';
import { SORT_OPTIONS } from '@/constants';
import { products } from '@/data';
import { useThemeColors } from '@/hooks';
import { useCart, useFavorites } from '@/store';
import type { Product, SortOption } from '@/types';
import { filterProducts } from '@/utils';

const PRODUCT_WIDTH = (Dimensions.get('window').width - 52) / 2;

export default function SearchScreen() {
  const colors = useThemeColors();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addItem } = useCart();

  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<SearchFilterState>(DEFAULT_SEARCH_FILTERS);
  const [draftFilters, setDraftFilters] = useState<SearchFilterState>(DEFAULT_SEARCH_FILTERS);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const results = useMemo(
    () => filterProducts(products, toProductFilters(query, filters)),
    [filters, query],
  );

  const activeCount = countActiveFilters(filters);

  const openFilters = () => {
    setDraftFilters(filters);
    setFiltersOpen(true);
  };

  const applyFilters = () => {
    setFilters(draftFilters);
    setFiltersOpen(false);
  };

  const resetFilters = () => {
    setDraftFilters(DEFAULT_SEARCH_FILTERS);
  };

  const clearAll = () => {
    setQuery('');
    setFilters(DEFAULT_SEARCH_FILTERS);
    setDraftFilters(DEFAULT_SEARCH_FILTERS);
  };

  const setSort = (sortBy: SortOption) => {
    setFilters((prev) => ({ ...prev, sortBy }));
  };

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
      <View style={{ paddingHorizontal: 20, paddingTop: 12, gap: 14 }}>
        <Text style={{ color: colors.text, fontSize: 28, fontWeight: '900', letterSpacing: -0.8, textTransform: 'uppercase' }}>
          Buscar
        </Text>

        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <View style={{ flex: 1 }}>
            <SearchBar
              value={query}
              onChangeText={setQuery}
              onClear={() => setQuery('')}
              autoCorrect={false}
              autoCapitalize="none"
            />
          </View>
          <Pressable
            onPress={openFilters}
            style={{
              width: 48,
              height: 48,
              borderRadius: 16,
              backgroundColor: colors.surfaceSecondary,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="options-outline" size={22} color={colors.text} />
            {activeCount > 0 ? (
              <View
                style={{
                  position: 'absolute',
                  top: 8,
                  right: 8,
                  minWidth: 16,
                  height: 16,
                  borderRadius: 8,
                  backgroundColor: colors.accent,
                  alignItems: 'center',
                  justifyContent: 'center',
                  paddingHorizontal: 4,
                }}
              >
                <Text style={{ color: '#fff', fontSize: 10, fontWeight: '700' }}>
                  {activeCount}
                </Text>
              </View>
            ) : null}
          </Pressable>
        </View>

        <FlatList
          horizontal
          data={[...SORT_OPTIONS]}
          keyExtractor={(item) => item.value}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 8 }}
          renderItem={({ item }) => (
            <FilterChip
              label={item.label}
              selected={filters.sortBy === item.value}
              onPress={() => setSort(item.value)}
            />
          )}
        />

        <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
          {results.length} resultado{results.length === 1 ? '' : 's'}
          {query.trim() ? ` para “${query.trim()}”` : ''}
        </Text>
      </View>

      {results.length === 0 ? (
        <EmptyState
          icon="search-outline"
          title="Sin resultados"
          description="Probá con otra búsqueda o limpiá los filtros."
          actionLabel="Limpiar"
          onAction={clearAll}
        />
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={{ gap: 12, paddingHorizontal: 20 }}
          contentContainerStyle={{ paddingTop: 12, paddingBottom: 40, gap: 12 }}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          initialNumToRender={6}
          windowSize={7}
          removeClippedSubviews
        />
      )}

      <SearchFiltersSheet
        visible={filtersOpen}
        onClose={() => setFiltersOpen(false)}
        products={products}
        value={draftFilters}
        onChange={setDraftFilters}
        onApply={applyFilters}
        onReset={resetFilters}
      />
    </View>
  );
}
