import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';

type RatingProps = {
  rating: number;
  reviewCount?: number;
  size?: number;
  showValue?: boolean;
};

export function Rating({
  rating,
  reviewCount,
  size = 14,
  showValue = true,
}: RatingProps) {
  const colors = useThemeColors();
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
      {Array.from({ length: 5 }).map((_, index) => {
        let name: keyof typeof Ionicons.glyphMap = 'star-outline';
        if (index < fullStars) {
          name = 'star';
        } else if (index === fullStars && hasHalf) {
          name = 'star-half';
        }

        return (
          <Ionicons
            key={index}
            name={name}
            size={size}
            color={name === 'star-outline' ? colors.textMuted : colors.warning}
          />
        );
      })}
      {showValue ? (
        <Text style={{ color: colors.textSecondary, fontSize: 12, marginLeft: 2 }}>
          {rating.toFixed(1)}
          {reviewCount !== undefined ? ` (${reviewCount})` : ''}
        </Text>
      ) : null}
    </View>
  );
}
