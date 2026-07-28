import { Ionicons } from '@expo/vector-icons';
import { useCallback } from 'react';
import { ActivityIndicator, Pressable, Text, type PressableProps } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';

import { useThemeColors } from '@/hooks/useThemeColors';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';

type ButtonProps = Omit<PressableProps, 'children'> & {
  title: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
  fullWidth?: boolean;
};

const sizeStyles: Record<
  ButtonSize,
  { height: number; px: number; fontSize: number; icon: number }
> = {
  sm: { height: 40, px: 18, fontSize: 14, icon: 16 },
  md: { height: 48, px: 24, fontSize: 15, icon: 18 },
  lg: { height: 54, px: 28, fontSize: 16, icon: 20 },
};

export function Button({
  title,
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  fullWidth = true,
  disabled,
  onPressIn,
  onPressOut,
  style,
  onPress,
  ...rest
}: ButtonProps) {
  const colors = useThemeColors();
  const scale = useSharedValue(1);
  const s = sizeStyles[size];
  const isDisabled = disabled || loading;

  const palette: Record<ButtonVariant, { bg: string; text: string; border?: string }> = {
    primary: { bg: colors.primary, text: colors.onPrimary },
    secondary: { bg: colors.surfaceSecondary, text: colors.text },
    outline: { bg: 'transparent', text: colors.text, border: colors.border },
    ghost: { bg: 'transparent', text: colors.text },
    danger: { bg: colors.danger, text: '#FFFFFF' },
  };

  const p = palette[variant];

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = useCallback(
    (e: Parameters<NonNullable<PressableProps['onPressIn']>>[0]) => {
      scale.value = withSpring(0.97, { damping: 18, stiffness: 320 });
      onPressIn?.(e);
    },
    [onPressIn, scale],
  );

  const handlePressOut = useCallback(
    (e: Parameters<NonNullable<PressableProps['onPressOut']>>[0]) => {
      scale.value = withSpring(1, { damping: 18, stiffness: 320 });
      onPressOut?.(e);
    },
    [onPressOut, scale],
  );

  return (
    <AnimatedPressable
      accessibilityRole="button"
      disabled={isDisabled}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={onPress}
      style={[
        animatedStyle,
        {
          height: s.height,
          paddingHorizontal: s.px,
          borderRadius: 30,
          backgroundColor: p.bg,
          borderWidth: p.border ? 1 : 0,
          borderColor: p.border,
          opacity: isDisabled ? 0.4 : 1,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          alignSelf: fullWidth ? 'stretch' : 'flex-start',
        },
        style,
      ]}
      {...rest}
    >
      {loading ? (
        <ActivityIndicator color={p.text} />
      ) : (
        <>
          {icon ? <Ionicons name={icon} size={s.icon} color={p.text} /> : null}
          <Text style={{ color: p.text, fontSize: s.fontSize, fontWeight: '700' }}>{title}</Text>
        </>
      )}
    </AnimatedPressable>
  );
}
