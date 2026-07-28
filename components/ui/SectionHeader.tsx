import { Pressable, Text, View } from 'react-native';

import { useThemeColors } from '@/hooks/useThemeColors';

type SectionHeaderProps = {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function SectionHeader({
  title,
  subtitle,
  actionLabel = 'Ver todo',
  onAction,
}: SectionHeaderProps) {
  const colors = useThemeColors();

  return (
    <View
      style={{
        paddingHorizontal: 20,
        marginBottom: 14,
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        gap: 12,
      }}
    >
      <View style={{ flex: 1 }}>
        <Text
          style={{
            color: colors.text,
            fontSize: 24,
            fontWeight: '800',
            letterSpacing: -0.5,
            textTransform: 'uppercase',
          }}
        >
          {title}
        </Text>
        {subtitle ? (
          <Text
            style={{
              color: colors.textSecondary,
              fontSize: 14,
              marginTop: 4,
              fontWeight: '400',
            }}
          >
            {subtitle}
          </Text>
        ) : null}
      </View>
      {onAction ? (
        <Pressable onPress={onAction} hitSlop={8}>
          <Text
            style={{
              color: colors.text,
              fontSize: 14,
              fontWeight: '500',
              textDecorationLine: 'underline',
            }}
          >
            {actionLabel}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}
