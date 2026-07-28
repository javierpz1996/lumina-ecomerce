import { useEffect, useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';

export type SizeOption = {
  value: string;
  label: string;
};

type SizeSelectorProps = {
  sizes: Array<string | SizeOption>;
  selected?: string;
  onSelect: (size: string) => void;
  /** Último talle visible antes de "Ver más" (solo aplica a talles numéricos) */
  initialMaxSize?: number;
};

function normalizeSize(size: string | SizeOption): SizeOption {
  if (typeof size === 'string') {
    return { value: size, label: size };
  }
  return size;
}

function parseSizeValue(value: string): number | null {
  const n = Number.parseFloat(value);
  return Number.isFinite(n) ? n : null;
}

export function SizeSelector({
  sizes,
  selected,
  onSelect,
  initialMaxSize = 41.5,
}: SizeSelectorProps) {
  const colors = useThemeColors();
  const [expanded, setExpanded] = useState(false);
  const options = useMemo(() => sizes.map(normalizeSize), [sizes]);

  const hasNumericSizes = options.some((o) => parseSizeValue(o.value) !== null);

  const hasMoreSizes = useMemo(() => {
    if (!hasNumericSizes) return false;
    return options.some((option) => {
      const n = parseSizeValue(option.value);
      return n !== null && n > initialMaxSize;
    });
  }, [hasNumericSizes, initialMaxSize, options]);

  useEffect(() => {
    if (!selected) return;
    const n = parseSizeValue(selected);
    if (n !== null && n > initialMaxSize) {
      setExpanded(true);
    }
  }, [initialMaxSize, selected]);

  const visibleOptions = useMemo(() => {
    if (expanded || !hasNumericSizes) {
      return options;
    }
    return options.filter((option) => {
      const n = parseSizeValue(option.value);
      if (n === null) return true;
      return n <= initialMaxSize;
    });
  }, [expanded, hasNumericSizes, initialMaxSize, options]);

  return (
    <View style={{ gap: 10 }}>
      <View
        style={{
          width: '100%',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 16,
          marginBottom: 16,
        }}
      >
        <Text
          style={{
            color: colors.text,
            fontSize: 15,
            fontWeight: '700',
            flexShrink: 0,
          }}
        >
          TALLE
        </Text>
        {selected ? (
          <Text
            style={{
              color: colors.text,
              fontSize: 14,
              fontWeight: '700',
              flexShrink: 0,
              textAlign: 'right',
            }}
          >
            SOLO QUEDAN 2
          </Text>
        ) : null}
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -4 }}>
        {visibleOptions.map((option) => {
          const isSelected = option.value === selected;
          const isWide = option.label.length > 4;
          return (
            <View key={option.value} style={{ width: '33.333%', padding: 4 }}>
              <Pressable
                onPress={() => onSelect(option.value)}
                style={{
                  width: '100%',
                  height: 42,
                  borderRadius: 10,
                  borderWidth: isSelected ? 0 : 1,
                  borderColor: colors.separator,
                  backgroundColor: isSelected ? colors.primary : colors.surface,
                  alignItems: 'center',
                  justifyContent: 'center',
                  paddingHorizontal: 6,
                }}
              >
                <Text
                  numberOfLines={1}
                  style={{
                    color: isSelected ? colors.onPrimary : colors.text,
                    fontWeight: '600',
                    fontSize: isWide ? 11 : 15,
                    letterSpacing: -0.24,
                  }}
                >
                  {option.label}
                </Text>
              </Pressable>
            </View>
          );
        })}
      </View>

      {hasMoreSizes && !expanded ? (
        <Pressable onPress={() => setExpanded(true)} hitSlop={8} style={{ alignSelf: 'flex-start' }}>
          <Text
            style={{
              color: colors.text,
              fontSize: 14,
              fontWeight: '600',
              textDecorationLine: 'underline',
            }}
          >
            Ver más
          </Text>
        </Pressable>
      ) : null}

      {hasMoreSizes && expanded ? (
        <Pressable onPress={() => setExpanded(false)} hitSlop={8} style={{ alignSelf: 'flex-start' }}>
          <Text
            style={{
              color: colors.text,
              fontSize: 14,
              fontWeight: '600',
              textDecorationLine: 'underline',
            }}
          >
            Ver menos
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}
