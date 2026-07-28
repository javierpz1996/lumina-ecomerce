import { useRouter } from 'expo-router';
import { memo, useCallback } from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

import { FavoriteButton } from '@/components/ui/FavoriteButton';
import { useThemeColors } from '@/hooks/useThemeColors';
import { formatCurrency } from '@/utils';
import type { Product } from '@/types';

type ProductCardProps = {
  product: Product;
  isFavorite?: boolean;
  onToggleFavorite?: (productId: string) => void;
  onAddToCart?: (productId: string) => void;
  index?: number;
  width?: number;
};

function ProductCardComponent({
  product,
  isFavorite = false,
  onToggleFavorite,
  index = 0,
  width = 170,
}: ProductCardProps) {
  const colors = useThemeColors();
  const router = useRouter();

  const openProduct = useCallback(() => {
    router.push(`/product/${product.id}`);
  }, [product.id, router]);

  return (
    <Animated.View entering={FadeIn.delay(Math.min(index, 8) * 35).duration(220)}>
      <Pressable onPress={openProduct} style={{ width }}>
        <View
          style={{
            width: '100%',
            height: width * 0.85,
            backgroundColor: colors.surfaceSecondary,
            overflow: 'hidden',
          }}
        >
          <Image
            source={{ uri: product.images[0] }}
            style={{ width: '100%', height: '100%' }}
            resizeMode="cover"
          />
          {onToggleFavorite ? (
            <View style={{ position: 'absolute', top: 10, right: 10 }}>
              <FavoriteButton
                isFavorite={isFavorite}
                onToggle={() => onToggleFavorite(product.id)}
              />
            </View>
          ) : null}
        </View>

        <View style={{ paddingTop: 12, gap: 2 }}>
          {product.discount ? (
            <Text
              style={{
                color: colors.danger,
                fontSize: 12,
                fontWeight: '600',
                marginBottom: 2,
              }}
            >
              Promo
            </Text>
          ) : null}
          <Text
            numberOfLines={1}
            style={{
              color: colors.text,
              fontSize: 14,
              fontWeight: '500',
            }}
          >
            {product.name}
          </Text>
          <Text
            numberOfLines={1}
            style={{
              color: colors.textSecondary,
              fontSize: 13,
              fontWeight: '400',
            }}
          >
            {product.brand}
          </Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 }}>
            <Text style={{ color: colors.text, fontSize: 14, fontWeight: '500' }}>
              {formatCurrency(product.price)}
            </Text>
            {product.originalPrice && product.originalPrice > product.price ? (
              <Text
                style={{
                  color: colors.textMuted,
                  fontSize: 13,
                  textDecorationLine: 'line-through',
                }}
              >
                {formatCurrency(product.originalPrice)}
              </Text>
            ) : null}
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

export const ProductCard = memo(ProductCardComponent);
