import { Ionicons } from '@expo/vector-icons';
import { Text, View } from 'react-native';

import { Button } from '@/components/ui/Button';
import { useThemeColors } from '@/hooks/useThemeColors';

type EmptyStateProps = {
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function EmptyState({
  icon = 'file-tray-outline',
  title,
  description,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  const colors = useThemeColors();

  return (
    <View
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 40,
        paddingVertical: 48,
        gap: 8,
      }}
    >
      <Ionicons name={icon} size={48} color={colors.textMuted} style={{ marginBottom: 8 }} />
      <Text
        style={{
          color: colors.text,
          fontSize: 20,
          fontWeight: '600',
          textAlign: 'center',
          letterSpacing: 0.38,
        }}
      >
        {title}
      </Text>
      {description ? (
        <Text
          style={{
            color: colors.textSecondary,
            fontSize: 15,
            textAlign: 'center',
            lineHeight: 22,
            letterSpacing: -0.24,
            maxWidth: 280,
          }}
        >
          {description}
        </Text>
      ) : null}
      {actionLabel && onAction ? (
        <View style={{ marginTop: 16, minWidth: 180 }}>
          <Button title={actionLabel} onPress={onAction} fullWidth={false} />
        </View>
      ) : null}
    </View>
  );
}
