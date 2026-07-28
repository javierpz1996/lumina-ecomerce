import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, Text, View } from 'react-native';

import { QuantitySelector } from '@/components/ui/QuantitySelector';
import { useThemeColors } from '@/hooks/useThemeColors';
import { formatCurrency } from '@/utils';
import type { CartItem as CartItemType, Product } from '@/types';

type CartItemProps = {
  item: CartItemType;
  product: Product;
  onQuantityChange: (itemId: string, quantity: number) => void;
  onRemove: (itemId: string) => void;
};

export function CartItem({ item, product, onQuantityChange, onRemove }: CartItemProps) {
  const colors = useThemeColors();
  const selectedColor = product.colors.find((c) => c.id === item.selectedColorId);
  const lineTotal = product.price * item.quantity;

  return (
    <View
      style={{
        flexDirection: 'row',
        gap: 14,
        padding: 14,
        borderRadius: 20,
        backgroundColor: colors.surface,
      }}
    >
      <Image
        source={{ uri: product.images[0] }}
        style={{
          width: 88,
          height: 88,
          borderRadius: 16,
          backgroundColor: colors.surfaceSecondary,
        }}
        resizeMode="cover"
      />
      <View style={{ flex: 1, gap: 6 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
          <View style={{ flex: 1 }}>
            <Text style={{ color: colors.textMuted, fontSize: 11, fontWeight: '600' }}>
              {product.brand.toUpperCase()}
            </Text>
            <Text numberOfLines={2} style={{ color: colors.text, fontSize: 15, fontWeight: '600' }}>
              {product.name}
            </Text>
          </View>
          <Pressable hitSlop={8} onPress={() => onRemove(item.id)}>
            <Ionicons name="trash-outline" size={18} color={colors.textMuted} />
          </Pressable>
        </View>

        {(selectedColor || item.selectedSize) && (
          <Text style={{ color: colors.textSecondary, fontSize: 12 }}>
            {[selectedColor?.name, item.selectedSize].filter(Boolean).join(' · ')}
          </Text>
        )}

        <View
          style={{
            marginTop: 4,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <QuantitySelector
            value={item.quantity}
            max={product.stock}
            onChange={(qty) => onQuantityChange(item.id, qty)}
          />
          <Text style={{ color: colors.text, fontSize: 16, fontWeight: '700' }}>
            {formatCurrency(lineTotal)}
          </Text>
        </View>
      </View>
    </View>
  );
}
