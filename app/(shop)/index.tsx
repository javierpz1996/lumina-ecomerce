import { useRouter } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Pressable,
  ScrollView,
  View,
} from 'react-native';

import { Banner, CategoryCard, ProductCard, SubHero } from '@/components/product';
import { Carousel, SearchBar, SectionHeader, TextCarousel } from '@/components/ui';
import { banners, categories, homeAnnouncements, products } from '@/data';
import { useThemeColors } from '@/hooks';
import { useCart, useFavorites } from '@/store';
import type { Banner as BannerType, Product } from '@/types';

const SCREEN_WIDTH = Dimensions.get('window').width;
const PRODUCT_WIDTH = 168;

export default function HomeScreen() {
  const colors = useThemeColors();
  const router = useRouter();
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addItem } = useCart();
  const [query, setQuery] = useState('');

  const featured = useMemo(() => products.filter((p) => p.isFeatured), []);
  const onSale = useMemo(() => products.filter((p) => p.isOnSale), []);
  const bestSellers = useMemo(() => products.filter((p) => p.isBestSeller), []);
  const newest = useMemo(
    () =>
      products
        .filter((p) => p.isNew)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [],
  );

  const handleToggleFavorite = useCallback(
    (productId: string) => {
      void toggleFavorite(productId);
    },
    [toggleFavorite],
  );

  const openSearch = useCallback(() => {
    router.push('/search');
  }, [router]);

  const renderProduct = useCallback(
    ({ item, index }: { item: Product; index: number }) => (
      <ProductCard
        product={item}
        index={index}
        width={PRODUCT_WIDTH}
        isFavorite={isFavorite(item.id)}
        onToggleFavorite={handleToggleFavorite}
        onAddToCart={(id) => {
          void addItem({ productId: id });
        }}
      />
    ),
    [addItem, handleToggleFavorite, isFavorite],
  );

  const renderBanner = useCallback(
    ({ item }: { item: BannerType }) => (
      <Banner banner={item} width={SCREEN_WIDTH} height={440} />
    ),
    [],
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <TextCarousel items={[...homeAnnouncements]} />

        <Carousel
          data={banners}
          keyExtractor={(item) => item.id}
          renderItem={renderBanner}
          itemWidth={SCREEN_WIDTH}
          gap={0}
          showDots
          pagingEnabled
        />

        <ProductSection
          title="Lo nuevo"
          data={newest}
          renderItem={renderProduct}
          onAction={openSearch}
        />

        <SubHero
          title="Adidas x Tony Delfino"
          subtitle="Nueva colaboración Originals"
          image={require('../../assets/images/adidas-tony-delfino.jpg')}
          onPress={openSearch}
        />
        <SubHero
          title="La locura nos une"
          subtitle="Nueva indumentaria de Racing Club"
          image={require('../../assets/images/racing-locura.png')}
          marginTop={16}
          onPress={openSearch}
        />
        <SubHero
          title="Puma x Harry Potter"
          subtitle="Colección inspirada en las casas de Hogwarts"
          image={require('../../assets/images/puma-harry-potter.jpg')}
          marginTop={16}
          onPress={openSearch}
        />

        <View style={{ marginTop: 28 }}>
          <SectionHeader title="Comprá por categoría" onAction={openSearch} />
          <FlatList
            horizontal
            data={categories}
            keyExtractor={(item) => item.id}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16, gap: 18 }}
            renderItem={({ item }) => <CategoryCard category={item} />}
          />
        </View>

        <View style={{ paddingHorizontal: 16, marginTop: 24 }}>
          <Pressable onPress={openSearch}>
            <View pointerEvents="none">
              <SearchBar value={query} editable={false} onChangeText={setQuery} />
            </View>
          </Pressable>
        </View>

        <ProductSection
          title="Destacados"
          subtitle="Selección del momento"
          data={featured}
          renderItem={renderProduct}
          onAction={openSearch}
        />
        <ProductSection
          title="Ofertas"
          subtitle="No te las pierdas"
          data={onSale}
          renderItem={renderProduct}
          onAction={openSearch}
        />
        <ProductSection
          title="Más vendidos"
          data={bestSellers}
          renderItem={renderProduct}
          onAction={openSearch}
        />
      </ScrollView>
    </View>
  );
}

type ProductSectionProps = {
  title: string;
  subtitle?: string;
  data: Product[];
  renderItem: ({ item, index }: { item: Product; index: number }) => React.ReactElement;
  onAction: () => void;
};

function ProductSection({ title, subtitle, data, renderItem, onAction }: ProductSectionProps) {
  if (data.length === 0) return null;

  return (
    <View style={{ marginTop: 32 }}>
      <SectionHeader title={title} subtitle={subtitle} onAction={onAction} />
      <FlatList
        horizontal
        data={data}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
        renderItem={renderItem}
      />
    </View>
  );
}
