import { Pressable, Text } from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';

type FilterChipProps = {
  label: string;
  selected?: boolean;
  onPress: () => void;
};

export function FilterChip({ label, selected = false, onPress }: FilterChipProps) {
  const colors = useThemeColors();

  return (
    <Pressable
      onPress={onPress}
      style={{
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 30,
        backgroundColor: selected ? colors.text : colors.surfaceSecondary,
      }}
    >
      <Text
        style={{
          color: selected ? colors.onPrimary : colors.text,
          fontSize: 13,
          fontWeight: '600',
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}
