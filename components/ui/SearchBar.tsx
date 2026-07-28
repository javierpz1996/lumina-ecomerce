import { Ionicons } from '@expo/vector-icons';
import { Pressable, TextInput, View, type TextInputProps } from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';

type SearchBarProps = TextInputProps & {
  onClear?: () => void;
};

export function SearchBar({ value, onClear, style, ...rest }: SearchBarProps) {
  const colors = useThemeColors();
  const hasValue = Boolean(value && String(value).length > 0);

  return (
    <View
      style={{
        height: 48,
        borderRadius: 30,
        backgroundColor: colors.surfaceSecondary,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        gap: 8,
      }}
    >
      <Ionicons name="search" size={18} color={colors.text} />
      <TextInput
        value={value}
        placeholder="Buscar productos"
        placeholderTextColor={colors.textMuted}
        returnKeyType="search"
        style={[
          {
            flex: 1,
            color: colors.text,
            fontSize: 16,
            fontWeight: '500',
            paddingVertical: 0,
          },
          style,
        ]}
        {...rest}
      />
      {hasValue ? (
        <Pressable hitSlop={8} onPress={onClear}>
          <Ionicons name="close-circle" size={18} color={colors.textMuted} />
        </Pressable>
      ) : null}
    </View>
  );
}
