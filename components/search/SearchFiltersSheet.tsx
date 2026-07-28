import { useMemo } from 'react';
import { ScrollView, Text, View } from 'react-native';

import { BottomSheet } from '@/components/ui/BottomSheet';
import { Button } from '@/components/ui/Button';
import { FilterChip } from '@/components/ui/FilterChip';
import { APP_CONFIG, SORT_OPTIONS } from '@/constants';
import { categories } from '@/data';
import { useThemeColors } from '@/hooks/useThemeColors';
import type { Product, ProductFilters, SortOption } from '@/types';

export type SearchFilterState = {
  categoryId?: string;
  brands: string[];
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  colors: string[];
  sizes: string[];
  sortBy: SortOption;
};

type SearchFiltersSheetProps = {
  visible: boolean;
  onClose: () => void;
  products: Product[];
  value: SearchFilterState;
  onChange: (next: SearchFilterState) => void;
  onApply: () => void;
  onReset: () => void;
};

const PRICE_PRESETS = [
  { label: 'Hasta $50', min: undefined, max: 50 },
  { label: '$50 – $100', min: 50, max: 100 },
  { label: '$100 – $200', min: 100, max: 200 },
  { label: '+$200', min: 200, max: undefined },
] as const;

const RATING_PRESETS = [4.5, 4, 3] as const;

export const DEFAULT_SEARCH_FILTERS: SearchFilterState = {
  brands: [],
  colors: [],
  sizes: [],
  sortBy: 'popularity',
};

export function toProductFilters(
  query: string,
  filters: SearchFilterState,
): ProductFilters {
  return {
    query,
    categoryId: filters.categoryId,
    brands: filters.brands.length ? filters.brands : undefined,
    minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,
    minRating: filters.minRating,
    colors: filters.colors.length ? filters.colors : undefined,
    sizes: filters.sizes.length ? filters.sizes : undefined,
    sortBy: filters.sortBy,
  };
}

export function countActiveFilters(filters: SearchFilterState): number {
  let count = 0;
  if (filters.categoryId) count += 1;
  if (filters.brands.length) count += 1;
  if (filters.minPrice !== undefined || filters.maxPrice !== undefined) count += 1;
  if (filters.minRating !== undefined) count += 1;
  if (filters.colors.length) count += 1;
  if (filters.sizes.length) count += 1;
  if (filters.sortBy !== 'popularity') count += 1;
  return count;
}

function toggleValue(list: string[], value: string): string[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

export function SearchFiltersSheet({
  visible,
  onClose,
  products,
  value,
  onChange,
  onApply,
  onReset,
}: SearchFiltersSheetProps) {
  const colors = useThemeColors();

  const brands = useMemo(
    () => [...new Set(products.map((p) => p.brand))].sort(),
    [products],
  );

  const colorOptions = useMemo(() => {
    const map = new Map<string, string>();
    products.forEach((product) => {
      product.colors.forEach((color) => map.set(color.id, color.name));
    });
    return [...map.entries()].map(([id, name]) => ({ id, name }));
  }, [products]);

  const sizeOptions = useMemo(() => {
    const set = new Set<string>();
    products.forEach((product) => product.sizes?.forEach((size) => set.add(size)));
    return [...set];
  }, [products]);

  return (
    <BottomSheet visible={visible} onClose={onClose} title="Filtros y orden">
      <ScrollView
        style={{ maxHeight: 480 }}
        contentContainerStyle={{ gap: 22, paddingBottom: 12 }}
        showsVerticalScrollIndicator={false}
      >
        <FilterSection title="Ordenar por">
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {SORT_OPTIONS.map((option) => (
              <FilterChip
                key={option.value}
                label={option.label}
                selected={value.sortBy === option.value}
                onPress={() => onChange({ ...value, sortBy: option.value })}
              />
            ))}
          </View>
        </FilterSection>

        <FilterSection title="Categoría">
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            <FilterChip
              label="Todas"
              selected={!value.categoryId}
              onPress={() => onChange({ ...value, categoryId: undefined })}
            />
            {categories.map((category) => (
              <FilterChip
                key={category.id}
                label={category.name}
                selected={value.categoryId === category.id}
                onPress={() =>
                  onChange({
                    ...value,
                    categoryId: value.categoryId === category.id ? undefined : category.id,
                  })
                }
              />
            ))}
          </View>
        </FilterSection>

        <FilterSection title={`Precio (${APP_CONFIG.currencySymbol})`}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {PRICE_PRESETS.map((preset) => {
              const selected =
                value.minPrice === preset.min && value.maxPrice === preset.max;
              return (
                <FilterChip
                  key={preset.label}
                  label={preset.label}
                  selected={selected}
                  onPress={() =>
                    onChange({
                      ...value,
                      minPrice: selected ? undefined : preset.min,
                      maxPrice: selected ? undefined : preset.max,
                    })
                  }
                />
              );
            })}
          </View>
        </FilterSection>

        <FilterSection title="Marca">
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {brands.map((brand) => (
              <FilterChip
                key={brand}
                label={brand}
                selected={value.brands.includes(brand)}
                onPress={() =>
                  onChange({ ...value, brands: toggleValue(value.brands, brand) })
                }
              />
            ))}
          </View>
        </FilterSection>

        <FilterSection title="Rating mínimo">
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {RATING_PRESETS.map((rating) => (
              <FilterChip
                key={rating}
                label={`${rating}+`}
                selected={value.minRating === rating}
                onPress={() =>
                  onChange({
                    ...value,
                    minRating: value.minRating === rating ? undefined : rating,
                  })
                }
              />
            ))}
          </View>
        </FilterSection>

        <FilterSection title="Color">
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {colorOptions.map((color) => (
              <FilterChip
                key={color.id}
                label={color.name}
                selected={value.colors.includes(color.id)}
                onPress={() =>
                  onChange({ ...value, colors: toggleValue(value.colors, color.id) })
                }
              />
            ))}
          </View>
        </FilterSection>

        <FilterSection title="Talle">
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {sizeOptions.map((size) => (
              <FilterChip
                key={size}
                label={size}
                selected={value.sizes.includes(size)}
                onPress={() =>
                  onChange({ ...value, sizes: toggleValue(value.sizes, size) })
                }
              />
            ))}
          </View>
        </FilterSection>
      </ScrollView>

      <View style={{ flexDirection: 'row', gap: 10, marginTop: 16 }}>
        <View style={{ flex: 1 }}>
          <Button title="Limpiar" variant="outline" onPress={onReset} />
        </View>
        <View style={{ flex: 1 }}>
          <Button title="Aplicar" onPress={onApply} />
        </View>
      </View>
    </BottomSheet>
  );
}

function FilterSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const colors = useThemeColors();
  return (
    <View style={{ gap: 10 }}>
      <Text style={{ color: colors.text, fontSize: 16, fontWeight: '700' }}>{title}</Text>
      {children}
    </View>
  );
}
