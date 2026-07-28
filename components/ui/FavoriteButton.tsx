import { Ionicons } from '@expo/vector-icons';
import { useEffect } from 'react';
import { Pressable } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
} from 'react-native-reanimated';

import { useThemeColors } from '@/hooks/useThemeColors';

type FavoriteButtonProps = {
  isFavorite: boolean;
  onToggle: () => void;
  size?: number;
};

export function FavoriteButton({ isFavorite, onToggle, size = 20 }: FavoriteButtonProps) {
  const colors = useThemeColors();
  const scale = useSharedValue(1);

  useEffect(() => {
    if (isFavorite) {
      scale.value = withSequence(
        withSpring(1.2, { damping: 10 }),
        withSpring(1, { damping: 14 }),
      );
    }
  }, [isFavorite, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
      hitSlop={10}
      onPress={onToggle}
      style={{
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Animated.View style={animatedStyle}>
        <Ionicons
          name={isFavorite ? 'heart' : 'heart-outline'}
          size={size}
          color={isFavorite ? colors.danger : '#111111'}
        />
      </Animated.View>
    </Pressable>
  );
}
