import { Ionicons } from '@expo/vector-icons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Dimensions,
  FlatList,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  ColorSelector,
  ProductCard,
  ProductDescription,
  ProductGallery,
  SizeSelector,
} from '@/components/product';
import {
  Button,
  EmptyState,
  FavoriteButton,
  Price,
  QuantitySelector,
} from '@/components/ui';
import { NATIONAL_TAX_RATE, SNEAKER_SIZES } from '@/constants';
import { products } from '@/data';
import { useThemeColors } from '@/hooks';
import { useCart, useFavorites } from '@/store';
import {
  formatCurrencyAR,
  getRelatedProducts,
  priceWithoutNationalTax,
} from '@/utils';

const RELATED_WIDTH = 160;

export default function ProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const productId = Array.isArray(id) ? id[0] : id;
  const colors = useThemeColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { addItem } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  const product = useMemo(
    () => products.find((item) => item.id === productId),
    [productId],
  );

  const related = useMemo(
    () => (product ? getRelatedProducts(products, product, 6) : []),
    [product],
  );

  const [selectedColorId, setSelectedColorId] = useState<string | undefined>();
  const [selectedSize, setSelectedSize] = useState<string | undefined>();
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    if (!product) {
      return;
    }
    setSelectedColorId(product.colors[0]?.id);
    setSelectedSize(
      product.categoryId === 'cat-sneakers'
        ? SNEAKER_SIZES[0]?.value
        : product.sizes?.[0],
    );
    setQuantity(1);
  }, [product]);

  if (!product) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background }}>
        <Stack.Screen options={{ headerShown: false }} />
        <EmptyState
          icon="alert-circle-outline"
          title="Producto no encontrado"
          description="Este producto no existe o fue eliminado."
          actionLabel="Volver al inicio"
          onAction={() => router.replace('/(shop)')}
        />
      </View>
    );
  }

  const inStock = product.stock > 0;
  const isSneaker = product.categoryId === 'cat-sneakers';
  const sizeOptions = isSneaker
    ? SNEAKER_SIZES.map((s) => ({ value: s.value, label: s.label }))
    : product.sizes;
  const needsSize = Boolean(sizeOptions && sizeOptions.length > 0);
  const canPurchase = inStock && Boolean(selectedColorId) && (!needsSize || Boolean(selectedSize));
  const priceNoTax = priceWithoutNationalTax(product.price, NATIONAL_TAX_RATE);

  const handleAddToCart = async (goToCheckout = false) => {
    if (!canPurchase) {
      Alert.alert('Completá la selección', 'Elegí color y talle para continuar.');
      return;
    }

    try {
      setAdding(true);
      await addItem({
        productId: product.id,
        quantity,
        selectedColorId,
        selectedSize,
      });

      if (goToCheckout) {
        router.push('/checkout');
        return;
      }

      Alert.alert('Agregado al carrito', `${product.name} × ${quantity}`);
    } finally {
      setAdding(false);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <Stack.Screen options={{ headerShown: false }} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120 + insets.bottom }}
      >
        <View>
          <ProductGallery images={product.images} />

          <View
            style={{
              position: 'absolute',
              top: insets.top + 8,
              left: 16,
              right: 16,
              flexDirection: 'row',
              justifyContent: 'space-between',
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
            <FavoriteButton
              isFavorite={isFavorite(product.id)}
              onToggle={() => {
                void toggleFavorite(product.id);
              }}
            />
          </View>
        </View>

        <Animated.View
          entering={FadeInDown.springify()}
          style={{ paddingHorizontal: 20, paddingTop: 20, gap: 18 }}
        >
          <View style={{ gap: 8 }}>
            <Text
              style={{
                color: colors.text,
                fontSize: 34,
                fontWeight: '700',
                letterSpacing: -0.4,
                marginBottom: 24,
              }}
            >
              {product.name}
            </Text>
            <Price
              price={product.price}
              originalPrice={product.originalPrice}
              discount={product.discount}
              size="lg"
            />
            <Text style={{ color: colors.textSecondary, fontSize: 13 }}>
              (precio sin impuestos nacionales: {formatCurrencyAR(priceNoTax)})
            </Text>
            <View style={{ gap: 8, marginTop: 2 }}>
              <Text style={{ color: colors.text, fontSize: 13, fontWeight: '500' }}>
                Tenés hasta 3 Cuotas Sin Interés
              </Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                <View
                  style={{
                    backgroundColor: colors.surfaceSecondary,
                    paddingHorizontal: 8,
                    paddingVertical: 3,
                    borderRadius: 4,
                  }}
                >
                  <Text style={{ color: colors.text, fontSize: 12, fontWeight: '700' }}>Visa</Text>
                </View>
                <View
                  style={{
                    backgroundColor: colors.surfaceSecondary,
                    paddingHorizontal: 8,
                    paddingVertical: 3,
                    borderRadius: 4,
                  }}
                >
                  <Text style={{ color: colors.text, fontSize: 12, fontWeight: '700' }}>
                    Mastercard
                  </Text>
                </View>
              </View>
              <View style={{ gap: 8, marginTop: 4 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Ionicons name="car-outline" size={18} color={colors.textSecondary} />
                  <Text style={{ color: colors.textSecondary, fontSize: 13, flex: 1 }}>
                    Envío gratis desde $ 189.999,00
                  </Text>
                </View>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                  <Ionicons name="return-down-back-outline" size={18} color={colors.textSecondary} />
                  <Text style={{ color: colors.textSecondary, fontSize: 13, flex: 1 }}>
                    Devolución gratuita en 30 días
                  </Text>
                </View>
              </View>
            </View>
            <View
              style={{
                alignSelf: 'flex-start',
                backgroundColor: inStock ? 'rgba(0, 125, 72, 0.12)' : 'rgba(211, 57, 24, 0.12)',
                paddingHorizontal: 10,
                paddingVertical: 5,
                borderRadius: 6,
              }}
            >
              <Text
                style={{
                  color: inStock ? colors.success : colors.danger,
                  fontSize: 13,
                  fontWeight: '600',
                }}
              >
                {inStock ? `${product.stock} en stock` : 'Sin stock'}
              </Text>
            </View>
          </View>

          {product.colors.length > 0 ? (
            <ColorSelector
              colors={product.colors}
              selectedId={selectedColorId}
              onSelect={setSelectedColorId}
            />
          ) : null}

          {needsSize && sizeOptions ? (
            <SizeSelector
              sizes={sizeOptions}
              selected={selectedSize}
              onSelect={setSelectedSize}
            />
          ) : null}

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Text style={{ color: colors.text, fontSize: 15, fontWeight: '600' }}>Cantidad</Text>
            <QuantitySelector
              value={quantity}
              max={Math.max(product.stock, 1)}
              onChange={setQuantity}
            />
          </View>

          <ProductDescription
            description={product.description}
            brand={product.brand}
            specifications={product.specifications}
          />

          {related.length > 0 ? (
            <View style={{ gap: 14, marginTop: 8 }}>
              <Text
                style={{
                  color: colors.text,
                  fontSize: 24,
                  fontWeight: '800',
                  textTransform: 'uppercase',
                  letterSpacing: -0.3,
                }}
              >
                Productos relacionados
              </Text>
              <FlatList
                horizontal
                data={related}
                keyExtractor={(item) => item.id}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 12 }}
                renderItem={({ item, index }) => (
                  <ProductCard
                    product={item}
                    index={index}
                    width={RELATED_WIDTH}
                    isFavorite={isFavorite(item.id)}
                    onToggleFavorite={(relatedId) => {
                      void toggleFavorite(relatedId);
                    }}
                  />
                )}
              />
            </View>
          ) : null}
        </Animated.View>
      </ScrollView>

      <View
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          paddingHorizontal: 20,
          paddingTop: 12,
          paddingBottom: Math.max(insets.bottom, 12),
          backgroundColor: colors.surface,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          flexDirection: 'row',
          gap: 10,
        }}
      >
        <View style={{ flex: 1 }}>
          <Button
            title="Agregar"
            variant="outline"
            loading={adding}
            disabled={!canPurchase}
            onPress={() => void handleAddToCart(false)}
          />
        </View>
        <View style={{ flex: 1 }}>
          <Button
            title="Comprar"
            loading={adding}
            disabled={!canPurchase}
            onPress={() => void handleAddToCart(true)}
          />
        </View>
      </View>
    </View>
  );
}
