import { Text, View } from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';

type SpecsListProps = {
  specifications: Record<string, string>;
};

export function SpecsList({ specifications }: SpecsListProps) {
  const colors = useThemeColors();
  const entries = Object.entries(specifications);

  if (entries.length === 0) {
    return null;
  }

  return (
    <View style={{ gap: 10 }}>
      <Text style={{ color: colors.text, fontSize: 18, fontWeight: '700' }}>
        Especificaciones
      </Text>
      <View
        style={{
          backgroundColor: colors.surface,
          borderRadius: 20,
          overflow: 'hidden',
        }}
      >
        {entries.map(([key, value], index) => (
          <View
            key={key}
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              gap: 16,
              paddingHorizontal: 16,
              paddingVertical: 14,
              borderTopWidth: index === 0 ? 0 : 1,
              borderTopColor: colors.border,
            }}
          >
            <Text style={{ color: colors.textSecondary, fontSize: 14, flex: 1 }}>{key}</Text>
            <Text
              style={{
                color: colors.text,
                fontSize: 14,
                fontWeight: '600',
                flex: 1,
                textAlign: 'right',
              }}
            >
              {value}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}
