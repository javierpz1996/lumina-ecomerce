import { Ionicons } from '@expo/vector-icons';
import { forwardRef, useState } from 'react';
import {
  Pressable,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';

type InputProps = TextInputProps & {
  label?: string;
  error?: string;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightIconPress?: () => void;
};

export const Input = forwardRef<TextInput, InputProps>(function Input(
  { label, error, leftIcon, rightIcon, onRightIconPress, secureTextEntry, style, ...rest },
  ref,
) {
  const colors = useThemeColors();
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(Boolean(secureTextEntry));

  const showPasswordToggle = Boolean(secureTextEntry);
  const resolvedRightIcon = showPasswordToggle
    ? hidden
      ? 'eye-outline'
      : 'eye-off-outline'
    : rightIcon;

  return (
    <View style={{ gap: 6 }}>
      {label ? (
        <Text
          style={{
            color: colors.textSecondary,
            fontSize: 13,
            fontWeight: '400',
            letterSpacing: -0.08,
            marginLeft: 4,
          }}
        >
          {label}
        </Text>
      ) : null}
      <View
        style={{
          minHeight: 48,
          borderRadius: 12,
          borderWidth: focused || error ? 1.5 : StyleSheetHairline,
          borderColor: error ? colors.danger : focused ? colors.primary : colors.separator,
          backgroundColor: colors.surface,
          flexDirection: 'row',
          alignItems: 'center',
          paddingHorizontal: 12,
          gap: 8,
        }}
      >
        {leftIcon ? <Ionicons name={leftIcon} size={18} color={colors.textSecondary} /> : null}
        <TextInput
          ref={ref}
          placeholderTextColor={colors.textMuted}
          secureTextEntry={showPasswordToggle ? hidden : secureTextEntry}
          onFocus={(e) => {
            setFocused(true);
            rest.onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            rest.onBlur?.(e);
          }}
          style={[
            {
              flex: 1,
              color: colors.text,
              fontSize: 17,
              letterSpacing: -0.41,
              paddingVertical: 12,
            },
            style,
          ]}
          {...rest}
        />
        {resolvedRightIcon ? (
          <Pressable
            hitSlop={8}
            onPress={showPasswordToggle ? () => setHidden((v) => !v) : onRightIconPress}
          >
            <Ionicons name={resolvedRightIcon} size={18} color={colors.textSecondary} />
          </Pressable>
        ) : null}
      </View>
      {error ? (
        <Text style={{ color: colors.danger, fontSize: 12, marginLeft: 4 }}>{error}</Text>
      ) : null}
    </View>
  );
});

const StyleSheetHairline = 0.5;
