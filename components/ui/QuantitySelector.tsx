import { Ionicons } from '@expo/vector-icons';
import { Pressable, Text, View } from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';
import { clamp } from '@/utils';

type QuantitySelectorProps = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
};

export function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 99,
}: QuantitySelectorProps) {
  const colors = useThemeColors();

  const update = (next: number) => {
    onChange(clamp(next, min, max));
  };

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surfaceSecondary,
        borderRadius: 14,
        padding: 4,
        gap: 4,
      }}
    >
      <Pressable
        accessibilityRole="button"
        disabled={value <= min}
        onPress={() => update(value - 1)}
        style={{
          width: 36,
          height: 36,
          borderRadius: 12,
          backgroundColor: colors.surface,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: value <= min ? 0.4 : 1,
        }}
      >
        <Ionicons name="remove" size={18} color={colors.text} />
      </Pressable>
      <Text
        style={{
          minWidth: 28,
          textAlign: 'center',
          color: colors.text,
          fontSize: 16,
          fontWeight: '700',
        }}
      >
        {value}
      </Text>
      <Pressable
        accessibilityRole="button"
        disabled={value >= max}
        onPress={() => update(value + 1)}
        style={{
          width: 36,
          height: 36,
          borderRadius: 12,
          backgroundColor: colors.surface,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: value >= max ? 0.4 : 1,
        }}
      >
        <Ionicons name="add" size={18} color={colors.text} />
      </Pressable>
    </View>
  );
}
