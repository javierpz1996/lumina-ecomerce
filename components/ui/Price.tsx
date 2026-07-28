import { Text, View } from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';
import { formatCurrency } from '@/utils';

type PriceProps = {
  price: number;
  originalPrice?: number;
  discount?: number;
  size?: 'sm' | 'md' | 'lg';
};

const sizes = {
  sm: { price: 14, original: 12, badge: 10 },
  md: { price: 18, original: 13, badge: 11 },
  lg: { price: 24, original: 14, badge: 12 },
};

export function Price({ price, originalPrice, discount, size = 'md' }: PriceProps) {
  const colors = useThemeColors();
  const s = sizes[size];
  const showDiscount = Boolean(originalPrice && originalPrice > price);

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
      <Text style={{ color: colors.text, fontSize: s.price, fontWeight: '700' }}>
        {formatCurrency(price)}
      </Text>
      {showDiscount ? (
        <Text
          style={{
            color: colors.textMuted,
            fontSize: s.original,
            textDecorationLine: 'line-through',
          }}
        >
          {formatCurrency(originalPrice!)}
        </Text>
      ) : null}
      {discount && showDiscount ? (
        <View
          style={{
            backgroundColor: colors.danger,
            borderRadius: 8,
            paddingHorizontal: 6,
            paddingVertical: 2,
          }}
        >
          <Text style={{ color: '#fff', fontSize: s.badge, fontWeight: '700' }}>
            -{discount}%
          </Text>
        </View>
      ) : null}
    </View>
  );
}
