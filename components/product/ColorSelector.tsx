import { Pressable, Text, View } from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';
import type { ProductColor } from '@/types';

type ColorSelectorProps = {
  colors: ProductColor[];
  selectedId?: string;
  onSelect: (colorId: string) => void;
};

export function ColorSelector({ colors, selectedId, onSelect }: ColorSelectorProps) {
  const theme = useThemeColors();

  return (
    <View style={{ gap: 10 }}>
      <Text style={{ color: theme.text, fontSize: 15, fontWeight: '600' }}>
        Color
        {selectedId
          ? ` · ${colors.find((c) => c.id === selectedId)?.name ?? ''}`
          : ''}
      </Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
        {colors.map((color) => {
          const selected = color.id === selectedId;
          return (
            <Pressable
              key={color.id}
              onPress={() => onSelect(color.id)}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                backgroundColor: color.hex,
                borderWidth: selected ? 2 : 1,
                borderColor: selected ? theme.accent : theme.border,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {selected ? (
                <View
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 5,
                    backgroundColor: color.hex === '#F5F5F7' || color.hex === '#FFFFFF' ? '#1D1D1F' : '#FFFFFF',
                  }}
                />
              ) : null}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
